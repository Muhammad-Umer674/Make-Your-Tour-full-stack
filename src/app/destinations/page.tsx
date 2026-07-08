import type { Metadata } from "next";
import { Breadcrumbs, DestinationCard, SectionIntro } from "@/components/site-components";
import { destinations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pakistan Destinations | Hunza, Skardu, Swat & Fairy Meadows",
  description: "Explore premium Pakistan destinations including Hunza Valley, Skardu, Fairy Meadows, Swat, Kalam, and northern Pakistan travel seasons.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Destinations" }]} />
      <section className="premium-container py-16">
        <SectionIntro eyebrow="Destinations" title="Pakistan's most desired travel regions" description="Select a destination by season, comfort level, and travel purpose—family, honeymoon, corporate, adventure, or luxury." />
        <div className="mt-12 grid gap-7 md:grid-cols-2">{destinations.map((destination) => <DestinationCard key={destination.slug} destination={destination} />)}</div>
      </section>
    </>
  );
}
