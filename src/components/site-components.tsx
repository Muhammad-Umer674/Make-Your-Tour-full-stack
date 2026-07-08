"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { Icon, type IconName } from "@/components/icons";
import { company, formatPKR, getWhatsAppUrl, tourWhatsAppMessage, type Destination, type Tour } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function SectionIntro({ eyebrow, title, description, align = "center" }: { eyebrow: string; title: string; description?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-extrabold uppercase tracking-[0.34em] text-[#c09b51]">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-[#0f3d2e] md:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-base leading-8 text-[#5f6f68] md:text-lg">{description}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="premium-container py-5 text-sm text-[#65756d]">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="font-semibold text-[#0f3d2e]">Home</Link></li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.href ? <Link href={item.href} className="font-semibold text-[#0f3d2e]">{item.label}</Link> : <span>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function addToCart(tour: Tour) {
  const key = "myt-cart";
  const existing = JSON.parse(localStorage.getItem(key) || "[]") as Array<{ id: number; quantity: number }>;
  const index = existing.findIndex((item) => item.id === tour.id);
  if (index >= 0) {
    existing[index] = { ...existing[index], quantity: existing[index].quantity + 1 };
  } else {
    existing.push({ id: tour.id, slug: tour.slug, name: tour.name, price: tour.price, duration: tour.duration, image: tour.image, quantity: 1 } as never);
  }
  localStorage.setItem(key, JSON.stringify(existing));
  window.dispatchEvent(new Event("myt-cart-updated"));
}

export function AddToCartButton({ tour, className = "" }: { tour: Tour; className?: string }) {
  const [added, setAdded] = useState(false);
  return (
    <button
      onClick={() => {
        addToCart(tour);
        setAdded(true);
      }}
      className={className || "rounded-full border border-[#0f3d2e]/12 px-5 py-3 text-sm font-bold text-[#0f3d2e] transition hover:bg-[#eef4ea]"}
    >
      {added ? "Added To Cart" : "Add To Cart"}
    </button>
  );
}

export function TourCard({ tour, view = "grid" }: { tour: Tour; view?: "grid" | "list" }) {
  const [added, setAdded] = useState(false);
  const whatsappUrl = getWhatsAppUrl(tourWhatsAppMessage(tour));
  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-[#d4e6da] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,61,46,0.14)] ${
        view === "list" ? "sm:grid sm:grid-cols-[260px_1fr]" : "flex flex-col"
      }`}
    >
      {/* Image */}
      <Link href={`/tours/${tour.slug}`} className="relative block overflow-hidden">
        <img
          src={tour.image}
          alt={`${tour.name} Pakistan tour`}
          loading="lazy"
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/8 to-transparent" />
        {/* Category badge */}
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#0f3d2e] backdrop-blur">
          <Icon name="sparkles" className="h-3 w-3 text-[#c9a45c]" />{tour.category}
        </span>
        {/* Wishlist */}
        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/88 text-[#0f3d2e] backdrop-blur transition hover:text-[#047857]"
          aria-label={`Add ${tour.name} to wishlist`}
        >
          <Icon name="heart" className="h-4 w-4" />
        </button>
        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 px-3 pb-3 text-white">
          <div>
            <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d8b86a]">
              <Icon name="map" className="h-3 w-3" />{tour.location.split("•")[0].trim()}
            </p>
            <h3 className="mt-0.5 font-display text-base font-bold leading-snug">{tour.name}</h3>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-black/30 px-2 py-1 text-[11px] font-bold backdrop-blur">
            <Icon name="star" className="h-3 w-3 text-[#d8b86a]" /> {tour.rating}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Meta */}
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-medium text-[#6a7d72]">
          <span className="flex items-center gap-1"><Icon name="calendar" className="h-3 w-3 text-[#047857]" />{tour.duration}</span>
          <span className="flex items-center gap-1"><Icon name="users" className="h-3 w-3 text-[#047857]" />{tour.seatsRemaining} seats</span>
          <span className="flex items-center gap-1"><Icon name="compass" className="h-3 w-3 text-[#047857]" />{tour.difficulty}</span>
        </div>

        {/* Description */}
        <p className="mt-3 flex-1 text-[13px] leading-6 text-[#55696080] text-[#556960]">
          {tour.shortDescription.length > 90
            ? tour.shortDescription.slice(0, 90) + "…"
            : tour.shortDescription}
        </p>

        {/* Price + Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-[#8a6f4d]">From</p>
            <p className="font-display text-xl font-bold text-[#0f3d2e]">{formatPKR(tour.price)}</p>
            {tour.oldPrice && (
              <p className="text-[11px] text-[#8a6f4d] line-through">{formatPKR(tour.oldPrice)}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/tours/${tour.slug}`}
              className="flex items-center gap-1.5 rounded-xl border border-[#0f3d2e]/15 px-3.5 py-2 text-[12px] font-bold text-[#0f3d2e] transition hover:bg-[#eef4ea]"
            >
              <Icon name="arrow" className="h-3.5 w-3.5" /> Details
            </Link>
            <button
              onClick={() => { addToCart(tour); setAdded(true); }}
              className="flex items-center gap-1.5 rounded-xl border border-[#0f3d2e]/15 px-3.5 py-2 text-[12px] font-bold text-[#0f3d2e] transition hover:bg-[#eef4ea]"
            >
              <Icon name="cart" className="h-3.5 w-3.5" /> {added ? "Added" : "Cart"}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl bg-[#0f3d2e] px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-[#1a5e3b]"
            >
              <Icon name="whatsapp" className="h-3.5 w-3.5" /> Book
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article id={destination.slug} className="group relative overflow-hidden rounded-[2rem] bg-[#0f3d2e] text-white shadow-[0_24px_90px_rgba(15,61,46,0.18)]">
      <img src={destination.image} alt={`${destination.name} destination in Pakistan`} loading="lazy" className="h-96 w-full object-cover opacity-82 transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071b15] via-[#071b15]/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-7">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d8b86a]"><Icon name="map" className="h-4 w-4" />{destination.region}</p>
        <h3 className="mt-2 font-display text-3xl font-bold">{destination.name}</h3>
        <p className="mt-3 max-w-lg text-sm leading-7 text-white/78">{destination.description}</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-xs font-bold text-white/90"><Icon name="clock" className="h-4 w-4 text-[#d8b86a]" />Best season: {destination.bestSeason}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {destination.idealFor.map((item) => <span key={item} className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-bold"><Icon name="check" className="h-3.5 w-3.5 text-[#d8b86a]" />{item}</span>)}
        </div>
      </div>
    </article>
  );
}

export function FAQList({ items }: { items: Array<{ question: string; answer: string; category?: string }> }) {
  return (
    <div className="mx-auto max-w-4xl space-y-3">
      {items.map((item, index) => (
        <details key={item.question} className="group rounded-[1.5rem] border border-[#0f3d2e]/10 bg-white p-6 shadow-[0_18px_60px_rgba(15,61,46,0.06)]" open={index === 0}>
          <summary className="cursor-pointer list-none text-lg font-bold text-[#0f3d2e] marker:hidden">
            <span className="flex items-center justify-between gap-4">{item.question}<span className="text-2xl text-[#c9a45c] group-open:rotate-45">+</span></span>
          </summary>
          <p className="mt-4 leading-7 text-[#5f6f68]">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("Sending your message…");
    const payload = Object.fromEntries(formData.entries());
    try {
      await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      setStatus("Thank you. Our travel consultant will contact you shortly.");
      form.reset();
    } catch {
      setStatus(`Please WhatsApp us directly at ${company.whatsappDisplay}.`);
    }
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-[2rem] border border-[#0f3d2e]/10 bg-white p-6 shadow-[0_24px_80px_rgba(15,61,46,0.08)]">
      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" required placeholder="Full name" className="rounded-2xl border border-[#0f3d2e]/10 px-4 py-3 outline-none focus:border-[#047857]" />
        <input name="email" required type="email" placeholder="Email" className="rounded-2xl border border-[#0f3d2e]/10 px-4 py-3 outline-none focus:border-[#047857]" />
        <input name="phone" required placeholder="Phone / WhatsApp" className="rounded-2xl border border-[#0f3d2e]/10 px-4 py-3 outline-none focus:border-[#047857]" />
        <input name="subject" required placeholder="Subject" className="rounded-2xl border border-[#0f3d2e]/10 px-4 py-3 outline-none focus:border-[#047857]" />
      </div>
      <textarea name="message" required rows={6} placeholder="Tell us your destination, dates, number of travelers, and preferred budget." className="rounded-2xl border border-[#0f3d2e]/10 px-4 py-3 outline-none focus:border-[#047857]" />
      <button className="rounded-full bg-[#0f3d2e] px-6 py-4 font-bold text-white transition hover:bg-[#047857]">Send Travel Request</button>
      {status && <p className="text-sm font-semibold text-[#0f3d2e]" role="status">{status}</p>}
    </form>
  );
}

export function NewsletterForm() {
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    setStatus("Saving…");
    try {
      await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      setStatus("You are subscribed to premium travel updates.");
      form.reset();
    } catch {
      setStatus("Subscription could not be saved right now.");
    }
  }
  return (
    <form onSubmit={submit} className="mx-auto mt-8 flex max-w-xl rounded-full bg-white p-2 shadow-[0_20px_80px_rgba(15,61,46,0.12)]">
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input id="newsletter-email" name="email" required type="email" placeholder="Enter your email" className="min-w-0 flex-1 rounded-full px-5 outline-none" />
      <button className="rounded-full bg-[#0f3d2e] px-6 py-3 font-bold text-white">Subscribe</button>
      <span className="sr-only" role="status">{status}</span>
    </form>
  );
}

export function StatsStrip() {
  const stats = useMemo(() => [
    ["shield", "10+", "Years Experience"],
    ["users", "18k+", "Happy Travelers"],
    ["map", "850+", "Tours Completed"],
    ["star", "4.9/5", "Customer Rating"],
  ], []);
  return (
    <div className="grid gap-4 rounded-[2rem] border border-white/20 bg-white/12 p-4 backdrop-blur-xl md:grid-cols-4">
      {stats.map(([icon, value, label]) => (
        <div key={label} className="group rounded-[1.5rem] bg-white/12 p-5 text-center text-white transition hover:bg-white/18">
          <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-[#d8b86a]"><Icon name={icon as IconName} className="h-5 w-5" /></span>
          <p className="font-display text-4xl font-bold">{value}</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-white/70">{label}</p>
        </div>
      ))}
    </div>
  );
}
