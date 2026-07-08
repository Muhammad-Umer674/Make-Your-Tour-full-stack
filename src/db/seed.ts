import { db } from "@/db";
import { tours as toursTable } from "@/db/schema";
import { tours as staticTours } from "@/lib/site";

async function seed() {
  console.log("🌱 Seeding database...");
  
  try {
    // Clear existing data
    await db.delete(toursTable);
    console.log("Cleared existing tours.");

    // Insert static tours
    for (const tour of staticTours) {
      await db.insert(toursTable).values({
        slug: tour.slug,
        name: tour.name,
        category: tour.category,
        destination: tour.destination,
        price: tour.price,
        oldPrice: tour.oldPrice,
        duration: tour.duration,
        days: tour.days,
        location: tour.location,
        rating: tour.rating,
        reviewCount: tour.reviewCount,
        seatsRemaining: tour.seatsRemaining,
        difficulty: tour.difficulty,
        familyFriendly: tour.familyFriendly,
        featured: tour.featured,
        luxuryLevel: tour.luxuryLevel,
        image: tour.image,
        gallery: tour.gallery,
        shortDescription: tour.shortDescription,
        longDescription: tour.longDescription,
        highlights: tour.highlights,
        itinerary: tour.itinerary,
        included: tour.included,
        excluded: tour.excluded,
        accommodation: tour.accommodation,
        meals: tour.meals,
        transportation: tour.transportation,
        packingList: tour.packingList,
        departureDates: tour.departureDates,
        bestSeason: tour.bestSeason,
        tags: tour.tags,
        faqs: tour.faqs,
        seoTitle: tour.seoTitle,
        seoDescription: tour.seoDescription,
        keywords: tour.keywords,
      });
    }
    console.log(`✅ Seeded ${staticTours.length} tours.`);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
  }
}

seed();
