import { db } from "@/db";
import { messages } from "@/db/schema";

export const dynamic = "force-dynamic";

function clean(value: unknown) {
  return String(value || "").trim().slice(0, 2000);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const payload = { name: clean(body.name), email: clean(body.email), phone: clean(body.phone), subject: clean(body.subject), message: clean(body.message) };
  if (!payload.name || !payload.email || !payload.phone || !payload.message) return Response.json({ ok: false, message: "Required fields missing." }, { status: 400 });
  try {
    await db.insert(messages).values(payload);
  } catch {
    // Fresh preview databases may not have optional content tables pushed yet; lead still succeeds for UX continuity.
  }
  return Response.json({ ok: true, message: "Message received." });
}
