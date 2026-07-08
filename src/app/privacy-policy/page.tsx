import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site-components";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy policy for Make Your Tour Pvt Ltd Pakistan travel bookings and website inquiries.", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPolicyPage() {
  return <><Breadcrumbs items={[{ label: "Privacy Policy" }]} /><section className="premium-container max-w-4xl py-16"><h1 className="font-display text-5xl font-bold text-[#0f3d2e]">Privacy Policy</h1><div className="mt-8 space-y-6 text-lg leading-9 text-[#4f625a]"><p>{company.name} collects inquiry, booking, contact, and travel preference information only to plan tours, confirm availability, process reservations, and provide customer support.</p><p>We do not sell traveler information. Booking details may be shared with hotels, transport partners, guides, and service providers when required to deliver your confirmed itinerary.</p><p>Payment, cancellation, and refund details are communicated before confirmation. You may request corrections or deletion of inquiry data by contacting {company.email}.</p></div></section></>;
}
