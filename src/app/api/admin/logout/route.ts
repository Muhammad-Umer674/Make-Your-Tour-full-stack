import { adminCookieName } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST() {
  const headers = new Headers();
  headers.set("Set-Cookie", `${adminCookieName()}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`);
  headers.set("Location", "/admin/login");
  return new Response(null, { status: 303, headers });
}
