import type { Metadata } from "next";
import { Breadcrumbs, SectionIntro } from "@/components/site-components";
import { testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Traveler Reviews – 18,000+ Happy Customers",
  description:
    "Read genuine reviews from Make Your Tour Pvt Ltd travelers who joined Hunza, Skardu, Naran, Kashmir and other Pakistan group tours.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  const doubled = [...testimonials, ...testimonials, ...testimonials];
  return (
    <>
      <Breadcrumbs items={[{ label: "Reviews" }]} />
      <section className="bg-[#f4f8f5] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="Traveler Reviews"
            title="18,000+ satisfied travelers can't be wrong"
            description="Real feedback from group tour participants across Pakistan."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doubled.map((item, idx) => (
              <figure
                key={`${item.name}-${idx}`}
                className="rounded-2xl border border-[#d4e6da] bg-white p-6 shadow-sm"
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
    </>
  );
}
