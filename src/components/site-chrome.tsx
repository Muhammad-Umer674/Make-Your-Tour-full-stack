"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { LogoMark } from "@/components/logo";
import { Icon } from "@/components/icons";
import { company, getWhatsAppUrl, tours } from "@/lib/site";

/* ── nav structure: 7 links only, no Destinations/Packages ── */
const NAV = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

const SOCIALS = [
  { key: "fb", href: "https://www.facebook.com/makeyourtour.pvtltd", label: "Facebook" },
  { key: "ig", href: "https://www.instagram.com/makeyourtour.pvtltd/", label: "Instagram" },
  { key: "tt", href: company.socials.tiktok, label: "TikTok" },
  { key: "yt", href: company.socials.youtube, label: "YouTube" },
];

/* ─────────────────────────────────────────────────────────
   Announcement bar
───────────────────────────────────────────────────────── */
function AnnouncementBar() {
  const items = [
    "Departures every Mon · Thu · Fri from Lahore",
    "30% advance confirms your seat",
    "Government-registered tourism company",
    "18 000+ happy travelers since 2016",
    "WhatsApp booking: 0307-4570096",
    "Family · Couples · Groups · All are welcome",
    "Hunza · Skardu · Kashmir · Kumrat · Fairy Meadows",
  ];
  const doubled = [...items, ...items];
  return (
    <div
      className="overflow-hidden bg-[#071e15] py-2 text-white"
      aria-label="Announcement bar"
    >
      <div className="announcement-track flex w-max gap-14 whitespace-nowrap px-6">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 text-[11px] font-semibold text-white/80">
            <span className="h-1 w-1 rounded-full bg-[#c9a45c]" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Logo  — uses the official triple-mountain brand mark
───────────────────────────────────────────────────────── */
function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-2.5"
      aria-label="Make Your Tour — home"
    >
      {/* Dark green badge with the real triple-mountain "M" mark */}
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f3d2e] shadow-md shadow-green-900/30 transition duration-200 group-hover:bg-[#1a5e3b]">
        <LogoMark peakColor="white" size={30} />
      </span>

      {/* Wordmark */}
      <span className={compact ? "hidden sm:block" : "block"}>
        <span className="block font-display text-[17px] font-extrabold leading-none tracking-tight text-[#0f3d2e] transition group-hover:text-[#1a5e3b]">
          Make Your Tour
        </span>
        <span className="mt-[3px] flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.32em] text-[#8a6f4d]">
          <span className="h-1 w-1 shrink-0 rounded-full bg-[#c9a45c]" />
          Pvt Limited
        </span>
      </span>
    </Link>
  );
}

