import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site-components";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms and conditions for Make Your Tour Pvt Ltd Pakistan tour bookings, availability, cancellations, and travel services.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <><Breadcrumbs items={[{ label: "Terms" }]} /><section className="premium-container max-w-4xl py-16"><h1 className="font-display text-5xl font-bold text-[#0f3d2e]">Terms & Conditions</h1><div className="mt-8 space-y-6 text-lg leading-9 text-[#4f625a]"><p>All bookings with {company.name} are subject to availability of hotels, vehicles, guides, permits, routes, weather, and supplier confirmations.</p><p>Prices may vary by travel date, hotel category, group size, flight status, road conditions, and requested customization. Inclusions and exclusions are shared before payment.</p><p>Cancellations and refunds depend on supplier policies and confirmed commitments. Travelers are responsible for valid identification, personal medication, punctuality, and compliance with local safety instructions.</p></div></section></>;
}
