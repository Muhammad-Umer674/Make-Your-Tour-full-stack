import { adminCookieName, createAdminToken, verifyAdminCredentials } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "");
  const password = String(body.password || "");
  if (!verifyAdminCredentials(email, password)) return Response.json({ ok: false }, { status: 401 });
  const token = createAdminToken(email);
  return Response.json({ ok: true }, { headers: { "Set-Cookie": `${adminCookieName()}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=28800` } });
}
