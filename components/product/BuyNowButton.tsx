"use client";

import { useState } from "react";
import { useUser, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import useBasketStore from "@/store/store";
import useLocationStore from "@/store/locationStore";
import { Product } from "@/lib/cms-types";
import { Loader2 } from "lucide-react";

interface BuyNowButtonProps {
  product: Product;
  disabled?: boolean;
}

export default function BuyNowButton({ product, disabled }: BuyNowButtonProps) {
  const { user, isLoaded } = useUser();
  const { redirectToSignIn } = useClerk();
  const router = useRouter();
  const { addItem } = useBasketStore();
  const { currency } = useLocationStore();
  const [loading, setLoading] = useState(false);

  const handleBuyNow = async () => {
    // Auth gate — no purchases without sign-in
    if (isLoaded && !user) {
      redirectToSignIn({ redirectUrl: window.location.href });
      return;
    }

    if (!product.price) return;

    setLoading(true);
    try {
      // Add item to basket then redirect to checkout
      addItem(product);
      router.push("/checkout");
    } catch (err) {
      console.error("Buy now failed:", err);
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleBuyNow}
      disabled={disabled || loading || !isLoaded}
      type="button"
      className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-base font-semibold text-white transition-colors hover:bg-brand-ink disabled:cursor-not-allowed disabled:opacity-60"
      id="buy-now-button"
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Taking you to checkout…</span>
        </>
      ) : (
        "Buy now"
      )}
    </button>
  );
}
