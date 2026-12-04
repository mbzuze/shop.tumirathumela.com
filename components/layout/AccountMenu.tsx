"use client";

import { ClerkLoaded, ClerkLoading, SignedIn, SignedOut, SignInButton, SignOutButton, useClerk, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { ChevronDown, Package, MapPin, User, LogOut, Truck, LifeBuoy, Settings } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useState } from "react";

const accountLinks = [
  { href: "/account", label: "My account", icon: User },
  { href: "/orders", label: "Orders & returns", icon: Package },
  { href: "/account/addresses", label: "Address book", icon: MapPin },
  { href: "/track-order", label: "Track a parcel", icon: Truck },
  { href: "/customer-service", label: "Help centre", icon: LifeBuoy },
];

export default function AccountMenu() {
  const { user } = useUser();
  const { openUserProfile } = useClerk();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={user ? "Account menu" : "Sign in or open account menu"}
          className="flex h-11 items-center gap-2 rounded-full pl-1.5 pr-3 text-left hover:bg-white/10"
        >
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white/15">
            {user?.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.imageUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <User className="h-4 w-4" aria-hidden />
            )}
          </span>
          <span className="hidden flex-col leading-tight md:flex">
            <span className="text-[11px] text-white/70">
              <ClerkLoading>Hello</ClerkLoading>
              <ClerkLoaded>{user ? `Hi, ${user.firstName ?? "there"}` : "Welcome"}</ClerkLoaded>
            </span>
            <span className="flex items-center gap-1 text-sm font-semibold">
              {user ? "Account" : "Sign in"}
              <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden />
            </span>
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-72 rounded-2xl border-line p-0 shadow-lift">
        <ClerkLoaded>
          <div className="border-b border-line p-4">
            <SignedOut>
              <p className="mb-3 text-sm text-ink-muted">Track orders, save addresses and check out faster.</p>
              <SignInButton mode="modal">
                <button className="h-11 w-full rounded-full bg-clay text-sm font-semibold text-white hover:bg-clay-hover">
                  Sign in or create account
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <p className="font-display text-base font-bold text-ink">Hi, {user?.firstName ?? "there"}</p>
              <p className="truncate text-xs text-ink-muted">{user?.emailAddresses[0]?.emailAddress}</p>
            </SignedIn>
          </div>
        </ClerkLoaded>
        <ul className="p-2">
          {accountLinks.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-sand"
              >
                <Icon className="h-4 w-4 text-brand" aria-hidden />
                {label}
              </Link>
            </li>
          ))}
          <ClerkLoaded>
            <SignedIn>
              <li className="mt-1 border-t border-line pt-1">
                <button
                  onClick={() => {
                    setOpen(false);
                    openUserProfile();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-sand"
                >
                  <Settings className="h-4 w-4 text-brand" aria-hidden />
                  Profile & security
                </button>
              </li>
              <li>
                <SignOutButton>
                  <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-muted hover:bg-sand hover:text-ink">
                    <LogOut className="h-4 w-4" aria-hidden />
                    Sign out
                  </button>
                </SignOutButton>
              </li>
            </SignedIn>
          </ClerkLoaded>
        </ul>
      </PopoverContent>
    </Popover>
  );
}
