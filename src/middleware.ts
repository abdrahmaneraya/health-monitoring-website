import { getServerSession } from "@fullauth/next/helpers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authOptions } from "./app/api/auth/[...fullauth]/route";

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    const session = await getServerSession(process.env.FULLAUTH_SECRET!);

    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    // return NextResponse.rewrite(new URL("/f", request.url));
  }
  if (
    request.nextUrl.pathname.startsWith("/login") ||
    request.nextUrl.pathname.startsWith("/signup")
  ) {
    const session = await getServerSession(process.env.FULLAUTH_SECRET!);

    if (session?.user) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    // return NextResponse.rewrite(new URL("/f", request.url));
  }

  //   return NextResponse.redirect(new URL("/home", request.url));

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
