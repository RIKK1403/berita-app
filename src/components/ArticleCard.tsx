"use client";

import { Bookmark, Clock, ExternalLink, Newspaper, Share2 } from "lucide-react";
import { useState } from "react";
import { formatRelativeTime } from "@/lib/format";
import { PORTAL_MAP } from "@/lib/portals";
import type { NewsArticle } from "@/types/news";

interface ArticleCardProps {
  article: NewsArticle;
  variant?: "hero" | "standard" | "compact";
  isBookmarked: boolean;
  onOpenArticle: (article: NewsArticle) => void;
  onToggleBookmark: (article: NewsArticle) => void;
  onShareArticle: (article: NewsArticle) => void;
}

function ArticleThumbnail({
  src,
  alt,
  portalName,
  className,
}: {
  src: string | null;
  alt: string;
  portalName: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[var(--bg-elevated)] text-[var(--text-muted)] ${className}`}
      >
        <Newspaper className="mb-1.5 h-8 w-8 opacity-40" />
        <span className="text-xs font-medium opacity-70">{portalName}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] ${className}`}
    />
  );
}

export function ArticleCard({
  article,
  variant = "standard",
  isBookmarked,
  onOpenArticle,
  onToggleBookmark,
  onShareArticle,
}: ArticleCardProps) {
  const portalMeta = PORTAL_MAP[article.portalId];
  const accentColor = portalMeta?.accentColor ?? "#b91c1c";
  const relativeTime = formatRelativeTime(article.pubDate);

  if (variant === "compact") {
    return (
      <article className="group flex items-start gap-3 border-b border-[var(--border-hairline)] py-3.5 last:border-b-0">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              {article.portalName}
            </span>
            <span className="h-2.5 w-px bg-[var(--border-strong)]" />
            <span>{relativeTime}</span>
          </div>
          <button
            type="button"
            onClick={() => onOpenArticle(article)}
            className="text-left font-editorial text-[1.02rem] font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors cursor-pointer line-clamp-2"
          >
            {article.title}
          </button>
        </div>
        <button
          type="button"
          onClick={() => onToggleBookmark(article)}
          aria-label={isBookmarked ? "Hapus simpanan" : "Simpan berita"}
          className={`mt-1 shrink-0 rounded-md p-1.5 transition-colors cursor-pointer ${
            isBookmarked
              ? "text-[var(--accent)]"
              : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          }`}
        >
          <Bookmark
            className="h-4 w-4"
            fill={isBookmarked ? "currentColor" : "none"}
          />
        </button>
      </article>
    );
  }

  if (variant === "hero") {
    return (
      <article className="group overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-strong)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <button
            type="button"
            onClick={() => onOpenArticle(article)}
            className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)] lg:col-span-7 lg:aspect-auto lg:min-h-[360px] cursor-pointer"
          >
            <ArticleThumbnail
              src={article.thumbnail}
              alt={article.title}
              portalName={article.portalName}
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent ring-1 ring-inset ring-black/5 dark:ring-white/5" />
          </button>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  Sorotan utama
                </span>
                <span className="h-3 w-px bg-[var(--border-strong)]" />
                <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-medium text-[var(--text-secondary)]">
                  {article.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className="text-left font-editorial text-2xl font-bold leading-[1.16] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors sm:text-[1.875rem] cursor-pointer"
              >
                {article.title}
              </button>

              <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-4 sm:text-[0.95rem]">
                {article.description}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  {article.portalName}
                </span>
                <span className="h-3 w-px bg-[var(--border-strong)]" />
                <span>{relativeTime}</span>
                <span className="h-3 w-px bg-[var(--border-strong)]" />
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readingTimeMinutes} mnt baca
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-surface)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Baca artikel</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(article)}
                    aria-label={isBookmarked ? "Hapus dari tersimpan" : "Simpan artikel"}
                    className={`rounded-lg p-2 transition-colors cursor-pointer ${
                      isBookmarked
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={isBookmarked ? "currentColor" : "none"}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onShareArticle(article)}
                    aria-label="Bagikan berita"
                    className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buka tautan sumber asli"
                    className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-strong)]">
      <button
        type="button"
        onClick={() => onOpenArticle(article)}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)] cursor-pointer"
      >
        <ArticleThumbnail
          src={article.thumbnail}
          alt={article.title}
          portalName={article.portalName}
          className="h-full w-full"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/5" />
      </button>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="mb-2.5 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] truncate">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span className="truncate">{article.portalName}</span>
            </span>
            <span className="shrink-0 rounded bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
              {article.category}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenArticle(article)}
            className="text-left font-editorial text-[1.15rem] font-bold leading-[1.28] tracking-[-0.01em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors line-clamp-3 cursor-pointer"
          >
            {article.title}
          </button>

          <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3 sm:text-sm">
            {article.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
          <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            <span>{relativeTime}</span>
            <span className="h-2.5 w-px bg-[var(--border-strong)]" />
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readingTimeMinutes} mnt
            </span>
          </div>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => onToggleBookmark(article)}
              aria-label={isBookmarked ? "Hapus dari tersimpan" : "Simpan artikel"}
              className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                isBookmarked
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={isBookmarked ? "currentColor" : "none"}
              />
            </button>
            <button
              type="button"
              onClick={() => onShareArticle(article)}
              aria-label="Bagikan berita"
              className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
