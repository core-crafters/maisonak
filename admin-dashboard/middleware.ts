import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  role?: string;
  exp?: number;
}

const PUBLIC_ROUTES = [
  "/privacy",
  "/terms",
  "/sign-in",
  "/otp",
  "/new-password",
  "/forgot-password",
];

const PROTECTED_ROUTES = [
  "/overview",
  "/guard-approvals",
  "/client-approvals",
  "/guards",
  "/clients",
  "/sos",
  "/jobs",
  "/earning",
  "/chat",
  "/category",
  "/commission",
  "/reports",
  "/cancelled-bookings",
  "/feedback",
  "/settings",
];

const ACCESS_TOKEN_COOKIE = "veiligr_dashboard_accessToken";

function isRouteMatch(pathname: string, routes: string[]) {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (isRouteMatch(pathname, PUBLIC_ROUTES)) {
    return NextResponse.next();
  }

  // Allow routes that don't require protection
  if (!isRouteMatch(pathname, PROTECTED_ROUTES)) {
    return NextResponse.next();
  }

  // Get access token from cookie
  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

  // No access token
  if (!accessToken) {
    return redirectToSignIn(request);
  }

  try {
    // Decode JWT
    const decoded = jwtDecode<JwtPayload>(accessToken);

    // Check token expiration
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      return redirectToSignIn(request);
    }

    // Only admin can access dashboard routes
    if (decoded.role !== "admin") {
      return redirectToSignIn(request);
    }

    return NextResponse.next();
  } catch {
    // Invalid JWT
    return redirectToSignIn(request);
  }
}

function redirectToSignIn(request: NextRequest) {
  const signInUrl = new URL("/sign-in", request.url);

  // Optional: remember the requested page
  signInUrl.searchParams.set("redirect", request.nextUrl.pathname);

  return NextResponse.redirect(signInUrl);
}

export const config = {
  matcher: [
    "/overview/:path*",
    "/guard-approvals/:path*",
    "/client-approvals/:path*",
    "/guards/:path*",
    "/clients/:path*",
    "/sos/:path*",
    "/jobs/:path*",
    "/earning/:path*",
    "/chat/:path*",
    "/category/:path*",
    "/commission/:path*",
    "/reports/:path*",
    "/cancelled-bookings/:path*",
    "/feedback/:path*",
    "/settings/:path*",
  ],
};
