import assert from "node:assert/strict";
import test from "node:test";
import {
  extractArticleFromHtml,
  isSafePublicHttpUrl,
} from "../src/lib/article-extractor.ts";
import {
  cleanText,
  deduplicateAndSortArticles,
  estimateReadingTime,
  formatMastheadDate,
  formatRelativeTime,
} from "../src/lib/format.ts";
import { getPortalDefinition, resolveEndpoints } from "../src/lib/portals.ts";
import type { NewsArticle } from "../src/types/news.ts";

test("cleanText strips HTML tags and decodes common entities", () => {
  const dirty = "<p>Harga &amp; kualitas &quot;terbaik&quot;&nbsp;hari ini.</p>";
  assert.equal(cleanText(dirty), 'Harga & kualitas "terbaik" hari ini.');
});

test("formatRelativeTime formats minutes, hours, and days in Indonesian", () => {
  const now = new Date("2026-12-12T12:00:00.000Z");
  assert.equal(formatRelativeTime("2026-12-12T11:45:00.000Z", now), "15 menit lalu");
  assert.equal(formatRelativeTime("2026-12-12T09:00:00.000Z", now), "3 jam lalu");
  assert.equal(formatRelativeTime("2026-12-10T12:00:00.000Z", now), "2 hari lalu");
});

test("formatMastheadDate outputs Indonesian day and month", () => {
  const sample = new Date("2026-12-12T06:00:00.000Z");
  assert.match(formatMastheadDate(sample), /2026$/);
  assert.match(formatMastheadDate(sample), /Desember/);
});

test("estimateReadingTime returns positive bounded estimate", () => {
  const minutes = estimateReadingTime("Judul singkat", "Deskripsi ringkas berita.");
  assert.ok(minutes >= 1 && minutes <= 6);
});

test("deduplicateAndSortArticles removes duplicates and sorts newest first", () => {
  const items: NewsArticle[] = [
    {
      id: "1",
      title: "Berita Lama",
      description: "Desc",
      link: "https://example.com/a",
      pubDate: "2026-12-12T01:00:00.000Z",
      thumbnail: null,
      portalId: "cnn",
      portalName: "CNN Indonesia",
      category: "Terbaru",
      readingTimeMinutes: 2,
    },
    {
      id: "2",
      title: "Berita Baru",
      description: "Desc",
      link: "https://example.com/b",
      pubDate: "2026-12-12T05:00:00.000Z",
      thumbnail: null,
      portalId: "tempo",
      portalName: "Tempo.co",
      category: "Nasional",
      readingTimeMinutes: 2,
    },
    {
      id: "3",
      title: "Berita Baru",
      description: "Duplicate title",
      link: "https://example.com/b-dup",
      pubDate: "2026-12-12T04:00:00.000Z",
      thumbnail: null,
      portalId: "cnbc",
      portalName: "CNBC Indonesia",
      category: "Terbaru",
      readingTimeMinutes: 2,
    },
  ];

  const sorted = deduplicateAndSortArticles(items);
  assert.equal(sorted.length, 2);
  assert.equal(sorted[0].link, "https://example.com/b");
  assert.equal(sorted[1].link, "https://example.com/a");
});

test("resolveEndpoints maps unified categories and portal-specific categories", () => {
  const unified = resolveEndpoints("all", "bola");
  assert.ok(unified.length >= 4);
  assert.ok(unified.some((e) => e.portal.id === "okezone" && e.path === "/okezone/bola/"));

  const tempoBisnis = resolveEndpoints("tempo", "bisnis");
  assert.equal(tempoBisnis.length, 1);
  assert.equal(tempoBisnis[0].path, "/tempo/bisnis/");

  const tempoFallback = resolveEndpoints("tempo", "kategori-tidak-ada");
  assert.equal(tempoFallback.length, 1);
  assert.equal(tempoFallback[0].path, "/tempo/nasional/");
  assert.equal(getPortalDefinition("all"), null);
});

test("isSafePublicHttpUrl blocks private/local targets and non-HTTP schemes", () => {
  assert.equal(isSafePublicHttpUrl("https://www.cnnindonesia.com/nasional/123"), true);
  assert.equal(isSafePublicHttpUrl("http://localhost:3000/test"), false);
  assert.equal(isSafePublicHttpUrl("http://127.0.0.1/admin"), false);
  assert.equal(isSafePublicHttpUrl("http://169.254.169.254/latest/meta-data"), false);
  assert.equal(isSafePublicHttpUrl("http://192.168.1.10/"), false);
  assert.equal(isSafePublicHttpUrl("file:///etc/passwd"), false);
});

test("extractArticleFromHtml extracts metadata and clean paragraphs", () => {
  const html = `
    <html>
      <head>
        <meta property="og:title" content="Judul Uji Berita" />
        <meta name="author" content="Tim Redaksi" />
      </head>
      <body>
        <nav><p>Menu navigasi singkat yang harus diabaikan</p></nav>
        <article>
          <p>Paragraf pertama artikel ini cukup panjang untuk lolos validasi ekstraktor konten editorial.</p>
          <p>Baca juga: Artikel terkait lainnya di portal ini</p>
          <p>Paragraf kedua memberikan konteks tambahan mengenai perkembangan kebijakan publik nasional.</p>
        </article>
      </body>
    </html>
  `;
  const result = extractArticleFromHtml(html);
  assert.equal(result.extracted, true);
  assert.equal(result.title, "Judul Uji Berita");
  assert.equal(result.author, "Tim Redaksi");
  assert.equal(result.paragraphs.length, 2);
});
