import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton, Breadcrumbs, FAQList, JsonLd, SectionIntro, TourCard } from "@/components/site-components";
import { company, formatPKR, getWhatsAppUrl, tourWhatsAppMessage } from "@/lib/site";
import { getAllTours, getTourBySlug, getRelatedTours } from "@/lib/queries";

export async function generateStaticParams() {
  const tours = await getAllTours();
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) return { title: "Tour Not Found" };
  return {
    title: tour.seoTitle || tour.name,
    description: tour.seoDescription || tour.shortDescription,
    keywords: tour.keywords || [],
    alternates: { canonical: `/tours/${tour.slug}` },
    openGraph: { title: tour.seoTitle || tour.name, description: tour.seoDescription || tour.shortDescription, images: [{ url: tour.image, width: 1200, height: 630, alt: tour.name }] },
    twitter: { card: "summary_large_image", title: tour.seoTitle || tour.name, description: tour.seoDescription || tour.shortDescription, images: [tour.image] },
  };
}

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) notFound();
  
  const allTours = await getAllTours();
  // Simple related logic for now
  const related = allTours.filter(t => t.id !== tour.id && (t.destination === tour.destination || t.category === tour.category)).slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: tour.name,
      description: tour.seoDescription || tour.shortDescription,
      image: tour.gallery || [tour.image],
      touristType: tour.tags || [],
      itinerary: (tour.itinerary || []).map((item: any) => item.title).join(", "),
      offers: { "@type": "Offer", price: tour.price, priceCurrency: "PKR", availability: "https://schema.org/InStock", url: `${company.url}/tours/${tour.slug}` },
      aggregateRating: { "@type": "AggregateRating", ratingValue: tour.rating, reviewCount: tour.reviewCount },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: company.url },
        { "@type": "ListItem", position: 2, name: "Tours", item: `${company.url}/tours` },
        { "@type": "ListItem", position: 3, name: tour.name, item: `${company.url}/tours/${tour.slug}` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: "Tours", href: "/tours" }, { label: tour.name }]} />
      <section className="premium-container grid gap-8 pb-16 lg:grid-cols-[1.12fr_0.88fr]">
        <div>
          <div className="overflow-hidden rounded-[2.5rem] bg-[#0f3d2e] shadow-[0_30px_110px_rgba(15,61,46,0.18)]">
            <img src={tour.image} alt={`${tour.name} main gallery image`} className="h-[560px] w-full object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {(tour.gallery || [tour.image, tour.image, tour.image]).slice(0, 3).map((image: string, i: number) => <img key={i} src={image} alt={`${tour.name} gallery`} loading="lazy" className="h-36 rounded-3xl object-cover" />)}
          </div>
        </div>
        <aside className="h-fit rounded-[2rem] border border-[#0f3d2e]/10 bg-white p-7 shadow-[0_24px_90px_rgba(15,61,46,0.1)] lg:sticky lg:top-32">
          <p className="text-xs font-extrabold uppercase tracking-[0.32em] text-[#c09b51]">{tour.category} Package</p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-tight text-[#0f3d2e]">{tour.name}</h1>
          <p className="mt-4 leading-8 text-[#5f6f68]">{tour.longDescription}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            {["Duration", tour.duration, "Rating", `★ ${tour.rating} (${tour.reviewCount})`, "Availability", `${tour.seatsRemaining} seats`, "Difficulty", tour.difficulty].map((item, index) => <div key={`${item}-${index}`} className={index % 2 === 0 ? "font-bold text-[#0f3d2e]" : "text-[#5f6f68]"}>{item as string}</div>)}
          </div>
          <div className="mt-7 rounded-[1.5rem] bg-[#f7f4ec] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6f4d]">Package Price</p>
            <p className="font-display text-4xl font-bold text-[#0f3d2e]">{formatPKR(tour.price)}</p>
            {tour.oldPrice && <p className="text-sm text-[#8a6f4d] line-through">{formatPKR(tour.oldPrice)}</p>}
          </div>
          <div className="mt-6 grid gap-3">
            <a href={getWhatsAppUrl(tourWhatsAppMessage(tour as any))} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#0f3d2e] px-6 py-4 text-center font-bold text-white transition hover:bg-[#047857]">Book on WhatsApp</a>
            <AddToCartButton tour={tour as any} className="rounded-full border border-[#0f3d2e]/10 px-6 py-4 font-bold text-[#0f3d2e] transition hover:bg-[#eef4ea]" />
            <a href={`tel:${company.phone}`} className="rounded-full border border-[#0f3d2e]/10 px-6 py-4 text-center font-bold text-[#0f3d2e]">Call Now</a>
          </div>
        </aside>
      </section>
      <section className="bg-[#f7f4ec] py-20">
        <div className="premium-container grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-[0_20px_70px_rgba(15,61,46,0.07)]">
            <h2 className="font-display text-4xl font-bold text-[#0f3d2e]">Day Wise Itinerary</h2>
            <div className="mt-8 space-y-5">
              {(tour.itinerary || []).map((item: any) => <article key={item.day} className="border-l-2 border-[#c9a45c] pl-5"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8a6f4d]">Day {item.day}</p><h3 className="mt-1 text-xl font-bold text-[#0f3d2e]">{item.title}</h3><p className="mt-2 leading-7 text-[#5f6f68]">{item.detail}</p></article>)}
            </div>
          </div>
          <div className="grid gap-5">
            {[
              ["Included", tour.included || []],
              ["Excluded", tour.excluded || []],
              ["Packing List", tour.packingList || []],
            ].map(([title, items]) => <div key={title as string} className="rounded-[2rem] bg-white p-7 shadow-[0_20px_70px_rgba(15,61,46,0.07)]"><h2 className="font-display text-3xl font-bold text-[#0f3d2e]">{title as string}</h2><ul className="mt-4 space-y-2 text-[#5f6f68]">{(items as string[]).map((item) => <li key={item}>✓ {item}</li>)}</ul></div>)}
          </div>
        </div>
      </section>
      <section className="premium-container grid gap-6 py-20 md:grid-cols-3">
        <article className="rounded-[2rem] border border-[#0f3d2e]/10 p-7"><h2 className="font-display text-3xl font-bold text-[#0f3d2e]">Accommodation</h2><p className="mt-3 leading-7 text-[#5f6f68]">{tour.accommodation}</p></article>
        <article className="rounded-[2rem] border border-[#0f3d2e]/10 p-7"><h2 className="font-display text-3xl font-bold text-[#0f3d2e]">Meals</h2><p className="mt-3 leading-7 text-[#5f6f68]">{tour.meals}</p></article>
        <article className="rounded-[2rem] border border-[#0f3d2e]/10 p-7"><h2 className="font-display text-3xl font-bold text-[#0f3d2e]">Transportation</h2><p className="mt-3 leading-7 text-[#5f6f68]">{tour.transportation}</p></article>
      </section>
      <section className="bg-[#f7f4ec] py-20">
        <div className="premium-container">
          <SectionIntro eyebrow="Tour FAQs" title="Important details before you book" />
          <div className="mt-10"><FAQList items={tour.faqs || []} /></div>
        </div>
      </section>
      <section className="premium-container py-20">
        <SectionIntro eyebrow="Related Tours" title="You may also like" />
        <div className="mt-12 grid gap-7 lg:grid-cols-3">{related.map((item) => <TourCard key={item.id} tour={item as any} />)}</div>
      </section>
    </>
  );
}
