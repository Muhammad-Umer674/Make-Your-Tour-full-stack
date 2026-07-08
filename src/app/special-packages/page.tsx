import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/icons";
import { Breadcrumbs, SectionIntro, TourCard } from "@/components/site-components";
import { tours, travelCategories } from "@/lib/site";

const categoryIcons: Record<string, IconName> = {
  "group-tour": "mountain",
  "family-tour": "users",
  adventure: "compass",
  kashmir: "map",
  weekend: "calendar",
};

export const metadata: Metadata = {
  title: "Special Packages | Honeymoon, Family, Corporate & Luxury Tours",
  description: "Premium Pakistan special packages for honeymoon couples, family vacations, corporate retreats, adventure travelers, budget tours, and luxury private trips.",
  alternates: { canonical: "/special-packages" },
};

export default function SpecialPackagesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Special Packages" }]} />
      <section className="bg-[#f7f4ec] py-16">
        <div className="premium-container">
          <SectionIntro eyebrow="Special Packages" title="Purpose-built tours for every premium traveler" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {travelCategories.map((category) => <div key={category.slug} className="group rounded-[2rem] bg-white p-6 shadow-[0_18px_70px_rgba(15,61,46,0.07)] transition hover:-translate-y-1 hover:bg-[#0f3d2e]"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#f4f7ef] text-[#0f3d2e] group-hover:bg-white/12 group-hover:text-[#d8b86a]"><Icon name={categoryIcons[category.slug] || "compass"} className="h-7 w-7" /></span><h2 className="mt-6 font-display text-2xl font-bold text-[#0f3d2e] group-hover:text-white">{category.name}</h2><p className="mt-3 text-sm leading-7 text-[#5f6f68] group-hover:text-white/72">{category.description}</p></div>)}
          </div>
          <div className="mt-14 grid gap-7 lg:grid-cols-3">{tours.map((tour) => <TourCard key={tour.slug} tour={tour} />)}</div>
        </div>
      </section>
    </>
  );
}
