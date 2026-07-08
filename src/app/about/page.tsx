import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Breadcrumbs, JsonLd, SectionIntro } from "@/components/site-components";
import { company, getWhatsAppUrl, siteJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us – Government-Registered Pakistan Tour Operator",
  description:
    "Make Your Tour Pvt Ltd is a government-registered Pakistan tourism company offering scheduled group tours to Hunza, Skardu, Naran, Kashmir, Kumrat and more since 2016. WhatsApp 0307-4570096.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Make Your Tour Pvt Ltd", description: "Government-registered Pakistan group tour operator since 2016.", url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={siteJsonLd()} />
      <Breadcrumbs items={[{ label: "About" }]} />

      <section className="premium-container grid gap-12 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">About Us</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-tight text-[#0f3d2e] md:text-6xl">
            Pakistan's trusted group tour operator since 2016
          </h1>
          <p className="mt-5 text-lg leading-8 text-[#5f6f68]">
            Make Your Tour Pvt Ltd is a government-registered tourism company running scheduled group departures from Lahore every week. Males, females, families, bachelors and couples are all welcome on our tours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tours" className="inline-flex items-center gap-2 rounded-full bg-[#0f3d2e] px-7 py-3.5 font-bold text-white hover:bg-[#1a6045]">
              <Icon name="compass" className="h-4 w-4" /> Browse Tours
            </Link>
            <a href={getWhatsAppUrl(`Hello ${company.name}, I'd like to know more.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#0f3d2e]/15 px-7 py-3.5 font-bold text-[#0f3d2e] hover:bg-[#eef4ea]">
              <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
        <div className="relative">
          <img src={company.heroImage} alt="Make Your Tour Pakistan travel" className="h-[480px] w-full rounded-3xl object-cover shadow-[0_28px_80px_rgba(15,61,46,0.16)]" />
          <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-[0_18px_60px_rgba(15,61,46,0.12)]">
            <p className="font-display text-4xl font-bold text-[#0f3d2e]">18k+</p>
            <p className="text-sm font-bold uppercase tracking-wider text-[#8a6f4d]">Happy Travelers</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ec] py-16">
        <div className="premium-container">
          <SectionIntro eyebrow="Our Standards" title="What every tour includes" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["car", "Luxury AC Transport", "Private air-conditioned coaster or Grand Cabin depending on group size."],
              ["hotel", "Hotels & Beds", "Clean hotel stays on 4-5 pax sharing with beds and mattresses."],
              ["meal", "Meals Included", "Hygienic breakfast and dinner as per itinerary, with full menu details."],
              ["shield", "First Aid Kit", "Basic first aid kit carried on every tour for group safety."],
              ["users", "Tour Guide", "Professional guide accompanies every group for route safety and support."],
              ["camera", "Group Photography", "Group photo stops and photography assistance throughout the tour."],
            ].map(([icon, title, text]) => (
              <article key={title} className="rounded-2xl bg-white p-6 shadow-sm">
                <Icon name={icon as IconName} className="h-7 w-7 text-[#047857]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#0f3d2e]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#5f6f68]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
