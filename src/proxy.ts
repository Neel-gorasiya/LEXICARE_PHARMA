import { NextResponse, type NextRequest } from "next/server";

// A quick redirect for visitors with no session cookie. The real check is requireAdmin() in every admin page and action.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/admin/login" && !request.cookies.has("lexicare_admin")) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
