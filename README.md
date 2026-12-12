# BeritaApp

Portal agregator berita Indonesia modern berbasis **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS** dengan tampilan editorial *Light & Dark Mode*.

## Pembaruan Utama (v2.0)

- **Migrasi dari prototipe Expo SDK 48** menjadi aplikasi web modern Next.js + TypeScript + Tailwind CSS.
- **Multi-Portal & Multi-Kategori**: Mendukung 8 redaksi berita Indonesia terverifikasi (`CNN`, `CNBC`, `Tempo`, `Antara`, `Okezone`, `Kumparan`, `Republika`, dan `SINDOnews`) melalui proxy API internal `/api/news`.
- **Mode Edisi Gabungan ("Semua Portal")**: Menggabungkan berita lintas redaksi secara paralel, menghapus duplikasi, dan mengurutkan berdasarkan waktu publikasi terbaru.
- **Pembaca Artikel In-App (`/api/article`)**: Modal pembaca bebas gangguan dengan pengaturan ukuran huruf, estimasi waktu baca, ekstraksi paragraf artikel (dengan fallback ke ringkasan & tautan sumber resmi), serta tombol **Bagikan**.
- **Pencarian, Filter Waktu & Pustaka Lokal**: Pencarian instan (pintasan `/`), filter rentang waktu (`Semua`, `24 Jam`, `3 Jam`), **Berita Tersimpan (Bookmark)**, dan **Riwayat Baca** yang tersimpan di `localStorage`.
- **Tema Editorial Light & Dark**: Tipografi *Newsreader* & *Plus Jakarta Sans* dengan palet kertas editorial yang nyaman dibaca.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Skrip Tersedia

- `npm run dev` — Menjalankan server pengembangan Next.js
- `npm run build` — Membangun aplikasi untuk produksi
- `npm run start` — Menjalankan hasil build produksi
- `npm run typecheck` — Memeriksa tipe TypeScript (`tsc --noEmit`)
- `npm test` — Menjalankan pengujian unit (`node --test tests/*.test.ts`)
