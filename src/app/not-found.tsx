import Link from "next/link";
import { company, getWhatsAppUrl } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-4 py-20 text-center">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.34em] text-[#c9a45c]">404</p>
        <h1 className="mt-4 font-display text-5xl font-bold text-[#0f3d2e]">
          This route wandered off the map.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[#5f6f68]">
          The page you requested is unavailable. Explore our Pakistan tours or reach us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0f3d2e] px-7 py-4 font-bold text-white transition hover:bg-[#1a5e3b]"
          >
            Explore Tours
          </Link>
          <a
            href={getWhatsAppUrl(`Hello ${company.name}, I need help finding a tour.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#0f3d2e]/15 px-7 py-4 font-bold text-[#0f3d2e] transition hover:bg-[#eef5f0]"
          >
            WhatsApp Help
          </a>
        </div>
      </div>
    </section>
  );
}
