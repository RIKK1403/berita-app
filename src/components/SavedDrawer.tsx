"use client";

import { Bookmark, Clock, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { formatRelativeTime } from "@/lib/format";
import type { NewsArticle } from "@/types/news";

interface SavedDrawerProps {
  open: boolean;
  activeTab: "bookmarks" | "history";
  onChangeTab: (tab: "bookmarks" | "history") => void;
  bookmarks: NewsArticle[];
  history: NewsArticle[];
  onClose: () => void;
  onOpenArticle: (article: NewsArticle) => void;
  onToggleBookmark: (article: NewsArticle) => void;
  onClearHistory: () => void;
}

export function SavedDrawer({
  open,
  activeTab,
  onChangeTab,
  bookmarks,
  history,
  onClose,
  onOpenArticle,
  onToggleBookmark,
  onClearHistory,
}: SavedDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const items = activeTab === "bookmarks" ? bookmarks : history;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Berita tersimpan dan riwayat baca"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-panel-in flex h-full w-full max-w-md flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-4">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            Pustaka Bacaan
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pustaka"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="grid grid-cols-2 border-b border-[var(--border-hairline)] bg-[var(--bg-page)] p-1.5">
          <button
            type="button"
            onClick={() => onChangeTab("bookmarks")}
            className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "bookmarks"
                ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Tersimpan ({bookmarks.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTab("history")}
            className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "history"
                ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Riwayat ({history.length})</span>
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-center text-sm text-[var(--text-muted)]">
              {activeTab === "bookmarks" ? (
                <>
                  <Bookmark className="mb-3 h-8 w-8 opacity-35" />
                  <p className="font-medium text-[var(--text-secondary)]">
                    Belum ada berita tersimpan
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed">
                    Pilih ikon bookmark pada kartu berita untuk menyimpannya di perangkat ini.
                  </p>
                </>
              ) : (
                <>
                  <Clock className="mb-3 h-8 w-8 opacity-35" />
                  <p className="font-medium text-[var(--text-secondary)]">
                    Riwayat baca masih kosong
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed">
                    Artikel yang Anda buka akan tercatat otomatis di sini.
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {activeTab === "history" && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onClearHistory}
                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus semua riwayat</span>
                  </button>
                </div>
              )}

              {items.map((item) => {
                const saved = bookmarks.some((b) => b.link === item.link);
                return (
                  <div
                    key={item.link}
                    className="group flex gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3 transition-colors hover:border-[var(--border-strong)]"
                  >
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-16 w-20 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                        <span className="font-semibold text-[var(--text-secondary)]">
                          {item.portalName}
                        </span>
                        <span className="h-2.5 w-px bg-[var(--border-strong)]" />
                        <span>{formatRelativeTime(item.pubDate)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenArticle(item);
                          onClose();
                        }}
                        className="text-left font-editorial text-sm font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] line-clamp-2 cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item)}
                      aria-label={saved ? "Hapus simpanan" : "Simpan berita"}
                      className={`shrink-0 self-start rounded-md p-1.5 cursor-pointer ${
                        saved
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
