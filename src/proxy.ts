import { NextRequest, NextResponse } from "next/server";

const cookieName = "myt_admin_session";

async function hmac(payload: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(signature)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function verify(token?: string) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length < 3) return false;
  const signature = parts.pop() || "";
  const payload = parts.join(".");
  const timestamp = Number(parts.at(-1));
  if (!Number.isFinite(timestamp) || Date.now() - timestamp > 1000 * 60 * 60 * 8) return false;
  const expected = await hmac(payload, process.env.ADMIN_SESSION_SECRET || "change-this-admin-session-secret");
  return signature === expected;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin/login")) return NextResponse.next();
  const isValid = await verify(request.cookies.get(cookieName)?.value);
  if (isValid) return NextResponse.next();
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*"],
};
