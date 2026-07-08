import { db } from "@/db";
import { tours as toursTable } from "@/db/schema";
import { eq, desc, asc, gte, lte, and, like, or } from "drizzle-orm";

export type Tour = typeof toursTable.$inferSelect;

export async function getAllTours() {
  return await db.select().from(toursTable).orderBy(desc(toursTable.featured), asc(toursTable.name));
}

export async function getTourBySlug(slug: string) {
  const results = await db.select().from(toursTable).where(eq(toursTable.slug, slug));
  return results[0] || null;
}

export async function getFeaturedTours(limit = 4) {
  return await db.select().from(toursTable).where(eq(toursTable.featured, true)).limit(limit);
}

export async function getRelatedTours(currentTour: Tour, limit = 3) {
  return await db.select()
    .from(toursTable)
    .where(
      and(
        eq(toursTable.featured, true), // or just any tour
        // Simple related logic: same destination or category
        or(
          eq(toursTable.destination, currentTour.destination),
          eq(toursTable.category, currentTour.category)
        )
      )
    )
    .limit(limit + 1) // +1 in case current tour is included
    .then(rows => rows.filter(t => t.id !== currentTour.id).slice(0, limit));
}
