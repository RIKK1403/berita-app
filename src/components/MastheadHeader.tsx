"use client";

import { Bookmark, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { formatMastheadDate } from "@/lib/format";
import type { ThemeMode } from "@/lib/storage";

interface MastheadHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  bookmarkCount: number;
  historyCount: number;
  onOpenSaved: (tab: "bookmarks" | "history") => void;
  onResetHome: () => void;
}

export function MastheadHeader({
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
  bookmarkCount,
  historyCount,
  onOpenSaved,
  onResetHome,
}: MastheadHeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const todayLabel = formatMastheadDate();

  return (
    <header className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {/* Editorial dateline strip */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/55">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs text-[var(--text-muted)] sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span className="font-medium text-[var(--text-secondary)]">{todayLabel}</span>
            <span className="hidden h-3 w-px bg-[var(--border-strong)] sm:inline-block" />
            <span className="hidden text-[var(--text-muted)] sm:inline">
              Liputan lintas redaksi Indonesia
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenSaved("history")}
              className="hidden sm:inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <span>Riwayat baca ({historyCount})</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-3 w-3 text-amber-400" />
                  <span>Mode Terang</span>
                </>
              ) : (
                <>
                  <Moon className="h-3 w-3" />
                  <span>Mode Gelap</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main masthead bar */}
      <div className="mx-auto flex max-w-7xl flex-col gap-3.5 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onResetHome}
            className="group flex flex-col text-left cursor-pointer"
          >
            <span className="font-editorial text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[2.125rem] sm:leading-none">
              Berita<span className="text-[var(--accent)]">App</span>
            </span>
            <span className="mt-1 hidden text-[11px] font-medium text-[var(--text-muted)] sm:block">
              Kabar utama, ekonomi, olahraga & gaya hidup
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenSaved("bookmarks")}
            className="inline-flex sm:hidden items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <Bookmark className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{bookmarkCount}</span>
          </button>
        </div>

        {/* Search + Bookmarks */}
        <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-xl">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari judul, topik, atau redaksi..."
              aria-label="Cari berita"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] py-2 pl-9 pr-12 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:outline-none transition-colors"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Bersihkan pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)] sm:inline-block">
                /
              </kbd>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenSaved("bookmarks")}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60 transition-colors cursor-pointer"
          >
            <Bookmark className="h-4 w-4 text-[var(--accent)]" />
            <span>Tersimpan</span>
            {bookmarkCount > 0 && (
              <span className="rounded-full bg-[var(--accent)] px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white tabular-nums">
                {bookmarkCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
