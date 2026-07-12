import { NextRequest, NextResponse } from "next/server";
import { verifyToken, COOKIE_NAME } from "@/lib/auth-edge";

// All secondary domains that must permanently redirect to the primary domain.
const REDIRECT_HOSTS = new Set([
  "napiergrass.co.in",
  "www.napiergrass.co.in",
  "bio-cng.in",
  "www.bio-cng.in",
  "waste2energy.co.in",
  "www.waste2energy.co.in",
  "organicwaste.in",
  "www.organicwaste.in",
  "compressedbiogas.in",
  "www.compressedbiogas.in",
  "waste2energy.in",
  "www.waste2energy.in",
]);

const PRIMARY = "https://cbgconsultant.com";

export async function middleware(req: NextRequest) {
  const host = req.headers.get("host")?.toLowerCase() ?? "";
  const { pathname } = req.nextUrl;

  // Protect the admin dashboard (but not the login page or auth API).
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const token = req.cookies.get(COOKIE_NAME)?.value;
    if (!(await verifyToken(token))) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  if (REDIRECT_HOSTS.has(host)) {
    // Preserve the incoming path + query so deep links still land somewhere sensible.
    const url = new URL(req.nextUrl.pathname + req.nextUrl.search, PRIMARY);
    return NextResponse.redirect(url, 301);
  }

  // Optional: force apex (redirect www.cbgconsultant.com -> cbgconsultant.com).
  if (host === "www.cbgconsultant.com") {
    const url = new URL(req.nextUrl.pathname + req.nextUrl.search, PRIMARY);
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  // Run on everything except Next internals and static assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|robots.txt|sitemap.xml).*)"],
};