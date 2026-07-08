"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { company, formatPKR, getWhatsAppUrl } from "@/lib/site";

type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  duration: string;
  image: string;
  quantity: number;
};

/* ─────────────────────────────────────────────
   Kids pricing policy (consistent with faqs):
   • Under 3  → FREE (0%)
   • 3–8 yrs  → 70% of adult price
   • 8+       → Full adult price (100%)
───────────────────────────────────────────── */
function calcTotal(items: CartItem[], adults: number, childrenUnder3: number, children3to8: number, children8plus: number) {
  const basePerHead = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  /* Adult seats */
  const adultCost = basePerHead * Math.max(0, adults);
  /* Under 3 — free (no seat, lap seating) */
  const under3Cost = 0;
  /* 3–8 yrs — 70% */
  const child38Cost = (basePerHead / Math.max(1, adults + children3to8 + children8plus)) * 0.7 * Math.max(0, children3to8);
  /* 8+ treated as adults */
  const child8plusCost = (basePerHead / Math.max(1, adults)) * Math.max(0, children8plus);

  /* Simplified: we compute a "per adult price" from cart base
     then scale for each passenger type */
  const perAdultUnitPrice = items.reduce((sum, item) => sum + item.price, 0);
  const totalAdults = perAdultUnitPrice * Math.max(0, adults);
  const totalChild38 = perAdultUnitPrice * 0.7 * Math.max(0, children3to8);
  const totalChild8plus = perAdultUnitPrice * 1.0 * Math.max(0, children8plus);
  const totalUnder3 = 0;
  void adultCost; void under3Cost; void child38Cost; void child8plusCost;
  return {
    adultCost: totalAdults,
    child38Cost: totalChild38,
    child8plusCost: totalChild8plus,
    under3Cost: totalUnder3,
    total: totalAdults + totalChild38 + totalChild8plus + totalUnder3,
  };
}

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  /* Traveler counts */
  const [adults, setAdults] = useState(2);
  const [childrenUnder3, setChildrenUnder3] = useState(0);
  const [children3to8, setChildren3to8] = useState(0);
  const [children8plus, setChildren8plus] = useState(0);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem("myt-cart") || "[]") as CartItem[]);
    setMounted(true);
  }, []);

  const pricing = useMemo(
    () => calcTotal(items, adults, childrenUnder3, children3to8, children8plus),
    [items, adults, childrenUnder3, children3to8, children8plus]
  );

  const perAdultUnitPrice = items.reduce((sum, item) => sum + item.price, 0);

  function numInput(setter: (v: number) => void) {
    return (e: ChangeEvent<HTMLInputElement>) => setter(Math.max(0, Number(e.target.value)));
  }

  async function completeBooking(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus("loading");

    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;

    const childrenSummary = [
      childrenUnder3 > 0 ? `${childrenUnder3} under 3 (free)` : "",
      children3to8 > 0 ? `${children3to8} aged 3–8 (70% = ${formatPKR(perAdultUnitPrice * 0.7)} each)` : "",
      children8plus > 0 ? `${children8plus} aged 8+ (full = ${formatPKR(perAdultUnitPrice)} each)` : "",
    ].filter(Boolean).join(", ");

    const tourLines = items
      .map((item) => `• ${item.name}\n  Duration: ${item.duration}\n  Per adult: ${formatPKR(item.price)}`)
      .join("\n\n");

    const message =
      `Hello ${company.name},\n\nI would like to book the following:\n\n` +
      `${tourLines}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `TRAVELERS\n` +
      `Adults: ${adults} × ${formatPKR(perAdultUnitPrice)} = ${formatPKR(pricing.adultCost)}\n` +
      (children3to8 > 0 ? `Children 3–8 yrs: ${children3to8} × ${formatPKR(perAdultUnitPrice * 0.7)} = ${formatPKR(pricing.child38Cost)}\n` : "") +
      (children8plus > 0 ? `Children 8+ yrs: ${children8plus} × ${formatPKR(perAdultUnitPrice)} = ${formatPKR(pricing.child8plusCost)}\n` : "") +
      (childrenUnder3 > 0 ? `Children under 3: ${childrenUnder3} (FREE – lap seating)\n` : "") +
      (childrenSummary ? `Children breakdown: ${childrenSummary}\n` : "") +
      `\n💰 TOTAL AMOUNT: ${formatPKR(pricing.total)}\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `CUSTOMER DETAILS\n` +
      `Name: ${data.customerName}\n` +
      `Phone: ${data.phone}\n` +
      `WhatsApp: ${data.whatsapp}\n` +
      `Email: ${data.email || "Not provided"}\n` +
      `City: ${data.city}\n` +
      `Travel Date: ${data.travelDate}\n` +
      `Pickup City: ${data.pickupCity}\n` +
      (data.specialRequests ? `Special Requests: ${data.specialRequests}\n` : "") +
      `\nPlease confirm seat availability and advance payment details.`;

    try {
      await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          adults,
          childrenUnder3,
          children3to8,
          children8plus,
          items: items.map((i) => ({ tourName: i.name, quantity: i.quantity, price: i.price })),
          total: pricing.total,
        }),
      });
    } catch { /* non-blocking */ }

    /* Clear cart immediately before opening WhatsApp */
    localStorage.removeItem("myt-cart");
    window.dispatchEvent(new Event("myt-cart-updated"));
    window.dispatchEvent(new StorageEvent("storage", { key: "myt-cart", newValue: null }));
    /* Open WhatsApp in new tab */
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setStatus("done");
  }

  if (!mounted) {
    return (
      <section className="min-h-[60vh] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="h-96 animate-pulse rounded-2xl bg-[#e8f0eb]" />
        </div>
      </section>
    );
  }

  if (status === "done") {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#f4f8f5] px-4 py-20">
        <div className="w-full max-w-md rounded-2xl border border-[#d4e6da] bg-white p-10 text-center shadow-sm">
          <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#eef5f0]">
            <Icon name="whatsapp" className="h-9 w-9 text-[#25d366]" />
          </span>
          <h1 className="font-display text-2xl font-bold text-[#0f3d2e]">
            WhatsApp Opened!
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#6a7d72]">
            Your complete booking message has been prepared. Send it on WhatsApp to{" "}
            <strong>{company.whatsappDisplay}</strong> to confirm your seat and advance payment.
          </p>
          <div className="mt-7 space-y-3">
            <Link
              href="/tours"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f3d2e] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1a5e3b]"
            >
              <Icon name="compass" className="h-4 w-4" /> Browse More Tours
            </Link>
            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0f3d2e]/15 px-6 py-3.5 text-sm font-bold text-[#0f3d2e] transition hover:bg-[#eef5f0]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#f4f8f5] py-14 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Checkout</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0f3d2e] sm:text-4xl">
            Complete Your Booking
          </h1>
          <p className="mt-2 text-sm text-[#6a7d72]">
            Fill in your details. Price updates automatically based on your travelers. WhatsApp message is auto-generated.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-[#d4e6da] bg-white py-20 text-center shadow-sm">
            <Icon name="cart" className="h-12 w-12 text-[#c9a45c]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-[#0f3d2e]">Your cart is empty</h2>
            <Link href="/tours" className="mt-5 flex items-center gap-2 rounded-xl bg-[#0f3d2e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1a5e3b]">
              <Icon name="compass" className="h-4 w-4" /> Browse Tours
            </Link>
          </div>
        ) : (
          <form onSubmit={completeBooking}>
            <div className="grid gap-6 lg:grid-cols-[1fr_400px]">

              {/* ─── LEFT: Customer details ─── */}
              <div className="space-y-5">

                {/* Contact info */}
                <div className="rounded-2xl border border-[#d4e6da] bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="mb-5 flex items-center gap-2 font-display text-xl font-bold text-[#0f3d2e]">
                    <Icon name="users" className="h-5 w-5 text-[#047857]" /> Contact Details
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { name: "customerName", label: "Full Name", type: "text", placeholder: "Asad Rehman", required: true },
                      { name: "phone", label: "Phone Number", type: "tel", placeholder: "03xx-xxxxxxx", required: true },
                      { name: "whatsapp", label: "WhatsApp Number", type: "tel", placeholder: "03xx-xxxxxxx", required: true },
                      { name: "email", label: "Email (optional)", type: "email", placeholder: "you@email.com", required: false },
                      { name: "city", label: "Your City", type: "text", placeholder: "Lahore / Karachi…", required: true },
                      { name: "pickupCity", label: "Pickup Point", type: "text", placeholder: "Lahore / Islamabad", required: true },
                    ].map(({ name, label, type, placeholder, required }) => (
                      <label key={name} className="grid gap-1.5">
                        <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#374740]">
                          {label} {required && <span className="text-red-500">*</span>}
                        </span>
                        <input
                          name={name}
                          type={type}
                          required={required}
                          placeholder={placeholder}
                          className="rounded-xl border border-[#d4e6da] bg-[#f9fbf9] px-4 py-3 text-sm outline-none transition focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/10"
                        />
                      </label>
                    ))}
                    <label className="grid gap-1.5 sm:col-span-2">
                      <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#374740]">
                        Travel Date <span className="text-red-500">*</span>
                      </span>
                      <input
                        name="travelDate"
                        type="date"
                        required
                        className="rounded-xl border border-[#d4e6da] bg-[#f9fbf9] px-4 py-3 text-sm outline-none transition focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/10"
                      />
                    </label>
                  </div>
                </div>

                {/* ── Traveler count + dynamic pricing ── */}
                <div className="rounded-2xl border border-[#d4e6da] bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="mb-2 flex items-center gap-2 font-display text-xl font-bold text-[#0f3d2e]">
                    <Icon name="users" className="h-5 w-5 text-[#047857]" /> Travelers & Pricing
                  </h2>
                  <p className="mb-5 text-[12px] leading-5 text-[#6a7d72]">
                    Price updates live. Kids policy: under 3 free · 3–8 yrs 70% · 8+ full adult price.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Adults */}
                    <label className="grid gap-1.5">
                      <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#374740]">
                        Adults (8+ yrs) <span className="text-red-500">*</span>
                      </span>
                      <div className="flex items-center gap-3 rounded-xl border border-[#d4e6da] bg-[#f9fbf9] px-4 py-2.5">
                        <button type="button" onClick={() => setAdults((v) => Math.max(1, v - 1))}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">−</button>
                        <input type="number" name="adults" value={adults} onChange={numInput(setAdults)} min={1}
                          className="min-w-0 flex-1 bg-transparent text-center text-sm font-bold text-[#0f3d2e] outline-none" />
                        <button type="button" onClick={() => setAdults((v) => v + 1)}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">+</button>
                      </div>
                      <span className="text-[11px] text-[#8a9e94]">
                        {adults} × {formatPKR(perAdultUnitPrice)} = <strong className="text-[#0f3d2e]">{formatPKR(pricing.adultCost)}</strong>
                      </span>
                    </label>

                    {/* Children under 3 */}
                    <label className="grid gap-1.5">
                      <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#374740]">
                        Children Under 3
                        <span className="ml-1.5 rounded-full bg-green-100 px-2 py-0.5 text-[9px] font-black text-green-700">FREE</span>
                      </span>
                      <div className="flex items-center gap-3 rounded-xl border border-[#d4e6da] bg-[#f9fbf9] px-4 py-2.5">
                        <button type="button" onClick={() => setChildrenUnder3((v) => Math.max(0, v - 1))}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">−</button>
                        <input type="number" name="childrenUnder3" value={childrenUnder3} onChange={numInput(setChildrenUnder3)} min={0}
                          className="min-w-0 flex-1 bg-transparent text-center text-sm font-bold text-[#0f3d2e] outline-none" />
                        <button type="button" onClick={() => setChildrenUnder3((v) => v + 1)}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">+</button>
                      </div>
                      <span className="text-[11px] text-[#8a9e94]">Lap seating · no seat · free of charge</span>
                    </label>

                    {/* Children 3–8 */}
                    <label className="grid gap-1.5">
                      <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#374740]">
                        Children 3–8 yrs
                        <span className="ml-1.5 rounded-full bg-[#fff3cd] px-2 py-0.5 text-[9px] font-black text-[#8a6f4d]">70%</span>
                      </span>
                      <div className="flex items-center gap-3 rounded-xl border border-[#d4e6da] bg-[#f9fbf9] px-4 py-2.5">
                        <button type="button" onClick={() => setChildren3to8((v) => Math.max(0, v - 1))}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">−</button>
                        <input type="number" name="children3to8" value={children3to8} onChange={numInput(setChildren3to8)} min={0}
                          className="min-w-0 flex-1 bg-transparent text-center text-sm font-bold text-[#0f3d2e] outline-none" />
                        <button type="button" onClick={() => setChildren3to8((v) => v + 1)}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">+</button>
                      </div>
                      <span className="text-[11px] text-[#8a9e94]">
                        {children3to8} × {formatPKR(perAdultUnitPrice * 0.7)} = <strong className="text-[#0f3d2e]">{formatPKR(pricing.child38Cost)}</strong>
                      </span>
                    </label>

                    {/* Children 8+ */}
                    <label className="grid gap-1.5">
                      <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#374740]">
                        Children 8+ yrs
                        <span className="ml-1.5 rounded-full bg-[#e8f0eb] px-2 py-0.5 text-[9px] font-black text-[#0f3d2e]">Full</span>
                      </span>
                      <div className="flex items-center gap-3 rounded-xl border border-[#d4e6da] bg-[#f9fbf9] px-4 py-2.5">
                        <button type="button" onClick={() => setChildren8plus((v) => Math.max(0, v - 1))}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">−</button>
                        <input type="number" name="children8plus" value={children8plus} onChange={numInput(setChildren8plus)} min={0}
                          className="min-w-0 flex-1 bg-transparent text-center text-sm font-bold text-[#0f3d2e] outline-none" />
                        <button type="button" onClick={() => setChildren8plus((v) => v + 1)}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white font-bold text-[#0f3d2e] shadow-sm hover:bg-[#eef5f0]">+</button>
                      </div>
                      <span className="text-[11px] text-[#8a9e94]">
                        {children8plus} × {formatPKR(perAdultUnitPrice)} = <strong className="text-[#0f3d2e]">{formatPKR(pricing.child8plusCost)}</strong>
                      </span>
                    </label>
                  </div>
                </div>

                {/* Special requests */}
                <div className="rounded-2xl border border-[#d4e6da] bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold text-[#0f3d2e]">
                    <Icon name="ticket" className="h-5 w-5 text-[#047857]" /> Special Requests
                  </h2>
                  <textarea
                    name="specialRequests"
                    rows={4}
                    placeholder="Hotel preference, dietary needs, pickup instructions, private customization…"
                    className="w-full rounded-xl border border-[#d4e6da] bg-[#f9fbf9] px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/10"
                  />
                </div>
              </div>

              {/* ─── RIGHT: Order summary ─── */}
              <div className="space-y-4">
                <div className="sticky top-24 rounded-2xl border border-[#d4e6da] bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="font-display text-xl font-bold text-[#0f3d2e]">Order Summary</h2>

                  {/* Tour items */}
                  <div className="mt-4 space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-bold text-[#0f3d2e]">{item.name}</p>
                          <p className="text-[11px] text-[#6a7d72]">{item.duration}</p>
                        </div>
                        <p className="shrink-0 text-[13px] font-bold text-[#0f3d2e]">
                          {formatPKR(item.price)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Price breakdown */}
                  <div className="mt-5 space-y-2 border-t border-[#e4ede8] pt-4 text-[13px] text-[#374740]">
                    {adults > 0 && (
                      <div className="flex justify-between gap-2">
                        <span className="text-[#6a7d72]">Adults × {adults}</span>
                        <span className="font-semibold">{formatPKR(pricing.adultCost)}</span>
                      </div>
                    )}
                    {children3to8 > 0 && (
                      <div className="flex justify-between gap-2">
                        <span className="text-[#6a7d72]">Children 3–8 yrs × {children3to8} <span className="text-[#c9a45c]">(70%)</span></span>
                        <span className="font-semibold">{formatPKR(pricing.child38Cost)}</span>
                      </div>
                    )}
                    {children8plus > 0 && (
                      <div className="flex justify-between gap-2">
                        <span className="text-[#6a7d72]">Children 8+ yrs × {children8plus}</span>
                        <span className="font-semibold">{formatPKR(pricing.child8plusCost)}</span>
                      </div>
                    )}
                    {childrenUnder3 > 0 && (
                      <div className="flex justify-between gap-2">
                        <span className="text-[#6a7d72]">Under 3 yrs × {childrenUnder3}</span>
                        <span className="font-semibold text-green-600">FREE</span>
                      </div>
                    )}
                  </div>

                  {/* Grand total — no tax */}
                  <div className="mt-4 rounded-xl bg-[#f4f8f5] px-4 py-4">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-base font-bold text-[#0f3d2e]">Total Amount</span>
                      <span className="font-display text-2xl font-bold text-[#0f3d2e]">
                        {formatPKR(pricing.total)}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#8a9e94]">No hidden charges · No tax · No service fee</p>
                    <p className="mt-2 text-[11px] font-semibold text-[#4a6355]">
                      30% advance = {formatPKR(pricing.total * 0.3)} · rest at departure
                    </p>
                  </div>

                  {/* Payment methods — JazzCash / EasyPaisa only */}
                  <div className="mt-4 rounded-xl border border-[#d4e6da] bg-[#f9fbf9] p-4 text-[12px] text-[#6a7d72]">
                    <p className="mb-2 font-bold text-[#374740]">Advance Payment Methods:</p>
                    <p>📱 JazzCash: <strong className="text-[#0f3d2e]">{company.whatsappDisplay}</strong></p>
                    <p className="mt-1">📱 EasyPaisa: <strong className="text-[#0f3d2e]">{company.whatsappDisplay}</strong></p>
                    <p className="mt-2 text-[10px] leading-4 text-[#8a9e94]">Send advance screenshot to WhatsApp with your name to confirm your seat.</p>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-6 py-4 text-sm font-extrabold text-white shadow-md shadow-green-500/20 transition hover:bg-[#1ebe5d] disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Opening WhatsApp…
                      </>
                    ) : (
                      <>
                        <Icon name="whatsapp" className="h-5 w-5" />
                        Complete Booking on WhatsApp
                      </>
                    )}
                  </button>

                  <p className="mt-3 text-center text-[11px] text-[#8a9e94]">
                    Opens WhatsApp with your complete booking message pre-filled
                  </p>
                </div>
              </div>

            </div>
          </form>
        )}
      </div>
    </section>
  );
}
