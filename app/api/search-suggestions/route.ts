import { NextRequest, NextResponse } from "next/server";

import { getSearchSuggestions } from "@/lib/search-suggestions";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const suggestions = getSearchSuggestions(q);
  return NextResponse.json({ suggestions });
}
