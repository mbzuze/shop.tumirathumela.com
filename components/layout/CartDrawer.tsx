"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import useUIStore from "@/store/uiStore";
import useBasketStore from "@/store/store";
import useLocationStore from "@/store/locationStore";
import { formatPrice } from "@/lib/utils";
import { deliveryPromiseFor } from "@/lib/delivery";
import Image from "next/image";
import { imageUrl } from "@/lib/imageUrl";
import Link from "next/link";
import { ShoppingBag, Minus, Plus, Trash2, Truck, ArrowRight } from "lucide-react";

export default function CartDrawer() {
  const { cartDrawerOpen, setCartDrawer } = useUIStore();
  const { items, removeItem, addItem, updateQty, getTotalPrice } = useBasketStore();
  const { currency, country, city } = useLocationStore();

  const handleClose = () => setCartDrawer(false);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const promise = deliveryPromiseFor(country, city);

  return (
    <Sheet open={cartDrawerOpen} onOpenChange={setCartDrawer}>
      <SheetContent side="right" className="flex w-[92vw] flex-col gap-0 border-line bg-paper p-0 sm:max-w-[420px]">
        <SheetHeader className="border-b border-line bg-white px-5 py-4 text-left">
          <SheetTitle className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <ShoppingBag className="h-5 w-5 text-brand" aria-hidden />
            Your cart
            <span className="rounded-full bg-sand px-2 py-0.5 text-xs font-bold text-ink-muted tabular">{itemCount}</span>
          </SheetTitle>
          <SheetDescription className="sr-only">Items in your shopping cart</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-tint text-brand">
                <ShoppingBag className="h-8 w-8" aria-hidden />
              </span>
              <p className="font-display text-lg font-bold text-ink">Your cart is empty</p>
              <p className="max-w-[16rem] text-sm text-ink-muted">Find something for yourself, or for family across the border.</p>
              <button
                onClick={handleClose}
                className="mt-2 h-11 rounded-full bg-ink px-6 text-sm font-semibold text-white hover:bg-brand-ink"
              >
                Start shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.product._id} className="flex gap-3 rounded-2xl border border-line bg-white p-3">
                  <Link
                    href={`/product/${item.product.slug?.current}`}
                    onClick={handleClose}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand"
                    tabIndex={-1}
                    aria-hidden
                  >
                    {item.product.images?.[0] && (
                      <Image
                        src={imageUrl(item.product.images[0]).url()}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-contain p-1.5 mix-blend-multiply"
                      />
                    )}
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <Link
                        href={`/product/${item.product.slug?.current}`}
                        onClick={handleClose}
                        className="line-clamp-2 text-sm font-medium text-ink hover:text-brand"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-0.5 font-display font-bold text-ink tabular">
                        {formatPrice((item.product.price ?? 0) * item.quantity, currency)}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full bg-sand p-0.5">
                        <button
                          onClick={() => removeItem(item.product._id)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-white"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold tabular" aria-live="polite">{item.quantity}</span>
                        <button
                          onClick={() => addItem(item.product)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-white"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </div>
                      <button
                        onClick={() => updateQty(item.product._id, 0)}
                        aria-label={`Remove ${item.product.name} from cart`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-clay-soft hover:text-clay"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-line bg-white px-5 py-4">
            <p className="flex items-center gap-2 rounded-xl bg-brand-tint px-3 py-2 text-xs text-brand-ink">
              <Truck className="h-4 w-4 shrink-0" aria-hidden />
              {promise.costZAR === 0
                ? `Free standard delivery to ${city ?? "you"}`
                : `${formatPrice(promise.costZAR, currency)} delivery to ${city ?? "Zimbabwe"}, added at checkout`}
            </p>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-ink-muted">Subtotal</span>
              <span className="font-display text-xl font-bold text-ink tabular">{formatPrice(getTotalPrice(), currency)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={handleClose}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-clay font-semibold text-white shadow-card hover:bg-clay-hover"
            >
              Checkout <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/cart"
              onClick={handleClose}
              className="flex h-11 w-full items-center justify-center rounded-full text-sm font-semibold text-ink ring-1 ring-line hover:bg-sand"
            >
              View cart & apply promo code
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
