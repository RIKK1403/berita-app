import { NextRequest, NextResponse } from "next/server";
import { extractArticleFromHtml, isSafePublicHttpUrl } from "@/lib/article-extractor";
import type { ArticleReaderResponse } from "@/types/news";

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url")?.trim() ?? "";

  if (!url || !isSafePublicHttpUrl(url)) {
    return NextResponse.json(
      { error: "URL artikel tidak valid." },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; BeritaAppReader/2.0; +https://github.com/RIKK1403/berita-app)",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(7000),
    });

    if (!response.ok) {
      const fallback: ArticleReaderResponse = {
        url,
        title: null,
        author: null,
        siteName: null,
        leadImage: null,
        paragraphs: [],
        extracted: false,
        reason: `Sumber mengembalikan status ${response.status}.`,
      };
      return NextResponse.json(fallback);
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      const fallback: ArticleReaderResponse = {
        url,
        title: null,
        author: null,
        siteName: null,
        leadImage: null,
        paragraphs: [],
        extracted: false,
        reason: "Format halaman bukan HTML.",
      };
      return NextResponse.json(fallback);
    }

    const html = await response.text();
    const extracted = extractArticleFromHtml(html);

    const payload: ArticleReaderResponse = {
      url,
      ...extracted,
    };

    return NextResponse.json(payload);
  } catch {
    const fallback: ArticleReaderResponse = {
      url,
      title: null,
      author: null,
      siteName: null,
      leadImage: null,
      paragraphs: [],
      extracted: false,
      reason: "Koneksi ke situs sumber melebihi batas waktu.",
    };
    return NextResponse.json(fallback);
  }
}
