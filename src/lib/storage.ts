import type { NewsArticle } from "@/types/news";

const BOOKMARKS_KEY = "berita-app-bookmarks";
const HISTORY_KEY = "berita-app-history";
const THEME_KEY = "berita-app-theme";
const MAX_HISTORY_ITEMS = 40;

export type ThemeMode = "light" | "dark";

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadBookmarks(): NewsArticle[] {
  return safeReadJson<NewsArticle[]>(BOOKMARKS_KEY, []);
}

export function saveBookmarks(items: NewsArticle[]): void {
  safeWriteJson(BOOKMARKS_KEY, items);
}

export function loadHistory(): NewsArticle[] {
  return safeReadJson<NewsArticle[]>(HISTORY_KEY, []);
}

export function saveHistory(items: NewsArticle[]): void {
  safeWriteJson(HISTORY_KEY, items.slice(0, MAX_HISTORY_ITEMS));
}

export function toggleBookmarkItem(
  current: NewsArticle[],
  article: NewsArticle
): NewsArticle[] {
  const exists = current.some((item) => item.link === article.link);
  const next = exists
    ? current.filter((item) => item.link !== article.link)
    : [article, ...current];
  saveBookmarks(next);
  return next;
}

export function pushHistoryItem(
  current: NewsArticle[],
  article: NewsArticle
): NewsArticle[] {
  const filtered = current.filter((item) => item.link !== article.link);
  const next = [article, ...filtered].slice(0, MAX_HISTORY_ITEMS);
  saveHistory(next);
  return next;
}

export function getSavedTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function persistTheme(mode: ThemeMode): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_KEY, mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
  } catch {
    // Ignore
  }
}
