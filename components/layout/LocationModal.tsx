"use client";

import { useEffect, useState, useTransition } from "react";
import { SignInButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import useLocationStore from "@/store/locationStore";
import useUIStore from "@/store/uiStore";
import type { CmsAddress as CustomerAddress } from "@/lib/cms-client";
import { getMyAddressesAction } from "@/actions/addressActions";

const ZA_CITIES = [
  "Beaufort West","Bloemfontein","Cape Town","Durban","East London",
  "George","Gqeberha","Johannesburg","Kimberley","Klerksdorp",
  "Mahikeng","Mbombela","Newcastle","Paarl","Pietermaritzburg",
  "Polokwane","Pretoria","Richards Bay","Springbok","Stellenbosch",
  "Upington","Welkom",
];

const ZW_CITIES = [
  "Harare", "Bulawayo", "Mutare", "Gweru"
];

export default function LocationModal() {
  const { locationModalOpen, setLocationModal } = useUIStore();
  const { user, isLoaded } = useUser();
  const { city, country, setLocation } = useLocationStore();

  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState(city || "");
  const [isPending, startTransition] = useTransition();

  // Fetch saved addresses when user is logged in
  useEffect(() => {
    if (!isLoaded || !user || !locationModalOpen) return;
    setLoadingAddresses(true);
    getMyAddressesAction().then((data) => {
      setAddresses(data);
      // Pre-select default address if one exists
      const def = data.find((a) => a.isDefault);
      if (def) setSelectedAddressId(def._id);
      setLoadingAddresses(false);
    });
  }, [isLoaded, user, locationModalOpen]);

  // Re-sync the guest city each time the picker opens (geo-IP may have resolved since mount).
  useEffect(() => {
    if (locationModalOpen) setSelectedCity(city || "");
  }, [locationModalOpen, city]);

  const guestCountry: "ZA" | "ZW" = ZW_CITIES.includes(selectedCity) ? "ZW" : selectedCity ? "ZA" : (country ?? "ZA");
  const cityList = guestCountry === "ZW" ? ZW_CITIES : ZA_CITIES;

  const handleDone = () => {
    if (user && selectedAddressId) {
      const addr = addresses.find((a) => a._id === selectedAddressId);
      if (addr) {
        startTransition(() => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          setLocation(addr.country as any, addr.city);
        });
      }
    } else if (!user && selectedCity) {
      const isZim = ZW_CITIES.includes(selectedCity);
      setLocation(isZim ? "ZW" : "ZA", selectedCity);
    }
    setLocationModal(false);
  };

  return (
    <Dialog open={locationModalOpen} onOpenChange={setLocationModal}>
      <DialogContent
        showCloseButton={false}
        aria-describedby="location-modal-desc"
        className="z-[60] max-w-md gap-0 rounded-3xl border-line bg-white p-0 shadow-lift sm:max-w-md"
      >
        <div className="flex items-start justify-between p-6 pb-3">
          <div>
            <DialogTitle className="font-display text-xl font-bold text-ink">
              Where are we delivering?
            </DialogTitle>
            <p id="location-modal-desc" className="mt-1 text-sm text-ink-muted">Delivery times, costs and currency depend on the destination.</p>
          </div>
          <button
            onClick={() => setLocationModal(false)}
            aria-label="Close"
            className="-mr-2 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-sand hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="space-y-4 px-6 pb-6">
          {isLoaded && user ? (
            <>
              {loadingAddresses ? (
                <div className="space-y-2">
                  {[...Array(2)].map((_, i) => (
                    <div key={i} className="h-16 animate-pulse rounded-2xl bg-sand" />
                  ))}
                </div>
              ) : addresses.length > 0 ? (
                <div className="max-h-64 space-y-2 overflow-y-auto" aria-label="Saved addresses">
                  {addresses.map((addr) => (
                    <button
                      key={addr._id}
                      aria-pressed={selectedAddressId === addr._id}
                      onClick={() => setSelectedAddressId(addr._id)}
                      className={`w-full rounded-2xl border p-3 text-left text-sm transition-colors ${
                        selectedAddressId === addr._id
                          ? "border-brand bg-brand-tint ring-2 ring-brand/20"
                          : "border-line hover:border-line-strong"
                      }`}
                    >
                      <p className="font-semibold text-ink">
                        {addr.country === "ZW" ? "🇿🇼" : "🇿🇦"} {addr.fullName}
                        {addr.isDefault && (
                          <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-brand ring-1 ring-brand/20">
                            Default
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {[addr.streetAddress, addr.suburb, addr.city, addr.province, addr.postalCode].filter(Boolean).join(", ")}
                      </p>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-ink-muted">
                  No saved addresses yet.{" "}
                  <Link href="/account/addresses/add" className="font-semibold text-brand hover:underline" onClick={() => setLocationModal(false)}>
                    Add one
                  </Link>
                </p>
              )}

              <Link
                href="/account/addresses"
                onClick={() => setLocationModal(false)}
                className="block text-sm font-semibold text-brand hover:underline"
              >
                Manage address book
              </Link>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Country">
                {([
                  { code: "ZA", flag: "🇿🇦", name: "South Africa", cur: "Prices in ZAR", first: "Johannesburg" },
                  { code: "ZW", flag: "🇿🇼", name: "Zimbabwe", cur: "Prices in USD", first: "Harare" },
                ] as const).map((c) => (
                  <button
                    key={c.code}
                    aria-pressed={guestCountry === c.code}
                    onClick={() => setSelectedCity(c.first)}
                    className={`rounded-2xl border p-3 text-left transition-colors ${
                      guestCountry === c.code ? "border-brand bg-brand-tint ring-2 ring-brand/20" : "border-line hover:border-line-strong"
                    }`}
                  >
                    <span className="text-2xl" aria-hidden>{c.flag}</span>
                    <span className="mt-1 block text-sm font-semibold text-ink">{c.name}</span>
                    <span className="block text-xs text-ink-muted">{c.cur}</span>
                  </button>
                ))}
              </div>

              <div>
                <label htmlFor="location-city" className="mb-1.5 block text-sm font-semibold text-ink">
                  Nearest town or city
                </label>
                <select
                  id="location-city"
                  value={cityList.includes(selectedCity) ? selectedCity : ""}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="h-12 w-full rounded-xl border border-line-input bg-white px-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  <option value="" disabled>
                    Select a city
                  </option>
                  {cityList.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-sm text-ink-muted">
                <SignInButton mode="modal">
                  <button className="font-semibold text-brand hover:underline">Sign in</button>
                </SignInButton>{" "}
                to use your saved addresses.
              </p>
            </>
          )}

          <button
            onClick={handleDone}
            disabled={isPending}
            className="h-12 w-full rounded-full bg-clay text-sm font-semibold text-white shadow-card transition-colors hover:bg-clay-hover disabled:opacity-60"
          >
            Save location
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
