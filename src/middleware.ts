import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || "bclub_super_secure_jwt_secret_token_key_2026";
const SECRET_KEY = new TextEncoder().encode(JWT_SECRET);
const COOKIE_NAME = "bclub_session";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isDashboardRoute = pathname.startsWith("/dashboard");
  const isAdminApiRoute = pathname.startsWith("/api/admin");
  const isMyOrdersRoute = pathname.startsWith("/my-orders");
  const isOrdersApiRoute = pathname.startsWith("/api/orders");

  if (!isDashboardRoute && !isAdminApiRoute && !isMyOrdersRoute && !isOrdersApiRoute) {
    return NextResponse.next();
  }

  const token = req.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    if (isAdminApiRoute || isOrdersApiRoute) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak: Anda harus login terlebih dahulu" },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    const role = (payload as { role?: string }).role;

    // Rute admin: hanya role admin
    if ((isDashboardRoute || isAdminApiRoute) && role !== "admin") {
      if (isAdminApiRoute) {
        return NextResponse.json(
          { success: false, error: "Akses ditolak: Hanya role admin yang diizinkan" },
          { status: 403 }
        );
      }
      const homeUrl = new URL("/", req.url);
      homeUrl.searchParams.set("error", "unauthorized_role");
      return NextResponse.redirect(homeUrl);
    }

    return NextResponse.next();
  } catch {
    // Token invalid atau expired
    if (isAdminApiRoute || isOrdersApiRoute) {
      return NextResponse.json(
        { success: false, error: "Sesi Anda telah berakhir, silakan login kembali" },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*", "/my-orders/:path*", "/api/orders/:path*"],
};
