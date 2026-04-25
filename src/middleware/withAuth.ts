import { getToken } from "next-auth/jwt";
import {
  NextFetchEvent,
  NextMiddleware,
  NextRequest,
  NextResponse,
} from "next/server";

// 🔥 role mapping
const roleAccess: Record<string, string> = {
  "/admin": "admin",
  "/editor": "editor",
};

export default function withAuth(
  middleware: NextMiddleware,
  requireAuth: string[] = [],
) {
  return async (req: NextRequest, next: NextFetchEvent) => {
    const pathname = req.nextUrl.pathname;

    const isProtected = requireAuth.some((route) =>
      pathname.startsWith(route)
    );

    if (isProtected) {
      const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET,
      });

      // ❌ belum login
      if (!token) {
        const url = new URL("/auth/login", req.url);
        url.searchParams.set("callbackUrl", req.url);
        return NextResponse.redirect(url);
      }

      // 🔥 cek role dinamis
      for (const route in roleAccess) {
        if (pathname.startsWith(route)) {
          const requiredRole = roleAccess[route];

          if (token.role !== requiredRole) {
            return NextResponse.redirect(new URL("/", req.url));
          }
        }
      }
    }

    return middleware(req, next);
  };
}