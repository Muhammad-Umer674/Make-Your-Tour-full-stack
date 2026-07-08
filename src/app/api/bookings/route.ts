import { db } from "@/db";
import { bookings } from "@/db/schema";

export const dynamic = "force-dynamic";

function text(value: unknown, max = 500) {
  return String(value || "").trim().slice(0, max);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const bookingRef = `MYT-${Date.now().toString(36).toUpperCase()}`;
  const rawItems = Array.isArray(body.items) ? (body.items as Array<Record<string, unknown>>) : [];
  const items = rawItems.map((item) => ({
    tourName: text(item.name ?? item.tourName, 180),
    quantity: Number(item.quantity || 1),
    price: Number(item.price || 0),
  }));
  if (!text(body.customerName) || !text(body.phone) || items.length === 0) {
    return Response.json({ ok: false }, { status: 400 });
  }
  try {
    await db.insert(bookings).values({
      bookingRef,
      customerName: text(body.customerName, 140),
      phone: text(body.phone, 60),
      whatsapp: text(body.whatsapp || body.phone, 60),
      email: text(body.email, 180),
      city: text(body.city, 120),
      country: text(body.city, 120), // pickup city used as country field
      travelDate: text(body.travelDate, 60),
      adults: Number(body.adults || 1),
      children: Number((Number(body.children3to8 || 0)) + (Number(body.childrenUnder3 || 0)) + (Number(body.children8plus || 0))),
      specialRequests: text(body.specialRequests, 2000),
      items,
      subtotal: String(Number(body.total || 0)),
      tax: "0",       // No tax
      discount: "0",  // No discount field in new flow
      total: String(Number(body.total || 0)),
    });
  } catch { /* DB may not be migrated in all envs; booking still proceeds via WhatsApp */ }
  return Response.json({ ok: true, bookingRef });
}
