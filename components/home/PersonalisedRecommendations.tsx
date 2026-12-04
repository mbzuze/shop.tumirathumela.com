"use client";

import { ClerkLoaded, SignedIn, SignedOut, SignInButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

export default function PersonalisedRecommendations() {
  const { user } = useUser();

  return (
    <section aria-label="Your account" className="container-page">
      <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <ClerkLoaded>
          <SignedOut>
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Save addresses on both sides of the border</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Create an account to check out faster, keep a Harare and a Joburg address, and track every order.
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <SignInButton mode="modal">
                <button className="h-11 rounded-full bg-clay px-6 text-sm font-semibold text-white hover:bg-clay-hover">
                  Sign in
                </button>
              </SignInButton>
              <SignInButton mode="modal">
                <button className="h-11 rounded-full px-5 text-sm font-semibold text-brand ring-1 ring-line hover:bg-brand-tint">
                  Create account
                </button>
              </SignInButton>
            </div>
          </SignedOut>
          <SignedIn>
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Welcome back, {user?.firstName ?? "friend"}</h2>
              <p className="mt-1 text-sm text-ink-muted">Pick up where you left off, or check on a parcel.</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link href="/orders" className="inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold text-brand ring-1 ring-line hover:bg-brand-tint">
                Your orders
              </Link>
              <Link href="/deals" className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white hover:bg-brand-ink">
                Today&apos;s deals
              </Link>
            </div>
          </SignedIn>
        </ClerkLoaded>
      </div>
    </section>
  );
}
