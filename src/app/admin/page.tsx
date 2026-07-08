import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { tours } from "@/lib/site";
import { verifyAdminToken } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("myt_admin_session")?.value;
  if (!verifyAdminToken(token)) redirect("/admin/login?next=/admin");

  const stats = [
    { icon: "map", label: "Total Tours", value: String(tours.length) },
    { icon: "users", label: "Est. Travelers (2026)", value: "18 000+" },
    { icon: "whatsapp", label: "WhatsApp Support", value: "Active" },
    { icon: "shield", label: "Admin Session", value: "Secure" },
  ];

  return (
    <div className="min-h-screen bg-[#f7f4ec]">
      {/* Admin Header */}
      <header className="border-b border-[#0f3d2e]/10 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0f3d2e] text-white">
              <Icon name="shield" className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-[#0f3d2e]">Admin Panel</p>
              <p className="text-xs text-[#8a6f4d]">Make Your Tour Pvt Ltd</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="rounded-xl border border-[#0f3d2e]/10 px-4 py-2 text-sm font-semibold text-[#0f3d2e] hover:bg-[#eef4ea]">
              View Site
            </Link>
            <form action="/api/admin/logout" method="POST">
              <button className="rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100">
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Dashboard</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#0f3d2e]">Enterprise Overview</h1>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-sm">
              <Icon name={stat.icon as import("@/components/icons").IconName} className="h-6 w-6 text-[#047857]" />
              <p className="mt-4 font-display text-3xl font-bold text-[#0f3d2e]">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold text-[#8a6f4d]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Link href="/admin/tours" className="group rounded-2xl bg-[#0f3d2e] p-7 text-white transition hover:bg-[#1a6045]">
            <Icon name="map" className="h-7 w-7 text-[#c9a45c]" />
            <h2 className="mt-5 font-display text-2xl font-bold">Tour Management</h2>
            <p className="mt-2 text-sm leading-6 text-white/70">Add, edit, delete tours. Update pricing, SEO, itinerary, inclusions, images and availability.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c9a45c]">Manage Tours <Icon name="arrow" className="h-4 w-4" /></span>
          </Link>

          <div className="rounded-2xl bg-white p-7 shadow-sm">
            <Icon name="shield" className="h-7 w-7 text-[#047857]" />
            <h2 className="mt-5 font-display text-2xl font-bold text-[#0f3d2e]">Security</h2>
            <p className="mt-2 text-sm leading-6 text-[#5f6f68]">Session-based auth with HMAC-signed tokens. Protected API routes. Admin proxy middleware.</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" /> Session Active
            </span>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-sm">
            <Icon name="whatsapp" className="h-7 w-7 text-[#047857]" />
            <h2 className="mt-5 font-display text-2xl font-bold text-[#0f3d2e]">Booking Flow</h2>
            <p className="mt-2 text-sm leading-6 text-[#5f6f68]">WhatsApp booking flow auto-generates complete booking messages with tour, traveler, date and payment details.</p>
          </div>
        </div>

        {/* Tour list preview */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#0f3d2e]">Active Tours</h2>
            <Link href="/admin/tours" className="rounded-xl bg-[#0f3d2e] px-4 py-2 text-sm font-bold text-white hover:bg-[#1a6045]">
              Manage All
            </Link>
          </div>
          <div className="mt-5 divide-y divide-[#f0f0f0]">
            {tours.map((t) => (
              <div key={t.slug} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="font-semibold text-[#17211d]">{t.name}</p>
                  <p className="text-xs text-[#65756d]">{t.duration} · {t.destination} · /{t.slug}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">Published</span>
                  <Link href={`/tours/${t.slug}`} className="rounded-lg border border-[#0f3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0f3d2e] hover:bg-[#eef4ea]">View</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
