import crypto from "node:crypto";

const cookieName = "myt_admin_session";
const sessionSecret = process.env.ADMIN_SESSION_SECRET || "change-this-admin-session-secret";

export function adminCookieName() {
  return cookieName;
}

function sha256(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function timingSafeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

export function verifyAdminCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL || "admin@makeyourtour.pk";
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const expectedPassword = process.env.ADMIN_PASSWORD || "MakeYourTour@2026";
  if (!timingSafeEqual(email.toLowerCase(), expectedEmail.toLowerCase())) return false;
  if (passwordHash) return timingSafeEqual(sha256(password), passwordHash);
  return timingSafeEqual(password, expectedPassword);
}

export function createAdminToken(email: string) {
  const payload = `${email.toLowerCase()}.${Date.now()}`;
  const signature = crypto.createHmac("sha256", sessionSecret).update(payload).digest("hex");
  return `${payload}.${signature}`;
}

export function verifyAdminToken(token?: string | null) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length < 3) return false;
  const signature = parts.pop() || "";
  const payload = parts.join(".");
  const expected = crypto.createHmac("sha256", sessionSecret).update(payload).digest("hex");
  const timestamp = Number(parts.at(-1));
  const notExpired = Number.isFinite(timestamp) && Date.now() - timestamp < 1000 * 60 * 60 * 8;
  return notExpired && timingSafeEqual(signature, expected);
}

export function isAdminRequest(request: Request) {
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`${cookieName}=([^;]+)`));
  return verifyAdminToken(match?.[1]);
}
