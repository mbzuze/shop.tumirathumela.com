"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import useUIStore from "@/store/uiStore";
import { ClerkLoaded, SignedIn, SignedOut, SignInButton, useUser, UserButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import useLocationStore from "@/store/locationStore";
import { Category } from "@/lib/cms-types";
import { useState, useMemo } from "react";
import { ChevronRight as ChevronRightIcon, ChevronLeft as ChevronLeftIcon, User as UserIcon, X as XIcon } from "lucide-react";
import Logo from "@/components/brand/Logo";

interface DrawerMenuProps {
  categories: Category[];
}

const MAIN_DEPARTMENTS = ["Beauty", "Books", "Computer & Office", "Electronics", "Home & Kitchen"];

export default function DrawerMenu({ categories }: DrawerMenuProps) {
  const { drawerMenuOpen, setDrawerMenu } = useUIStore();
  const { user } = useUser();
  const { signOut } = useAuth();
  const { country } = useLocationStore();

  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [showAllDepartments, setShowAllDepartments] = useState(false);

  const handleClose = () => {
    setDrawerMenu(false);
    setTimeout(() => {
      setActiveCategory(null);
      setShowAllDepartments(false);
    }, 300); // Reset after transition
  };



  const setLocationModal = useUIStore((s) => s.setLocationModal);
  // Previously flipped the country and set the city to the literal "City";
  // open the proper location picker instead.
  const toggleLocale = () => {
    handleClose();
    setLocationModal(true);
  };

  return (
    <Sheet open={drawerMenuOpen} onOpenChange={setDrawerMenu}>
      <SheetContent side="left" showCloseButton={false} className="w-[88vw] gap-0 overflow-y-auto border-line bg-white p-0 sm:max-w-[360px]">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        {/* Header - User Profile */}
        <div data-surface="dark" className="bg-brand px-5 pb-5 pt-6 text-white">
          <div className="mb-5 flex items-center justify-between">
            <Logo tone="light" />
            <button type="button" onClick={handleClose} aria-label="Close menu" className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10">
              <XIcon className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <ClerkLoaded>
            <div className="flex items-center space-x-3">
              <SignedIn>
                <UserButton />
                <span className="font-semibold">Hi, {user?.firstName}</span>
              </SignedIn>
              <SignedOut>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                  <UserIcon className="h-4 w-4" aria-hidden />
                </span>
                <SignInButton mode="modal">
                  <button className="font-semibold hover:underline">Sign in or create account</button>
                </SignInButton>
              </SignedOut>
            </div>
          </ClerkLoaded>
        </div>

        {/* Menu Items */}
        {/* Menu Items */}
        <div className="relative flex flex-col overflow-x-hidden text-[15px] text-ink">
          
          <div className={`transition-transform duration-300 ease-in-out ${activeCategory ? '-translate-x-full' : 'translate-x-0'}`}>
            <div className="py-4 border-b border-line">
              <h3 className="mb-1 px-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">Trending</h3>
              <Link href="/best-sellers" onClick={handleClose} className="block px-5 py-3 font-medium hover:bg-sand">
                Best Sellers
              </Link>

              <Link href="/search?tag=new-arrival" onClick={handleClose} className="block px-5 py-3 font-medium hover:bg-sand">
                New Releases
              </Link>
            </div>
  
            <div className="py-4 border-b border-line">
              <h3 className="mb-1 px-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">Shop By Department</h3>
              {categories
                .filter(c => !c.parentCategory)
                .sort((a, b) => {
                  const aMain = MAIN_DEPARTMENTS.indexOf(a.name || "");
                  const bMain = MAIN_DEPARTMENTS.indexOf(b.name || "");
                  if (aMain !== -1 && bMain !== -1) return aMain - bMain;
                  if (aMain !== -1) return -1;
                  if (bMain !== -1) return 1;
                  return (a.name || "").localeCompare(b.name || "");
                })
                .slice(0, showAllDepartments ? undefined : 5)
                .map((cat) => (
                  <button 
                    key={cat._id} 
                    onClick={() => setActiveCategory(cat)}
                    className="group flex w-full items-center justify-between px-5 py-3 text-left hover:bg-sand"
                  >
                    <span className="group-hover:text-brand transition-colors">{cat.name}</span>
                    <ChevronRightIcon className="w-5 h-5 text-ink-muted group-hover:text-brand" />
                  </button>
                ))}
              
              {!showAllDepartments && categories.filter(c => !c.parentCategory).length > 5 && (
                <button 
                  onClick={() => setShowAllDepartments(true)}
                  className="group flex w-full items-center space-x-2 px-5 py-3 text-left font-semibold text-brand hover:bg-sand"
                >
                  <span className="group-hover:text-brand transition-colors">See all</span>
                  <span className="text-ink-muted group-hover:text-brand transition-colors">▾</span>
                </button>
              )}

              {showAllDepartments && (
                <button 
                  onClick={() => setShowAllDepartments(false)}
                  className="group flex w-full items-center space-x-2 px-5 py-3 text-left font-semibold text-brand hover:bg-sand"
                >
                  <span className="group-hover:text-brand transition-colors">See less</span>
                  <span className="text-ink-muted group-hover:text-brand transition-colors">▴</span>
                </button>
              )}
            </div>

  
            <div className="py-4 border-b border-line">
              <h3 className="mb-1 px-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">Programs & Features</h3>
              <Link href="/gift-cards" onClick={handleClose} className="block px-5 py-3 hover:bg-sand">
                Gift Cards
              </Link>
              <Link href="/sell" onClick={handleClose} className="block px-5 py-3 hover:bg-sand">
                Sell on TumiraThumela
              </Link>
            </div>

            <div className="py-4 mb-8">
              <h3 className="mb-1 px-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">Help & Settings</h3>
              <Link href="/account" onClick={handleClose} className="block px-5 py-3 hover:bg-sand">
                Your Account
              </Link>
              
              <button onClick={toggleLocale} className="flex w-full items-center space-x-2 px-5 py-3 text-left hover:bg-sand">
                <span>{country === "ZW" ? "🇿🇼 Zimbabwe · USD" : "🇿🇦 South Africa · ZAR"}</span>
                <span className="ml-auto text-xs font-semibold text-brand">Change</span>
              </button>
              
              <Link href="/customer-service" onClick={handleClose} className="block px-5 py-3 hover:bg-sand">
                Customer Service
              </Link>

              <ClerkLoaded>
                <SignedIn>
                  <button onClick={() => { signOut(); handleClose(); }} className="block w-full px-5 py-3 text-left hover:bg-sand">
                    Sign out
                  </button>
                </SignedIn>
                <SignedOut>
                  <SignInButton mode="modal">
                    <button onClick={handleClose} className="block w-full px-5 py-3 text-left hover:bg-sand">
                      Sign in
                    </button>
                  </SignInButton>
                </SignedOut>
              </ClerkLoaded>
            </div>
          </div>

          {/* Sub-menu (Layered) */}
          <div className={`absolute top-0 left-0 w-full min-h-full bg-white transition-transform duration-300 ease-in-out ${activeCategory ? 'translate-x-0' : 'translate-x-full'}`}>
            {activeCategory && (
              <div className="flex flex-col h-full">
                <button 
                  onClick={() => setActiveCategory(null)}
                  className="flex items-center space-x-2 border-b border-line px-5 py-4 text-sm font-bold uppercase tracking-wide hover:bg-sand"
                >
                  <ChevronLeftIcon className="w-6 h-6" />
                  <span>Main menu</span>
                </button>

                <div className="py-4">
                  <h3 className="mb-2 px-5 font-display text-xl font-bold text-ink">
                    {activeCategory.name}
                  </h3>
                  
                  <Link
                    href={`/categories/${activeCategory.slug?.current}`}
                    onClick={handleClose}
                    className="block px-5 py-3 font-medium hover:bg-sand"
                  >
                    All {activeCategory.name}
                  </Link>

                  {categories
                    .filter(c => (c.parentCategory as any)?._id === activeCategory._id)
                    .map((sub) => (
                      <Link
                        key={sub._id}
                        href={`/categories/${sub.slug?.current}`}
                        onClick={handleClose}
                        className="block px-5 py-3 hover:bg-sand"
                      >
                        {sub.name}
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>

          
      </SheetContent>
    </Sheet>
  );
}
