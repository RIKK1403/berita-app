"use client";

import {
  Bookmark,
  Clock,
  ExternalLink,
  Loader2,
  Share2,
  Type,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { formatFullIndonesianDate } from "@/lib/format";
import { PORTAL_MAP } from "@/lib/portals";
import type { ArticleReaderResponse, NewsArticle } from "@/types/news";

interface ReaderModalProps {
  article: NewsArticle | null;
  isBookmarked: boolean;
  onClose: () => void;
  onToggleBookmark: (article: NewsArticle) => void;
  onShareArticle: (article: NewsArticle) => void;
}

export function ReaderModal({
  article,
  isBookmarked,
  onClose,
  onToggleBookmark,
  onShareArticle,
}: ReaderModalProps) {
  const [readerData, setReaderData] = useState<ArticleReaderResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [largeFont, setLargeFont] = useState(false);

  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [article, onClose]);

  useEffect(() => {
    if (!article) {
      setReaderData(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setReaderData(null);

    fetch(`/api/article?url=${encodeURIComponent(article.link)}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: ArticleReaderResponse) => {
        setReaderData(data);
      })
      .catch((err) => {
        if ((err as Error).name !== "AbortError") {
          setReaderData({
            url: article.link,
            title: null,
            author: null,
            siteName: null,
            leadImage: null,
            paragraphs: [],
            extracted: false,
          });
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [article]);

  if (!article) return null;

  const portalMeta = PORTAL_MAP[article.portalId];
  const accentColor = portalMeta?.accentColor ?? "#b91c1c";
  const heroImage = readerData?.leadImage || article.thumbnail;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-0 backdrop-blur-xs sm:p-5"
      onClick={onClose}
    >
      <div
        className="animate-panel-in relative flex h-full w-full max-w-3xl flex-col overflow-hidden bg-[var(--bg-surface)] shadow-2xl sm:max-h-[90vh] sm:rounded-2xl sm:border sm:border-[var(--border-hairline)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky reader top bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 text-xs">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <span className="font-bold text-[var(--text-primary)]">
              {article.portalName}
            </span>
            <span className="h-3 w-px bg-[var(--border-strong)]" />
            <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-medium text-[var(--text-secondary)]">
              {article.category}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLargeFont((prev) => !prev)}
              aria-label="Ubah ukuran teks"
              title="Ubah ukuran teks"
              className={`rounded-lg p-2 text-xs font-semibold transition-colors cursor-pointer ${
                largeFont
                  ? "bg-[var(--text-primary)] text-[var(--bg-surface)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Type className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(article)}
              aria-label={isBookmarked ? "Hapus simpanan" : "Simpan berita"}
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
              aria-label="Bagikan artikel"
              className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pembaca"
              className="ml-1 rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable article content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-9">
          <div className="mx-auto max-w-[65ch]">
            <div className="mb-3.5 flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)]">
              <span>{formatFullIndonesianDate(article.pubDate)}</span>
              <span className="h-3 w-px bg-[var(--border-strong)]" />
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                Estimasi {article.readingTimeMinutes} menit baca
              </span>
              {readerData?.author && (
                <>
                  <span className="h-3 w-px bg-[var(--border-strong)]" />
                  <span>Oleh {readerData.author}</span>
                </>
              )}
            </div>

            <h1 className="font-editorial text-2xl font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[2rem]">
              {article.title}
            </h1>

            {heroImage && (
              <div className="my-6 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                <img
                  src={heroImage}
                  alt={article.title}
                  className="max-h-[380px] w-full object-cover"
                />
              </div>
            )}

            {/* Lead description */}
            <p
              className={`font-medium leading-relaxed text-[var(--text-primary)] ${
                largeFont ? "text-[1.15rem] leading-[1.72]" : "text-[1.03rem] leading-[1.68]"
              }`}
            >
              {article.description}
            </p>

            <div className="my-6 border-t border-[var(--border-hairline)]" />

            {loading ? (
              <div className="flex items-center gap-2.5 py-6 text-sm text-[var(--text-muted)]">
                <Loader2 className="h-4 w-4 animate-spin text-[var(--accent)]" />
                <span>Mengambil isi artikel dari {article.portalName}...</span>
              </div>
            ) : readerData?.extracted && readerData.paragraphs.length > 0 ? (
              <div
                className={`space-y-4 text-[var(--text-secondary)] ${
                  largeFont
                    ? "text-[1.08rem] leading-[1.82]"
                    : "text-[0.98rem] leading-[1.76]"
                }`}
              >
                {readerData.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/65 p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                <p>
                  Ringkasan artikel ditampilkan di atas. Untuk membaca laporan lengkap beserta foto dan grafik interaktif, buka langsung situs resmi{" "}
                  <strong className="text-[var(--text-primary)]">
                    {article.portalName}
                  </strong>
                  .
                </p>
              </div>
            )}

            {/* Publisher footer CTA */}
            <div className="mt-8 flex flex-col gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-[var(--text-muted)]">
                Sumber resmi:{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  {article.portalName}
                </span>
              </div>
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
              >
                <span>Baca artikel penuh di {article.portalName}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
