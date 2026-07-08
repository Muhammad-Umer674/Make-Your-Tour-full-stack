import { db } from "@/db";
import { tours as toursTable } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select().from(toursTable).orderBy(toursTable.id);
    return Response.json({ tours: rows });
  } catch (error) {
    console.error("Failed to fetch tours:", error);
    return Response.json({ tours: [] });
  }
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) return Response.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  
  try {
    const body = await request.json();
    const { id, ...data } = body;
    
    // Ensure numeric fields are numbers
    const price = Number(data.price);
    const days = Number(data.days);
    const seatsRemaining = Number(data.seatsRemaining || 20);
    const rating = Number(data.rating || 4.9);
    const reviewCount = Number(data.reviewCount || 0);

    if (id) {
      // Update existing
      await db.update(toursTable)
        .set({
          ...data,
          price,
          days,
          seatsRemaining,
          rating,
          reviewCount,
          updatedAt: new Date(),
        })
        .where(eq(toursTable.id, id));
      return Response.json({ ok: true, message: "Tour updated successfully." });
    } else {
      // Create new
      await db.insert(toursTable).values({
        ...data,
        price,
        days,
        seatsRemaining,
        rating,
        reviewCount,
      });
      return Response.json({ ok: true, message: "Tour created successfully." });
    }
  } catch (error) {
    console.error("Failed to save tour:", error);
    return Response.json({ ok: false, message: "Failed to save tour." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!isAdminRequest(request)) return Response.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return Response.json({ ok: false, message: "ID required" }, { status: 400 });
    
    await db.delete(toursTable).where(eq(toursTable.id, Number(id)));
    return Response.json({ ok: true, message: "Tour deleted successfully." });
  } catch (error) {
    console.error("Failed to delete tour:", error);
    return Response.json({ ok: false, message: "Failed to delete tour." }, { status: 500 });
  }
}
