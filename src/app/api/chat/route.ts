import { company, formatPKR, faqs } from "@/lib/site";
import { getAllTours } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Message = { role?: string; content?: string };

async function answerQuestion(question: string) {
  const tours = await getAllTours();
  const q = question.toLowerCase();
  
  if (q.includes("contact") || q.includes("agent") || q.includes("phone") || q.includes("whatsapp")) {
    return `You can contact ${company.name} on WhatsApp at ${company.whatsappDisplay}, call ${company.phone}, or email ${company.email}. Office hours: ${company.hours}.`;
  }
  if (q.includes("all tours") || q.includes("show tours")) {
    return tours.map((tour) => `${tour.name}: ${tour.duration}, ${tour.destination}, from ${formatPKR(tour.price)}, ${tour.difficulty}.`).join("\n");
  }
  const matchedTours = tours.filter((tour) => q.includes(tour.name.toLowerCase()) || q.includes(tour.destination.toLowerCase()) || (tour.tags || []).some((tag: string) => q.includes(tag.toLowerCase())) || q.includes(tour.category.toLowerCase()));
  if (q.includes("compare") && matchedTours.length >= 2) {
    return matchedTours.slice(0, 3).map((tour) => `${tour.name}: ${tour.duration}, ${formatPKR(tour.price)}, best for ${(tour.tags || []).join(", ")}, includes ${(tour.included || []).slice(0, 3).join(", ")}.`).join("\n\n");
  }
  if (q.includes("budget")) {
    const budgetTours = tours.filter((tour) => tour.price <= 120000);
    return budgetTours.length ? `Budget-friendly options from our data:\n${budgetTours.map((tour) => `• ${tour.name} — ${tour.duration}, ${formatPKR(tour.price)}`).join("\n")}` : "I do not have a lower-budget tour in the current website data. Please contact our consultant for a custom quote.";
  }
  if (matchedTours.length) {
    return matchedTours.slice(0, 3).map((tour) => `${tour.name}\nPrice: ${formatPKR(tour.price)}\nDuration: ${tour.duration}\nDestination: ${tour.destination}\nDeparture dates: ${(tour.departureDates || []).join(", ")}\nIncluded: ${(tour.included || []).join(", ")}\nExcluded: ${(tour.excluded || []).join(", ")}\nHotels: ${tour.accommodation}\nMeals: ${tour.meals}\nTransport: ${tour.transportation}\nBest season: ${tour.bestSeason}\nFamily friendly: ${tour.familyFriendly ? "Yes" : "Not recommended for young children"}.`).join("\n\n");
  }
  const matchedFaq = faqs.find((faq) => q.includes(faq.question.toLowerCase().split(" ").slice(0, 4).join(" ")) || faq.question.toLowerCase().includes(q));
  if (matchedFaq) return matchedFaq.answer;
  if (q.includes("destination")) return "We offer tours to Hunza, Skardu, Naran, Kashmir, Kumrat, Fairy Meadows, Swat and more. Check our Tours page for details.";
  if (q.includes("weather") || q.includes("season")) return "General guidance: Hunza is excellent April to October, Skardu May to October, Fairy Meadows June to September. Mountain weather can change quickly.";
  if (q.includes("cancel") || q.includes("refund")) return "Cancellation policy: 50% deduction 7 days before departure, 75% deduction 3 days before, 100% less than 3 days.";
  return `I do not have that specific information. Please contact ${company.name} on WhatsApp at ${company.whatsappDisplay} for confirmation.`;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { messages?: Message[] };
  const latest = body.messages?.filter((message) => message.role === "user").at(-1)?.content || "";
  return Response.json({ answer: await answerQuestion(latest) });
}
