import type { NewsArticle } from "@/types/news";

const INDONESIAN_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const INDONESIAN_DAYS = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export function formatMastheadDate(date: Date = new Date()): string {
  const dayName = INDONESIAN_DAYS[date.getDay()];
  const day = date.getDate();
  const month = INDONESIAN_MONTHS[date.getMonth()];
  const year = date.getFullYear();
  return `${dayName}, ${day} ${month} ${year}`;
}

export function formatRelativeTime(isoDate: string, now: Date = new Date()): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "Baru saja";
  }

  const diffMs = now.getTime() - parsed.getTime();
  if (diffMs < 0) return "Baru saja";

  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "Baru saja";
  if (minutes < 60) return `${minutes} menit lalu`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} hari lalu`;

  return formatFullIndonesianDate(isoDate);
}

export function formatFullIndonesianDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }

  const day = parsed.getDate();
  const month = INDONESIAN_MONTHS[parsed.getMonth()];
  const year = parsed.getFullYear();
  const hours = String(parsed.getHours()).padStart(2, "0");
  const mins = String(parsed.getMinutes()).padStart(2, "0");
  return `${day} ${month} ${year} • ${hours}:${mins} WIB`;
}

export function estimateReadingTime(title: string, description: string): number {
  const words = `${title} ${description}`.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.min(6, Math.ceil(words / 35) + 1));
}

export function cleanText(input: string | null | undefined): string {
  if (!input) return "";
  return input
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function deduplicateAndSortArticles(articles: NewsArticle[]): NewsArticle[] {
  const seenLinks = new Set<string>();
  const seenTitles = new Set<string>();
  const unique: NewsArticle[] = [];

  for (const article of articles) {
    const normLink = article.link.trim().toLowerCase();
    const normTitle = article.title.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!normLink || seenLinks.has(normLink) || (normTitle && seenTitles.has(normTitle))) {
      continue;
    }
    seenLinks.add(normLink);
    if (normTitle) seenTitles.add(normTitle);
    unique.push(article);
  }

  return unique.sort((a, b) => {
    const timeA = Date.parse(a.pubDate) || 0;
    const timeB = Date.parse(b.pubDate) || 0;
    return timeB - timeA;
  });
}
