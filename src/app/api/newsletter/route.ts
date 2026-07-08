import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false }, { status: 400 });
  try {
    await db.insert(newsletterSubscribers).values({ email, source: "website" }).onConflictDoNothing();
  } catch {}
  return Response.json({ ok: true });
}
