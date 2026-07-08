import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { FAQList, JsonLd, NewsletterForm, SectionIntro, TourCard } from "@/components/site-components";
import {
  company,
  faqs,
  formatPKR,
  getWhatsAppUrl,
  siteJsonLd,
  testimonials,
  travelCategories,
} from "@/lib/site";
import { getFeaturedTours, getAllTours } from "@/lib/queries";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const catIcons: Record<string, IconName> = {
  "group-tour": "mountain",
  "family-tour": "users",
  adventure: "compass",
  kashmir: "map",
  weekend: "calendar",
};

export default async function HomePage() {
  // Fetch data dynamically from DB
  const featured = await getFeaturedTours(4);
  const allTours = await getAllTours();

  const jsonLd = [
    siteJsonLd(),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.slice(0, 4).map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#071e15] text-white">
        <img
          src={company.heroImage}
          alt="Snow-capped mountains in Hunza Valley Pakistan"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071e15]/95 via-[#071e15]/75 to-[#071e15]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071e15]/60 via-transparent to-transparent" />
        <div className="pointer-events-none absolute -left-32 top-1/3 hidden h-96 w-96 rounded-full border border-white/5 lg:block" />
        <div className="pointer-events-none absolute right-[38%] top-16 hidden h-20 w-20 rounded-full border border-[#c9a45c]/20 lg:block" />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div className="animate-fade-up">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#c9a45c] backdrop-blur-sm">
                <Icon name="shield" className="h-3 w-3" />
                Government-Registered Tourism
              </span>

              <h1 className="font-display text-4xl font-bold leading-[1.0] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
                Discover Pakistan<br />
                <span className="text-[#c9a45c]">Like Never Before</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-white/75 sm:text-[17px]">
                Weekly group departures from Lahore every Monday, Thursday &amp; Friday — Hunza,
                Skardu, Naran, Kashmir, Kumrat, Fairy Meadows &amp; weekend escapes. Transport,
                hotel, meals, guide &amp; first aid all included.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  ["car", "Luxury AC Transport"],
                  ["hotel", "Hotels Included"],
                  ["meal", "Meals Included"],
                  ["users", "All Groups Welcome"],
                ].map(([ic, lb]) => (
                  <span
                    key={lb}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-[11px] font-semibold text-white/85 backdrop-blur-sm"
                  >
                    <Icon name={ic as IconName} className="h-3 w-3 text-[#c9a45c]" />
                    {lb}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/tours"
                  className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-[13px] font-extrabold text-[#0f3d2e] shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <Icon name="compass" className="h-4 w-4" /> View All Tours
                </Link>
                <a
                  href={getWhatsAppUrl(`Hello ${company.name}, I want to book a tour.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-[#25d366] px-6 py-3 text-[13px] font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-lg"
                >
                  <Icon name="whatsapp" className="h-4 w-4" /> Book on WhatsApp
                </a>
                <a
                  href={`tel:${company.phone}`}
                  className="flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-[13px] font-extrabold text-white transition hover:bg-white/10"
                >
                  <Icon name="phone" className="h-4 w-4" /> {company.phone}
                </a>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute -left-6 top-6 z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/12 px-4 py-3 shadow-lg backdrop-blur-xl">
                <div className="flex text-[#c9a45c] text-lg">★★★★★</div>
                <div>
                  <p className="text-xs font-black text-white">4.9 / 5 Rated</p>
                  <p className="text-[11px] text-white/55">18 000+ travelers</p>
                </div>
              </div>

              <div className="animate-soft-float overflow-hidden rounded-[22px] border border-white/18 bg-white/10 p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
                <div className="overflow-hidden rounded-[16px]">
                  <img
                    src="https://images.pexels.com/photos/35302567/pexels-photo-35302567.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=600"
                    alt="Shangrila Resort Skardu Pakistan"
                    className="h-72 w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#c9a45c]">
                      <Icon name="sparkles" className="h-3 w-3" /> Featured Tour
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                      {featured[0]?.name ?? "8 Days Grand Northern Tour"}
                    </h2>
                    <p className="mt-0.5 text-[11px] text-white/55">{featured[0]?.duration}</p>
                  </div>
                  <div className="shrink-0 rounded-xl bg-white px-3.5 py-2.5 text-center">
                    <p className="text-[9px] font-bold uppercase text-[#8a6f4d]">From</p>
                    <p className="font-display text-lg font-bold text-[#0f3d2e]">
                      {formatPKR(featured[0]?.price ?? 33999)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 right-3 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0f3d2e]/85 px-4 py-2.5 shadow-lg backdrop-blur-xl">
                <Icon name="calendar" className="h-4 w-4 text-[#c9a45c]" />
                <p className="text-[12px] font-bold text-white">Mon · Thu · Fri departures</p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["shield", "10+", "Years Active"],
              ["users", "18k+", "Happy Travelers"],
              ["map", String(allTours.length), "Tour Packages"],
              ["star", "4.9/5", "Group Rating"],
            ].map(([ic, val, lbl]) => (
              <div
                key={lbl}
                className="flex flex-col items-center rounded-xl border border-white/10 bg-white/8 px-4 py-4 text-center backdrop-blur-sm"
              >
                <Icon name={ic as IconName} className="h-5 w-5 text-[#c9a45c]" />
                <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">{val}</p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">{lbl}</p>
              </div>
            ))}
          </div>
        </div>

        <svg
          className="absolute bottom-0 left-0 w-full text-white"
          viewBox="0 0 1440 60"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 40 C360 60 720 20 1080 40 C1260 50 1380 36 1440 30 L1440 60 L0 60Z" fill="currentColor" />
        </svg>
      </section>

      {/* ═══════════════════════ FEATURED TOURS ═══════════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="Featured Tours"
            title="Scheduled departures every week"
            description="Pick a tour, pay 30% advance and your seat is confirmed. WhatsApp us at 0307-4570096."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((t) => <TourCard key={t.id} tour={t as any} />)}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0f3d2e]/15 px-7 py-3.5 text-sm font-bold text-[#0f3d2e] transition hover:bg-[#0f3d2e] hover:text-white"
            >
              <Icon name="compass" className="h-4 w-4" /> Browse All {allTours.length} Tours
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ CATEGORIES ═══════════════════════════ */}
      <section className="bg-[#f4f8f5] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Tour Categories" title="Find your perfect adventure" />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {travelCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/tours?category=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-[#cce0d4] bg-white p-5 transition hover:-translate-y-1 hover:border-[#0f3d2e]/30 hover:bg-[#0f3d2e] hover:shadow-[0_16px_48px_rgba(15,61,46,0.18)]"
              >
                <span className="absolute -right-5 -top-5 h-16 w-16 rounded-full bg-[#e8f0eb]/70 transition group-hover:bg-white/8" />
                <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-[#eef5f0] text-[#0f3d2e] transition group-hover:bg-white/15 group-hover:text-[#c9a45c]">
                  <Icon name={catIcons[cat.slug] || "compass"} className="h-5 w-5" />
                </span>
                <h3 className="relative mt-5 text-sm font-bold leading-snug text-[#17211d] group-hover:text-white">
                  {cat.name}
                </h3>
                <p className="relative mt-1.5 hidden text-[11px] leading-5 text-[#6a7d72] group-hover:text-white/65 sm:block">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHY CHOOSE US ════════════════════════ */}
      <section className="bg-[#0f3d2e] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Why Choose Us</p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Registered, reliable &amp;<br className="hidden sm:block" /> always reachable
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-white/68">
                Every tour includes luxury transport, clean hotel stays, hygienic meals, a professional
                guide, first aid kit and active WhatsApp support from booking through to return.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/tours"
                  className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0f3d2e] transition hover:bg-[#f4f8f5]"
                >
                  <Icon name="compass" className="h-4 w-4" /> View Tours
                </Link>
                <a
                  href={getWhatsAppUrl(`Hello ${company.name}, I want to book a tour.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/22 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["phone", "Consult", "Tell us your city, dates, group size & budget."],
                ["shield", "Confirm", "We verify availability and share exact inclusions."],
                ["ticket", "Advance", "30% advance secures your seat before departure."],
                ["whatsapp", "Support", "WhatsApp team stays active throughout your tour."],
              ].map(([ic, title, text]) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/10 bg-white/8 p-5 transition hover:bg-white/12"
                >
                  <Icon name={ic as IconName} className="h-5 w-5 text-[#c9a45c]" />
                  <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-[12px] leading-5 text-white/60">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ TESTIMONIALS ═════════════════════════ */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Traveler Reviews" title="Trusted by 18,000+ satisfied travelers" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="rounded-2xl border border-[#cce0d4] bg-white p-6 shadow-sm"
              >
                <div className="flex text-[#c9a45c]">{"★".repeat(item.rating)}</div>
                <blockquote className="mt-4 text-[14px] leading-7 text-[#33433d]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eef4ea] text-sm font-black text-[#0f3d2e]">
                    {item.name.charAt(0)}
                  </span>
                  <span>
                    <strong className="block text-sm font-bold text-[#0f3d2e]">{item.name}</strong>
                    <span className="text-[11px] text-[#7a8a82]">{item.location}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ FAQs ══════════════════════════════════ */}
      <section className="bg-[#f4f8f5] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Quick Answers" title="Common questions before booking" />
          <div className="mt-10">
            <FAQList items={faqs.slice(0, 4)} />
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0f3d2e] hover:underline"
            >
              View all FAQs <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ CTA ═══════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#0f3d2e] py-14 text-center text-white sm:py-16">
        <div className="pointer-events-none absolute left-6 top-6 h-40 w-40 rounded-full bg-[#c9a45c]/12 blur-3xl" />
        <div className="pointer-events-none absolute bottom-6 right-6 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">
            Ready to Travel?
          </p>
          <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl font-bold sm:text-4xl">
            Book your 2026 tour today
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[14px] leading-6 text-white/65">
            WhatsApp your name, tour and city. We confirm seats, advance amount and departure
            details within minutes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl(`Hello ${company.name}, I want to book a 2026 Pakistan tour.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-[#25d366] px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#1ebe5d]"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp: {company.whatsappDisplay}
            </a>
            <Link
              href="/tours"
              className="flex items-center gap-2 rounded-xl border border-white/22 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <Icon name="compass" className="h-5 w-5" /> Browse Tours
            </Link>
          </div>
          <div className="mt-10">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
