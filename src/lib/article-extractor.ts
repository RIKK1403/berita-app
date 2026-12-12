import { cleanText } from "./format.ts";
import type { ArticleReaderResponse } from "../types/news.ts";

const BLOCKED_HOSTNAMES = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1"]);

function isPrivateIpOrLocal(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (BLOCKED_HOSTNAMES.has(lower) || lower.endsWith(".local") || lower.endsWith(".internal")) {
    return true;
  }

  // IPv4 private / loopback / link-local ranges
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  }

  // Basic IPv6 private/local check
  if (lower.startsWith("[") && (lower.includes("::1") || lower.startsWith("[fe80:") || lower.startsWith("[fc") || lower.startsWith("[fd"))) {
    return true;
  }

  return false;
}

export function isSafePublicHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    if (!parsed.hostname || isPrivateIpOrLocal(parsed.hostname)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function getMetaContent(html: string, keys: string[]): string | null {
  for (const key of keys) {
    const patternA = new RegExp(
      `<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["'][^>]*>`,
      "i"
    );
    const patternB = new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["'][^>]*>`,
      "i"
    );
    const match = patternA.exec(html) ?? patternB.exec(html);
    if (match?.[1]) {
      const cleaned = cleanText(match[1]);
      if (cleaned) return cleaned;
    }
  }
  return null;
}

function pickPrimaryContentScope(html: string): string {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<aside[\s\S]*?<\/aside>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ");

  const articleMatch = /<article\b[\s\S]*?>([\s\S]*?)<\/article>/i.exec(withoutScripts);
  if (articleMatch?.[1] && articleMatch[1].length > 400) {
    return articleMatch[1];
  }

  const mainMatch = /<main\b[\s\S]*?>([\s\S]*?)<\/main>/i.exec(withoutScripts);
  if (mainMatch?.[1] && mainMatch[1].length > 400) {
    return mainMatch[1];
  }

  return withoutScripts;
}

const BOILERPLATE_PATTERNS = [
  /baca juga:/i,
  /simak juga/i,
  /advertisement/i,
  /scroll to continue/i,
  /copyright/i,
  /all rights reserved/i,
  /ikuti berita/i,
  /halaman selanjutnya/i,
];

export function extractArticleFromHtml(
  html: string
): Omit<ArticleReaderResponse, "url"> {
  const title = getMetaContent(html, ["og:title", "twitter:title"]);
  const author = getMetaContent(html, ["author", "article:author"]);
  const siteName = getMetaContent(html, ["og:site_name"]);
  const leadImage = getMetaContent(html, ["og:image", "twitter:image"]);

  const scope = pickPrimaryContentScope(html);
  const paragraphMatches = [...scope.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];

  const paragraphs: string[] = [];
  const seen = new Set<string>();

  for (const match of paragraphMatches) {
    const text = cleanText(match[1]);
    if (text.length < 45) continue;
    if (BOILERPLATE_PATTERNS.some((pattern) => pattern.test(text))) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    paragraphs.push(text);
    if (paragraphs.length >= 25) break;
  }

  return {
    title,
    author,
    siteName,
    leadImage,
    paragraphs,
    extracted: paragraphs.length > 0,
    reason: paragraphs.length > 0 ? undefined : "Konten lengkap tidak dapat diekstrak otomatis.",
  };
}
