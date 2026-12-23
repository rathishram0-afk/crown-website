import { NextResponse, type NextRequest } from "next/server";

/**
 * Protects /admin until real Supabase auth is wired in.
 * - ADMIN_USERNAME and ADMIN_PASSWORD set: HTTP Basic Auth with those credentials.
 * - Not set: /admin is a 404 in production (never accidentally open), and open in `next dev`.
 */
export const config = { matcher: ["/admin", "/admin/:path*"] };

function safeEqual(a: string, b: string): boolean {
  // Constant-time comparison so response timing doesn't reveal how much of a guess matched.
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function middleware(req: NextRequest) {
  const user = process.env.ADMIN_USERNAME;
  const pass = process.env.ADMIN_PASSWORD;

  if (!user || !pass) {
    if (process.env.NODE_ENV === "production") {
      return new NextResponse("Not found", { status: 404 });
    }
    return NextResponse.next();
  }

  const header = req.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const sep = decoded.indexOf(":");
      if (
        sep !== -1 &&
        safeEqual(decoded.slice(0, sep), user) &&
        safeEqual(decoded.slice(sep + 1), pass)
      ) {
        return NextResponse.next();
      }
    } catch {
      // Malformed header: fall through to the challenge.
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="CROWNEDIA Admin", charset="UTF-8"',
      "Cache-Control": "no-store",
    },
  });
}
