"use client";

import { Product } from "@/lib/cms-types";
import useBasketStore from "@/store/store";
import useUIStore from "@/store/uiStore";
import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddToBasketButtonProps {
  product: Product;
  disabled?: boolean;
  maxQuantity?: number;
  className?: string;
}

/**
 * "Add to cart" that turns into a quantity stepper once the item is in the
 * cart. Quantities are capped at the known stock so shoppers can't queue
 * more than checkout would accept.
 */
function AddToBasketButton({ product, disabled, maxQuantity, className }: AddToBasketButtonProps) {
  const addItem = useBasketStore((s) => s.addItem);
  const removeItem = useBasketStore((s) => s.removeItem);
  const setCartDrawer = useUIStore((s) => s.setCartDrawer);
  const itemCount = useBasketStore((s) => s.items.find((i) => i.product._id === product._id)?.quantity ?? 0);
  const [isClient, setClient] = useState(false);

  useEffect(() => {
    setClient(true);
  }, []);

  if (!isClient) {
    return <div className={cn("h-12 w-full animate-pulse rounded-full bg-sand", className)} />;
  }

  const atMax = maxQuantity != null && itemCount >= maxQuantity;

  if (itemCount === 0) {
    return (
      <button
        type="button"
        onClick={() => {
          addItem(product);
          setCartDrawer(true);
        }}
        disabled={disabled}
        className={cn(
          "flex h-12 w-full items-center justify-center gap-2 rounded-full bg-clay px-6 text-base font-semibold text-white shadow-card transition-colors hover:bg-clay-hover disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
      >
        <ShoppingBag className="h-5 w-5" aria-hidden />
        Add to cart
      </button>
    );
  }

  return (
    <div className={cn("flex h-12 w-full items-center justify-between rounded-full bg-brand-tint p-1 ring-1 ring-brand/20", className)}>
      <button
        type="button"
        onClick={() => removeItem(product._id)}
        aria-label={itemCount === 1 ? "Remove from cart" : "Decrease quantity"}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-sm hover:bg-sand"
      >
        {itemCount === 1 ? <Trash2 className="h-4 w-4" aria-hidden /> : <Minus className="h-4 w-4" aria-hidden />}
      </button>
      <span className="text-sm font-semibold text-brand-ink" aria-live="polite">
        <span className="tabular">{itemCount}</span> in cart
      </span>
      <button
        type="button"
        onClick={() => addItem(product)}
        disabled={disabled || atMax}
        aria-label="Increase quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-sm hover:bg-brand-ink disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}

export default AddToBasketButton;
