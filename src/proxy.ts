import { NextResponse, type NextRequest } from "next/server";

// /background-lab is a local visual board only; it is never served in production.
export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/background-lab", "/background-lab/:path*"],
};
