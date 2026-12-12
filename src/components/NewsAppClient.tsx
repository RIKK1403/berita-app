"use client";

import {
  AlertCircle,
  Bookmark,
  ChevronDown,
  Clock,
  Flame,
  Home,
  Newspaper,
  SearchX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { FeedSkeleton } from "@/components/FeedSkeleton";
import { MastheadHeader } from "@/components/MastheadHeader";
import { PortalNav } from "@/components/PortalNav";
import { ReaderModal } from "@/components/ReaderModal";
import { SavedDrawer } from "@/components/SavedDrawer";
import { UNIFIED_CATEGORIES, getPortalDefinition } from "@/lib/portals";
import {
  getSavedTheme,
  loadBookmarks,
  loadHistory,
  persistTheme,
  pushHistoryItem,
  saveHistory,
  toggleBookmarkItem,
  type ThemeMode,
} from "@/lib/storage";
import type { NewsArticle, NewsFeedResponse, PortalId } from "@/types/news";

interface NewsAppClientProps {
  initialFeed: NewsFeedResponse | null;
}

type TimeWindow = "all" | "24h" | "3h";
const PAGE_SIZE = 24;

export function NewsAppClient({ initialFeed }: NewsAppClientProps) {
  const [selectedPortal, setSelectedPortal] = useState<PortalId>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("trending");
  const [feed, setFeed] = useState<NewsFeedResponse | null>(initialFeed);
  const [loading, setLoading] = useState<boolean>(!initialFeed);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("all");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [bookmarks, setBookmarks] = useState<NewsArticle[]>([]);
  const [history, setHistory] = useState<NewsArticle[]>([]);

  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [drawerTab, setDrawerTab] = useState<"bookmarks" | "history">("bookmarks");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setTheme(getSavedTheme());
    setBookmarks(loadBookmarks());
    setHistory(loadHistory());
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchNews = useCallback(async (portal: PortalId, category: string) => {
    setLoading(true);
    setError(null);
    setVisibleCount(PAGE_SIZE);

    try {
      const response = await fetch(
        `/api/news?portal=${encodeURIComponent(portal)}&category=${encodeURIComponent(category)}`
      );
      if (!response.ok) {
        throw new Error(`Server mengembalikan status ${response.status}`);
      }
      const data = (await response.json()) as NewsFeedResponse;
      setFeed(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal memuat berita. Periksa koneksi internet Anda."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!initialFeed) {
      fetchNews("all", "trending");
    }
  }, [initialFeed, fetchNews]);

  const handleSelectPortal = (portal: PortalId) => {
    setSelectedPortal(portal);
    const portalDef = getPortalDefinition(portal);
    const nextCategory = portalDef
      ? portalDef.categories[0].id
      : UNIFIED_CATEGORIES[0].id;
    setSelectedCategory(nextCategory);
    fetchNews(portal, nextCategory);
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    fetchNews(selectedPortal, category);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleTimeWindowChange = (nextWindow: TimeWindow) => {
    setTimeWindow(nextWindow);
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetHome = () => {
    setSearchQuery("");
    setTimeWindow("all");
    setVisibleCount(PAGE_SIZE);
    setSelectedPortal("all");
    setSelectedCategory("trending");
    fetchNews("all", "trending");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    persistTheme(next);
  };

  const handleToggleBookmark = (article: NewsArticle) => {
    const existed = bookmarks.some((b) => b.link === article.link);
    const updated = toggleBookmarkItem(bookmarks, article);
    setBookmarks(updated);
    showToast(existed ? "Dihapus dari tersimpan." : "Disimpan ke pustaka.");
  };

  const handleOpenArticle = (article: NewsArticle) => {
    setActiveArticle(article);
    setHistory((prev) => pushHistoryItem(prev, article));
  };

  const handleShareArticle = async (article: NewsArticle) => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.description,
          url: article.link,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(article.link);
        showToast("Tautan disalin.");
        return;
      } catch {
        // Ignore
      }
    }
    showToast("Buka artikel untuk menyalin tautan.");
  };

  const handleClearHistory = () => {
    saveHistory([]);
    setHistory([]);
    showToast("Semua riwayat baca dihapus.");
  };

  const filteredArticles = useMemo(() => {
    const articles = feed?.articles ?? [];
    const query = searchQuery.trim().toLowerCase();
    const now = Date.now();
    const maxAgeMs =
      timeWindow === "3h"
        ? 3 * 60 * 60 * 1000
        : timeWindow === "24h"
          ? 24 * 60 * 60 * 1000
          : null;

    return articles.filter((article) => {
      if (maxAgeMs !== null) {
        const publishedAt = Date.parse(article.pubDate);
        if (!Number.isNaN(publishedAt) && now - publishedAt > maxAgeMs) {
          return false;
        }
      }

      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.portalName.toLowerCase().includes(query)
      );
    });
  }, [feed, searchQuery, timeWindow]);

  const bookmarkedLinks = useMemo(
    () => new Set(bookmarks.map((b) => b.link)),
    [bookmarks]
  );

  const heroArticle = filteredArticles[0] ?? null;
  const allGridArticles = filteredArticles.slice(1);
  const gridArticles = allGridArticles.slice(0, visibleCount);
  const remainingCount = Math.max(0, allGridArticles.length - gridArticles.length);
  const sidebarArticles = (feed?.articles ?? []).slice(0, 6);

  const activeCategoryDescription = useMemo(() => {
    const portalDef = getPortalDefinition(selectedPortal);
    if (portalDef) {
      return portalDef.description;
    }
    return (
      UNIFIED_CATEGORIES.find((cat) => cat.id === selectedCategory)?.description ??
      "Berita terkini lintas portal Indonesia."
    );
  }, [selectedPortal, selectedCategory]);

  return (
    <div className="min-h-screen pb-20 sm:pb-12">
      <MastheadHeader
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        bookmarkCount={bookmarks.length}
        historyCount={history.length}
        onOpenSaved={(tab) => {
          setDrawerTab(tab);
          setDrawerOpen(true);
        }}
        onResetHome={handleResetHome}
      />

      <PortalNav
        selectedPortal={selectedPortal}
        selectedCategory={selectedCategory}
        onSelectPortal={handleSelectPortal}
        onSelectCategory={handleSelectCategory}
        onRefresh={() => fetchNews(selectedPortal, selectedCategory)}
        isRefreshing={loading}
        totalArticles={filteredArticles.length}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Section context + time filter bar */}
        <div className="mb-6 flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">
              {selectedPortal === "all"
                ? "Edisi Gabungan"
                : getPortalDefinition(selectedPortal)?.name}
            </p>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
              {activeCategoryDescription}
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            <Clock className="mr-1 h-3.5 w-3.5 text-[var(--text-muted)]" />
            {(
              [
                { id: "all", label: "Semua" },
                { id: "24h", label: "24 Jam" },
                { id: "3h", label: "3 Jam" },
              ] as { id: TimeWindow; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleTimeWindowChange(opt.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  timeWindow === opt.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-surface)]"
                    : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {loading && !feed ? (
          <FeedSkeleton />
        ) : error ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-16 text-center">
            <AlertCircle className="mb-3 h-10 w-10 text-[var(--accent)]" />
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              Umpan berita tidak dapat dimuat
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">{error}</p>
            <button
              type="button"
              onClick={() => fetchNews(selectedPortal, selectedCategory)}
              className="mt-5 rounded-lg bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              Coba muat ulang
            </button>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-16 text-center">
            <SearchX className="mb-3 h-10 w-10 text-[var(--text-muted)]" />
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              Tidak ada berita yang cocok
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">
              Ubah kata kunci pencarian atau perluas rentang waktu untuk menampilkan lebih banyak berita.
            </p>
            {(searchQuery || timeWindow !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setTimeWindow("all");
                }}
                className="mt-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
              >
                Reset filter
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Hero Lead Story */}
            {heroArticle && (
              <ArticleCard
                article={heroArticle}
                variant="hero"
                isBookmarked={bookmarkedLinks.has(heroArticle.link)}
                onOpenArticle={handleOpenArticle}
                onToggleBookmark={handleToggleBookmark}
                onShareArticle={handleShareArticle}
              />
            )}

            {/* Main Grid + Editorial Sidebar */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <section className="lg:col-span-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 font-editorial text-xl font-bold text-[var(--text-primary)]">
                    <Newspaper className="h-5 w-5 text-[var(--accent)]" />
                    <span>Kabar Pilihan</span>
                  </h2>
                  {feed?.meta.sourcesUsed && feed.meta.sourcesUsed.length > 0 && (
                    <span className="text-xs text-[var(--text-muted)]">
                      Sumber: {feed.meta.sourcesUsed.join(", ")}
                    </span>
                  )}
                </div>

                {gridArticles.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {gridArticles.map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          variant="standard"
                          isBookmarked={bookmarkedLinks.has(article.link)}
                          onOpenArticle={handleOpenArticle}
                          onToggleBookmark={handleToggleBookmark}
                          onShareArticle={handleShareArticle}
                        />
                      ))}
                    </div>

                    {remainingCount > 0 && (
                      <div className="mt-7 flex justify-center">
                        <button
                          type="button"
                          onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60 transition-colors cursor-pointer"
                        >
                          <span>
                            Muat {Math.min(PAGE_SIZE, remainingCount)} berita lagi
                          </span>
                          <span className="text-[var(--text-muted)] tabular-nums">
                            ({remainingCount} tersisa)
                          </span>
                          <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-muted)]">
                    Hanya terdapat 1 berita yang cocok dengan filter Anda.
                  </p>
                )}
              </section>

              {/* Editorial Sidebar */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                  <div className="mb-2 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <h2 className="flex items-center gap-2 font-editorial text-lg font-bold text-[var(--text-primary)]">
                      <Flame className="h-4 w-4 text-[var(--accent)]" />
                      <span>Kilas Terkini</span>
                    </h2>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      Terbaru
                    </span>
                  </div>

                  <div>
                    {sidebarArticles.map((article) => (
                      <ArticleCard
                        key={`side-${article.id}`}
                        article={article}
                        variant="compact"
                        isBookmarked={bookmarkedLinks.has(article.link)}
                        onOpenArticle={handleOpenArticle}
                        onToggleBookmark={handleToggleBookmark}
                        onShareArticle={handleShareArticle}
                      />
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </main>

      {/* Mobile bottom quick navigation */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 py-2 backdrop-blur-md sm:hidden">
        <button
          type="button"
          onClick={handleResetHome}
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] cursor-pointer"
        >
          <Home className="h-4 w-4 text-[var(--accent)]" />
          <span>Beranda</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setDrawerTab("bookmarks");
            setDrawerOpen(true);
          }}
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <Bookmark className="h-4 w-4" />
          <span>Tersimpan ({bookmarks.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setDrawerTab("history");
            setDrawerOpen(true);
          }}
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <Clock className="h-4 w-4" />
          <span>Riwayat</span>
        </button>
      </div>

      <ReaderModal
        article={activeArticle}
        isBookmarked={activeArticle ? bookmarkedLinks.has(activeArticle.link) : false}
        onClose={() => setActiveArticle(null)}
        onToggleBookmark={handleToggleBookmark}
        onShareArticle={handleShareArticle}
      />

      <SavedDrawer
        open={drawerOpen}
        activeTab={drawerTab}
        onChangeTab={setDrawerTab}
        bookmarks={bookmarks}
        history={history}
        onClose={() => setDrawerOpen(false)}
        onOpenArticle={handleOpenArticle}
        onToggleBookmark={handleToggleBookmark}
        onClearHistory={handleClearHistory}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-surface)] shadow-lg sm:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
