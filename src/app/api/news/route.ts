import { NextRequest, NextResponse } from "next/server";
import { fetchNewsFeed, isValidPortalId } from "@/lib/news-fetcher";
import type { PortalId } from "@/types/news";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawPortal = searchParams.get("portal");
  const portal: PortalId = isValidPortalId(rawPortal) ? rawPortal : "all";
  const category =
    searchParams.get("category") ?? (portal === "all" ? "trending" : "terbaru");

  try {
    const feed = await fetchNewsFeed(portal, category);
    return NextResponse.json(feed);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Gagal mengambil berita dari sumber upstream.",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 502 }
    );
  }
}
