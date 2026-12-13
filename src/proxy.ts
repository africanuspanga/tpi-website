import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Renamed from `middleware` to `proxy` per Next.js 16 convention.
// Keeps the Supabase auth session cookie fresh on admin requests.
// Admin authorization itself is enforced server-side in the (admin) layout
// and re-checked inside every server action — never trusted here.
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  // Only the admin area uses a Supabase session. Running this on public pages
  // cost a Supabase auth round-trip on every page view and made nothing faster.
  matcher: ["/admin/:path*"],
};
