"use client";

import { RefreshCw } from "lucide-react";
import { PORTALS, UNIFIED_CATEGORIES, getPortalDefinition } from "@/lib/portals";
import type { PortalId } from "@/types/news";

interface PortalNavProps {
  selectedPortal: PortalId;
  selectedCategory: string;
  onSelectPortal: (portal: PortalId) => void;
  onSelectCategory: (category: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  totalArticles: number;
}

export function PortalNav({
  selectedPortal,
  selectedCategory,
  onSelectPortal,
  onSelectCategory,
  onRefresh,
  isRefreshing,
  totalArticles,
}: PortalNavProps) {
  const portalDef = getPortalDefinition(selectedPortal);
  const categoryOptions = portalDef
    ? portalDef.categories.map((cat) => ({ id: cat.id, label: cat.label }))
    : UNIFIED_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.label }));

  return (
    <nav
      aria-label="Navigasi kategori dan sumber berita"
      className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Category tabs */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)]/70 py-2">
          <div className="no-scrollbar scroll-fade-x flex flex-1 items-center gap-1 overflow-x-auto pr-4">
            {categoryOptions.map((cat) => {
              const active = cat.id === selectedCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`relative shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--text-primary)] text-[var(--bg-surface)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2.5 pl-1">
            <span className="hidden text-xs font-medium text-[var(--text-muted)] tabular-nums md:inline">
              {totalArticles} berita
            </span>
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              aria-label="Muat ulang berita"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-[var(--accent)]" : ""}`}
              />
              <span className="hidden sm:inline">Muat ulang</span>
            </button>
          </div>
        </div>

        {/* Portal source selector */}
        <div className="no-scrollbar scroll-fade-x flex items-center gap-1.5 overflow-x-auto py-2 pr-4">
          <span className="mr-1 shrink-0 text-xs font-medium text-[var(--text-muted)]">
            Sumber:
          </span>
          <button
            type="button"
            onClick={() => onSelectPortal("all")}
            className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              selectedPortal === "all"
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            }`}
          >
            Semua Portal
          </button>
          {PORTALS.map((portal) => {
            const active = selectedPortal === portal.id;
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => onSelectPortal(portal.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: portal.accentColor }}
                />
                <span>{portal.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