/* ─────────────────────────────────────────────────────────
   Desktop tours mega-panel (shown as hover dropdown)
───────────────────────────────────────────────────────── */
function ToursMegaMenu() {
  return (
    <div className="invisible absolute left-0 top-[calc(100%+4px)] z-50 w-[680px] translate-y-2 overflow-hidden rounded-2xl border border-[#e4ede8] bg-white opacity-0 shadow-[0_20px_60px_rgba(15,61,46,0.14)] transition-all duration-200 group-hover/tours:visible group-hover/tours:translate-y-0 group-hover/tours:opacity-100">
      <div className="grid grid-cols-[1fr_240px]">
        {/* Tour list */}
        <div className="p-4">
          <p className="mb-2 px-2 text-[9px] font-black uppercase tracking-[0.32em] text-[#c9a45c]">
            All Tours
          </p>
          <div className="grid grid-cols-2 gap-0.5">
            {tours.map((t) => (
              <Link
                key={t.slug}
                href={`/tours/${t.slug}`}
                className="group/item flex items-start gap-2.5 rounded-xl px-3 py-2.5 transition hover:bg-[#f4f7ef]"
              >
                <Icon
                  name="compass"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857] transition group-hover/item:text-[#0f3d2e]"
                />
                <span>
                  <span className="block text-[12px] font-semibold leading-tight text-[#17211d]">
                    {t.name}
                  </span>
                  <span className="text-[11px] text-[#7a8a82]">
                    {t.duration} · PKR {Number(t.price).toLocaleString()}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
        {/* CTA panel */}
        <div className="flex flex-col justify-between bg-gradient-to-b from-[#0f3d2e] to-[#1a5e3b] p-5 text-white">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">
              Book Instantly
            </p>
            <h3 className="mt-2 font-display text-xl font-bold leading-snug">
              30% advance<br />secures your seat
            </h3>
            <p className="mt-2 text-[12px] leading-5 text-white/68">
              WhatsApp your name, tour choice and city. We confirm within minutes.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(`Hello ${company.name}, I want to book a tour.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#c9a45c] px-4 py-2.5 text-[12px] font-bold text-[#17211d] transition hover:bg-[#d8b86a]"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            WhatsApp: {company.whatsappDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Header
───────────────────────────────────────────────────────── */
function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Scroll detection
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Cart count
  useEffect(() => {
    const update = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("myt-cart") || "[]") as Array<{ quantity?: number }>;
        setCartCount(cart.reduce((s, i) => s + (i.quantity || 1), 0));
      } catch { setCartCount(0); }
    };
    update();
    window.addEventListener("storage", update);
    window.addEventListener("myt-cart-updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("myt-cart-updated", update);
    };
  }, []);

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim();
    window.location.href = q ? `/tours?search=${encodeURIComponent(q)}` : "/tours";
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-[#e4ede8] bg-white/96 shadow-[0_2px_20px_rgba(15,61,46,0.08)] backdrop-blur-2xl"
          : "border-b border-transparent bg-white/90 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">

        {/* ── Logo ── */}
        <Logo compact />

        {/* ── Desktop Nav ── */}
        <nav
          className="ml-6 hidden items-center gap-0.5 xl:flex"
          aria-label="Primary navigation"
        >
          {NAV.map((link) =>
            link.href === "/tours" ? (
              <div key="/tours" className="group/tours relative">
                <Link
                  href="/tours"
                  className={`flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-semibold transition duration-150 ${
                    isActive("/tours")
                      ? "bg-[#eef4ea] text-[#0f3d2e]"
                      : "text-[#374740] hover:bg-[#f4f7ef] hover:text-[#0f3d2e]"
                  }`}
                >
                  Tours
                  <svg className="h-3 w-3 text-current opacity-50" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                    <path d="M6 8L1 3h10L6 8z" />
                  </svg>
                </Link>
                <ToursMegaMenu />
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-[13px] font-semibold transition duration-150 ${
                  isActive(link.href)
                    ? "bg-[#eef4ea] text-[#0f3d2e]"
                    : "text-[#374740] hover:bg-[#f4f7ef] hover:text-[#0f3d2e]"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* ── Spacer ── */}
        <div className="flex-1" />

        {/* ── Desktop right actions ── */}
        <div className="hidden items-center gap-2 lg:flex">
          {/* Search */}
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center">
              <div className="relative">
                <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8a9e94]" />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onBlur={() => !query && setSearchOpen(false)}
                  autoFocus
                  placeholder="Search tours…"
                  className="w-44 rounded-xl border border-[#d0e0d8] bg-[#f7faf8] py-2 pl-8 pr-3 text-[13px] outline-none transition focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/12"
                />
              </div>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-xl border border-[#e0ebe4] text-[#5a7a68] transition hover:border-[#0f3d2e]/20 hover:bg-[#f4f7ef] hover:text-[#0f3d2e]"
              aria-label="Search tours"
            >
              <Icon name="search" className="h-4 w-4" />
            </button>
          )}

          {/* Cart */}
          <Link
            href="/cart"
            className="relative grid h-9 w-9 place-items-center rounded-xl border border-[#e0ebe4] text-[#5a7a68] transition hover:border-[#0f3d2e]/20 hover:bg-[#f4f7ef] hover:text-[#0f3d2e]"
            aria-label="Shopping cart"
          >
            <Icon name="cart" className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#c9a45c] text-[9px] font-black text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Divider */}
          <span className="h-6 w-px bg-[#dde8e2]" aria-hidden="true" />

          {/* Call */}
          <a
            href={`tel:${company.phone}`}
            className="hidden items-center gap-1.5 rounded-xl border border-[#e0ebe4] px-3.5 py-2 text-[12px] font-semibold text-[#374740] transition hover:border-[#0f3d2e]/25 hover:bg-[#f4f7ef] hover:text-[#0f3d2e] xl:flex"
          >
            <Icon name="phone" className="h-3.5 w-3.5 text-[#047857]" />
            {company.phone}
          </a>

          {/* WhatsApp CTA */}
          <a
            href={getWhatsAppUrl(`Hello ${company.name}, I want to book a tour.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl bg-[#0f3d2e] px-4 py-2 text-[12px] font-bold text-white shadow-sm shadow-green-900/20 transition hover:bg-[#1a5e3b]"
          >
            <Icon name="whatsapp" className="h-3.5 w-3.5" />
            Book Now
          </a>
        </div>

        {/* ── Mobile: cart + hamburger ── */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/cart"
            className="relative grid h-9 w-9 place-items-center rounded-xl border border-[#e0ebe4] text-[#5a7a68]"
            aria-label="Cart"
          >
            <Icon name="cart" className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#c9a45c] text-[9px] font-black text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-xl border border-[#e0ebe4] text-[#374740]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4.5 w-4.5 h-5 w-5">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h8a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <div className="border-t border-[#e8efe9] bg-white lg:hidden">
          <div className="mx-auto max-w-[1200px] px-4 pb-5 pt-3 sm:px-6">
            {/* Mobile search */}
            <form onSubmit={handleSearch} className="mb-3 flex gap-2">
              <div className="relative flex-1">
                <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a9e94]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tours…"
                  className="w-full rounded-xl border border-[#d8e6df] bg-[#f5f9f6] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#047857]"
                />
              </div>
              <button className="rounded-xl bg-[#0f3d2e] px-4 py-2.5 text-sm font-bold text-white">
                Go
              </button>
            </form>

            {/* Nav links */}
            <nav className="grid gap-0.5">
              {NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive(link.href)
                      ? "bg-[#eef4ea] text-[#0f3d2e]"
                      : "text-[#374740] hover:bg-[#f4f7ef]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile CTA buttons */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={`tel:${company.phone}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#0f3d2e]/15 py-3 text-sm font-bold text-[#0f3d2e]"
              >
                <Icon name="phone" className="h-4 w-4" /> Call Us
              </a>
              <a
                href={getWhatsAppUrl(`Hello ${company.name}, I want to book a tour.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0f3d2e] py-3 text-sm font-bold text-white"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ─────────────────────────────────────────────────────────
   Footer
───────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#071e15] text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0f3d2e] shadow-md">
                <LogoMark peakColor="white" size={32} />
              </span>
              <div>
                <p className="font-display text-xl font-bold leading-tight">{company.name}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#c9a45c]">Pakistan Tourism · Est. 2016</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[13px] leading-6 text-white/55">
              Government-registered group tour operator. Weekly departures from Lahore to Hunza, Skardu, Naran, Kashmir, Kumrat, Fairy Meadows and more.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex items-center gap-2">
              {SOCIALS.map(({ key, href, label }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-white/55 transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                >
                  {key === "fb" && (
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  )}
                  {key === "ig" && (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" strokeWidth="0" />
                    </svg>
                  )}
                  {key === "tt" && (
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 100 12.68 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1-.07z" />
                    </svg>
                  )}
                  {key === "yt" && (
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Navigation</h3>
            <nav className="grid gap-3 text-[13px] text-white/60">
              {NAV.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              ))}
              <Link href="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="transition hover:text-white">Terms</Link>
            </nav>
          </div>

          {/* Popular tours */}
          <div>
            <h3 className="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Popular Tours</h3>
            <nav className="grid gap-3 text-[13px] text-white/60">
              {tours.slice(0, 7).map((t) => (
                <Link key={t.slug} href={`/tours/${t.slug}`} className="transition hover:text-white">
                  {t.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Contact</h3>
            <div className="grid gap-3 text-[13px] text-white/60">
              <a href={`tel:${company.phone}`} className="flex items-start gap-2.5 transition hover:text-white">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" />
                {company.phone}
              </a>
              <a
                href={getWhatsAppUrl(`Hello ${company.name}, I want to book a tour.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition hover:text-white"
              >
                <Icon name="whatsapp" className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" />
                {company.whatsappDisplay}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-start gap-2.5 transition hover:text-white">
                <Icon name="ticket" className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" />
                {company.email}
              </a>
              <p className="flex items-start gap-2.5">
                <Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" />
                Thokar Niaz Baig, Lahore
              </p>
              <p className="flex items-start gap-2.5">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" />
                Daily 9 AM – 10 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 py-4 text-[11px] text-white/35 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>Government-registered Pakistan tourism company · WhatsApp: {company.whatsappDisplay}</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────
   Floating action buttons
───────────────────────────────────────────────────────── */
function FloatingActions() {
  return (
    <>
      {/* Bottom-left: Call */}
      <a
        href={`tel:${company.phone}`}
        className="fixed bottom-6 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#0f3d2e] text-white shadow-[0_4px_24px_rgba(15,61,46,0.38)] transition hover:scale-105 hover:bg-[#1a5e3b]"
        aria-label={`Call ${company.phone}`}
      >
        <Icon name="phone" className="h-6 w-6" />
      </a>

      {/* Bottom-right: WhatsApp + Back-to-top */}
      <div className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-3">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0f3d2e]/15 bg-white text-[#0f3d2e] shadow-[0_2px_16px_rgba(0,0,0,0.12)] transition hover:scale-105 hover:bg-[#eef4ea]"
          aria-label="Back to top"
        >
          <Icon name="arrow" className="h-5 w-5 -rotate-90" />
        </button>
        <a
          href={getWhatsAppUrl(`Hello ${company.name}, I want to book a Pakistan tour.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_4px_24px_rgba(37,211,102,0.36)] transition hover:scale-105 hover:bg-[#1ebe5d]"
          aria-label="WhatsApp booking"
        >
          <Icon name="whatsapp" className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   Site chrome wrapper
───────────────────────────────────────────────────────── */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#0f3d2e] focus:shadow-lg"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
