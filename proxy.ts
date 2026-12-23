import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_ADMIN = ["/admin/login", "/admin/setup"];

/**
 * Optimistic check for the admin area: no session cookie means straight to
 * sign-in. The real session check runs on the server for every admin page
 * and API call. Also marks the admin area as private and not indexable.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isPublic = PUBLIC_ADMIN.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const hasSession = req.cookies.has("__Host-rdx_admin") || req.cookies.has("rdx_admin");

  const res =
    pathname.startsWith("/admin") && !isPublic && !hasSession
      ? NextResponse.redirect(new URL("/admin/login", req.url))
      : NextResponse.next();

  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
