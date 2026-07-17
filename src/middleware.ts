import { auth } from "@/lib/auth-middleware";
import { NextResponse } from "next/server";

export async function middleware(request: Request) {
  const session = await auth();
  const { pathname } = new URL(request.url);

  const protectedPaths = ["/dashboard", "/tasks", "/earnings", "/withdraw", "/referrals", "/daily-rewards", "/notifications", "/profile"];
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));
  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/register") || pathname.startsWith("/forgot-password");

  if (isProtected && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthPage && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (pathname.startsWith("/admin") && (!session || (session.user as any).role !== "ADMIN")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/tasks/:path*", "/earnings/:path*", "/withdraw/:path*", "/referrals/:path*", "/daily-rewards/:path*", "/notifications/:path*", "/profile/:path*", "/login", "/register", "/forgot-password", "/admin/:path*"],
};
