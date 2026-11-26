import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Block development inspection routes in production deployments.
 */
export function middleware(request: NextRequest) {
  if (
    process.env.NODE_ENV === "production" &&
    request.nextUrl.pathname.startsWith("/dev")
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dev/:path*"],
};
