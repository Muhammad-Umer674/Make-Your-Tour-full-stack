import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, SectionIntro, TourCard } from "@/components/site-components";
import { getAllTours } from "@/lib/queries";

export const metadata: Metadata = {
  title: "All Pakistan Tour Packages 2026",
  description:
    "Browse all scheduled Pakistan group tour packages – Hunza, Skardu, Naran, Babusar, Fairy Meadows, Kumrat, Neelam Valley, Swat, Shogran and one-day trips. Filter by destination, duration, budget and type.",
  alternates: { canonical: "/tours" },
  openGraph: {
    title: "All Pakistan Tour Packages 2026 | Make Your Tour",
    description: "Scheduled group tours with transport, meals, hotel and guide included.",
    url: "/tours",
  },
};

type SP = Record<string, string | string[] | undefined>;
const v = (p: SP, k: string) => (Array.isArray(p[k]) ? (p[k] as string[])[0] ?? "" : (p[k] as string) ?? "");

export default async function ToursPage({ searchParams }: { searchParams?: Promise<SP> }) {
  const params = searchParams ? await searchParams : {};
  const search = v(params, "search").toLowerCase();
  const category = v(params, "category").toLowerCase();
  const destination = v(params, "destination").toLowerCase();
  const budget = v(params, "budget");
  const duration = v(params, "duration");
  const sort = v(params, "sort") || "featured";
  const view = v(params, "view") === "list" ? "list" : "grid";

  // Fetch all tours from DB
  const allTours = await getAllTours();

  let filtered = allTours.filter((t) => {
    const hay = `${t.name} ${t.destination} ${t.category} ${(t.tags || []).join(" ")} ${t.shortDescription}`.toLowerCase();
    const nc = category.replace(/-/g, " ");
    return (
      (!search || hay.includes(search)) &&
      (!category || t.category.toLowerCase() === nc || (t.tags || []).some((tag: string) => tag.toLowerCase().includes(nc))) &&
      (!destination || t.destination.toLowerCase().includes(destination)) &&
      (!duration || (duration === "short" ? (t.days || 0) <= 3 : duration === "medium" ? (t.days || 0) >= 4 && (t.days || 0) <= 6 : (t.days || 0) >= 7)) &&
      (!budget || (budget === "under20" ? (t.price || 0) < 20000 : budget === "20to30" ? (t.price || 0) >= 20000 && (t.price || 0) <= 30000 : (t.price || 0) > 30000))
    );
  });

  filtered = filtered.sort((a, b) =>
    sort === "price-low" ? (a.price || 0) - (b.price || 0) :
    sort === "price-high" ? (b.price || 0) - (a.price || 0) :
    sort === "rating" ? (b.rating || 0) - (a.rating || 0) :
    Number(b.featured) - Number(a.featured)
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Tours" }]} />
      <section className="bg-[#f7f4ec] py-14">
        <div className="premium-container">
          <SectionIntro
            eyebrow="Tour Collection"
            title="Find your perfect Pakistan tour"
            description="Carefully planned group tours with scheduled departures, transparent pricing and all-inclusive services."
          />

          {/* Filters */}
          <form className="mt-8 grid gap-3 rounded-2xl border border-[#0f3d2e]/10 bg-white p-4 shadow-sm md:grid-cols-3 lg:grid-cols-6">
            <input name="search" defaultValue={search} placeholder="Search tours" className="rounded-xl border border-[#0f3d2e]/10 px-4 py-2.5 text-sm outline-none focus:border-[#047857]" />
            <select name="destination" defaultValue={destination} className="rounded-xl border border-[#0f3d2e]/10 px-4 py-2.5 text-sm outline-none focus:border-[#047857]">
              <option value="">All Destinations</option>
              {[...new Set(allTours.map(t => t.destination))].map((d) => <option key={d} value={d.toLowerCase()}>{d}</option>)}
            </select>
            <select name="duration" defaultValue={duration} className="rounded-xl border border-[#0f3d2e]/10 px-4 py-2.5 text-sm outline-none focus:border-[#047857]">
              <option value="">Duration</option>
              <option value="short">1-3 Days</option>
              <option value="medium">4-6 Days</option>
              <option value="long">7+ Days</option>
            </select>
            <select name="budget" defaultValue={budget} className="rounded-xl border border-[#0f3d2e]/10 px-4 py-2.5 text-sm outline-none focus:border-[#047857]">
              <option value="">Budget</option>
              <option value="under20">Under PKR 20k</option>
              <option value="20to30">PKR 20k–30k</option>
              <option value="above30">Above PKR 30k</option>
            </select>
            <select name="sort" defaultValue={sort} className="rounded-xl border border-[#0f3d2e]/10 px-4 py-2.5 text-sm outline-none focus:border-[#047857]">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low</option>
              <option value="price-high">Price: High</option>
              <option value="rating">Rating</option>
            </select>
            <button className="rounded-xl bg-[#0f3d2e] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1a6045]">Apply</button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#5f6f68]">Showing <strong>{filtered.length}</strong> tours</p>
            <div className="flex gap-2">
              <Link href="?view=grid" className="rounded-lg border border-[#0f3d2e]/10 px-3 py-1.5 text-sm font-semibold text-[#0f3d2e] hover:bg-[#eef4ea]">Grid</Link>
              <Link href="?view=list" className="rounded-lg border border-[#0f3d2e]/10 px-3 py-1.5 text-sm font-semibold text-[#0f3d2e] hover:bg-[#eef4ea]">List</Link>
            </div>
          </div>

          <div className={`mt-8 grid gap-6 ${view === "list" ? "grid-cols-1" : "md:grid-cols-2 lg:grid-cols-3"}`}>
            {filtered.map((t) => <TourCard key={t.id} tour={t as any} />)}
          </div>
        </div>
      </section>
    </>
  );
}
