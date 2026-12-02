import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Aggressive scrapers der typisk banker /_next/image og blæser CDN-requests op.
 * Googlebot / Bingbot røres ikke — kun image-optimizer-stien short-circuits.
 * Spejler vercel.json WAF deny-listen (defense in depth).
 */
const AGGRESSIVE_IMAGE_BOTS =
  /bytespider|gptbot|oai-searchbot|chatgpt-user|ccbot|claudebot|claude-web|claude-user|anthropic-ai|amazonbot|meta-externalagent|facebookbot|petalbot|semrushbot|ahrefsbot|dotbot|mj12bot|dataforseobot|perplexitybot|youbot|diffbot|omgili|timpibot|imagesiftbot|cohere-ai|ai2bot|webzio-extended/i;

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/_next/image")) {
    return NextResponse.next();
  }

  const ua = request.headers.get("user-agent") ?? "";
  if (AGGRESSIVE_IMAGE_BOTS.test(ua)) {
    return new NextResponse(null, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/_next/image"],
};
