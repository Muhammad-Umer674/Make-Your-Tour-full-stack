"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import { formatPKR } from "@/lib/site";

type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  duration: string;
  image: string;
  quantity: number;
};

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const load = () => setItems(JSON.parse(localStorage.getItem("myt-cart") || "[]") as CartItem[]);
    load();
    setMounted(true);
    /* Stay in sync if cart is cleared from checkout page */
    window.addEventListener("myt-cart-updated", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("myt-cart-updated", load);
      window.removeEventListener("storage", load);
    };
  }, []);

  function save(next: CartItem[]) {
    setItems(next);
    localStorage.setItem("myt-cart", JSON.stringify(next));
    window.dispatchEvent(new Event("myt-cart-updated"));
  }

  function updateQty(id: number, qty: number) {
    save(items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, qty) } : item)));
  }

  function remove(id: number) {
    save(items.filter((item) => item.id !== id));
  }

  /* No tax, no service charge — price × quantity only */
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  if (!mounted) {
    return (
      <section className="min-h-[60vh] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4">
            {[1, 2].map((n) => (
              <div key={n} className="h-40 animate-pulse rounded-2xl bg-[#e8f0eb]" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[60vh] bg-[#f4f8f5] py-14 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="mb-8">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">
            Shopping Cart
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0f3d2e] sm:text-4xl">
            Your Selected Tours
          </h1>
        </div>

        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d4e6da] bg-white py-20 text-center shadow-sm">
            <span className="mb-4 grid h-20 w-20 place-items-center rounded-full bg-[#eef5f0]">
              <Icon name="cart" className="h-9 w-9 text-[#0f3d2e]" />
            </span>
            <h2 className="font-display text-2xl font-bold text-[#0f3d2e]">Your cart is empty</h2>
            <p className="mt-2 text-sm text-[#6a7d72]">
              Browse our tours and add one to get started.
            </p>
            <Link
              href="/tours"
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#0f3d2e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1a5e3b]"
            >
              <Icon name="compass" className="h-4 w-4" /> Browse Tours
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            {/* Cart items */}
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-[80px_1fr] gap-4 overflow-hidden rounded-2xl border border-[#d4e6da] bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr] sm:p-5"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-full"
                  />

                  {/* Info */}
                  <div className="flex flex-col justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold leading-snug text-[#0f3d2e] sm:text-xl">
                        {item.name}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#6a7d72]">
                        <Icon name="calendar" className="h-3.5 w-3.5 text-[#047857]" />
                        {item.duration}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-[#0f3d2e]">
                        {formatPKR(item.price)}{" "}
                        <span className="text-[11px] font-medium text-[#6a7d72]">per head</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* Quantity */}
                      <div className="flex items-center gap-2 rounded-xl border border-[#d4e6da] bg-[#f4f8f5] px-3 py-1.5">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="grid h-6 w-6 place-items-center rounded-lg bg-white text-[#0f3d2e] shadow-sm transition hover:bg-[#eef5f0] font-bold"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="min-w-[24px] text-center text-sm font-bold text-[#0f3d2e]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="grid h-6 w-6 place-items-center rounded-lg bg-white text-[#0f3d2e] shadow-sm transition hover:bg-[#eef5f0] font-bold"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <p className="text-sm font-bold text-[#0f3d2e]">
                        = {formatPKR(item.price * item.quantity)}
                      </p>

                      <button
                        onClick={() => remove(item.id)}
                        className="ml-auto flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-[12px] font-bold text-red-600 transition hover:bg-red-100"
                      >
                        <Icon name="heart" className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Order summary */}
            <aside className="h-fit rounded-2xl border border-[#d4e6da] bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#0f3d2e]">Order Summary</h2>

              <div className="mt-5 space-y-3 text-sm text-[#374740]">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span className="leading-snug text-[#6a7d72]">
                      {item.name.length > 28 ? item.name.slice(0, 28) + "…" : item.name}
                      <span className="text-[#c9a45c]"> ×{item.quantity}</span>
                    </span>
                    <span className="shrink-0 font-semibold">{formatPKR(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Total — no tax */}
              <div className="mt-5 border-t border-[#e4ede8] pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-[#0f3d2e]">Total</span>
                  <span className="font-display text-2xl font-bold text-[#0f3d2e]">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#8a9e94]">
                  Final price confirmed at checkout based on adults &amp; children
                </p>
              </div>

              <div className="mt-5 space-y-2">
                <Link
                  href="/checkout"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f3d2e] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1a5e3b]"
                >
                  <Icon name="arrow" className="h-4 w-4" /> Proceed to Checkout
                </Link>
                <Link
                  href="/tours"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0f3d2e]/15 px-6 py-3.5 text-sm font-bold text-[#0f3d2e] transition hover:bg-[#eef5f0]"
                >
                  <Icon name="compass" className="h-4 w-4" /> Add More Tours
                </Link>
              </div>

              {/* Trust note */}
              <div className="mt-5 rounded-xl bg-[#f4f8f5] p-4">
                <p className="flex items-center gap-2 text-[11px] font-semibold text-[#4a6355]">
                  <Icon name="shield" className="h-4 w-4 text-[#047857]" />
                  30% advance confirms your seat
                </p>
                <p className="mt-1 flex items-center gap-2 text-[11px] font-semibold text-[#4a6355]">
                  <Icon name="whatsapp" className="h-4 w-4 text-[#25d366]" />
                  Remaining collected at departure
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
