import type { Metadata } from "next";
import { Breadcrumbs, SectionIntro } from "@/components/site-components";
import { destinations, tours } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tour Photo Gallery – Pakistan Mountains & Valleys",
  description:
    "View stunning photography from Hunza, Skardu, Naran, Fairy Meadows, Kumrat Valley, Neelam Valley and Swat Kalam Pakistan group tours.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const images = [
    ...destinations.map((d) => ({ src: d.image, title: d.name, caption: d.region })),
    ...tours.flatMap((t) =>
      t.gallery.map((src) => ({ src, title: t.name, caption: t.destination }))
    ),
  ].slice(0, 18);

  return (
    <>
      <Breadcrumbs items={[{ label: "Gallery" }]} />
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="Photo Gallery"
            title="Pakistan through our lens"
            description="Real images from our group tours across Hunza, Skardu, Naran, Kumrat, Kashmir and more."
          />

          <div className="mt-10 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
            {images.map((img, idx) => (
              <figure
                key={`${img.src}-${idx}`}
                className="break-inside-avoid overflow-hidden rounded-2xl bg-[#0f3d2e] shadow-sm"
              >
                <img
                  src={img.src}
                  alt={`${img.title} – ${img.caption} Pakistan tour photography`}
                  loading="lazy"
                  className="w-full object-cover transition duration-500 hover:scale-105"
                />
                <figcaption className="px-4 py-3 text-[12px] font-semibold text-white/80">
                  {img.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
