import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Check admin routes
    if (pathname.startsWith("/admin")) {
      const role = token?.role;
      if (role !== "ADMIN" && role !== "STAFF") {
        return NextResponse.redirect(new URL("/login?error=Forbidden", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname;

        // If requesting admin or personal account pages, token must exist
        if (
          pathname.startsWith("/admin") ||
          pathname.startsWith("/garden") ||
          pathname.startsWith("/orders") ||
          pathname.startsWith("/checkout")
        ) {
          return !!token;
        }

        return true;
      },
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: [
    "/admin/:path*",
    "/garden/:path*",
    "/orders/:path*",
    "/checkout/:path*",
  ],
};

