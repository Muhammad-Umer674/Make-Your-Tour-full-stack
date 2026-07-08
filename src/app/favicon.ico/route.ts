// Redirect /favicon.ico to the SVG so browsers pick it up
export function GET() {
  return Response.redirect(new URL("/favicon.svg", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"), 301);
}
