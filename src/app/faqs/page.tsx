import type { Metadata } from "next";
import { Breadcrumbs, FAQList, JsonLd, SectionIntro } from "@/components/site-components";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs – Pakistan Tour Booking Questions",
  description:
    "Frequently asked questions about booking Pakistan group tours with Make Your Tour Pvt Ltd – advance payments, cancellations, kids policy, jeep charges, and more.",
  alternates: { canonical: "/faqs" },
};

export default function FAQsPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }} />
      <Breadcrumbs items={[{ label: "FAQs" }]} />
      <section className="bg-[#f4f8f5] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="FAQs"
            title="Everything you need before booking"
            description="Clear answers about payments, advance amounts, cancellations, kids policy and jeep charges."
          />
          <div className="mt-10">
            <FAQList items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
