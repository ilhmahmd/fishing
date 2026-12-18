# Contoh — Deep Sea Fishing Charters & Boat Rental (Banda Neira – Ambon)

Website landing page & multi-page showcase untuk layanan **deep sea fishing charter** dan **sewa kapal privat** di Banda Neira – Ambon, Maluku. Seluruh pemesanan diarahkan langsung melalui **WhatsApp** (`wa.me`) tanpa ketergantungan backend.

## Tech Stack

- **React 19 + Vite**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Framer Motion** (animasi dengan dukungan `prefers-reduced-motion`)
- **React Router DOM** (halaman Home, Charters, Boats, Destinations, About, Gallery, Booking, Policy)
- **i18n**: Bahasa Indonesia (default) & English

## Struktur Konfigurasi

Edit seluruh placeholder (nama brand, nomor WhatsApp, email, Instagram, statistik, dan URL gambar) di satu file:
- `src/config/siteConfig.js`

Edit daftar paket charter, spesies ikan, kapal, destinasi, dan galeri di:
- `src/data/catalog.js`

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build & Deploy ke Vercel

```bash
npm run build
```

File `vercel.json` sudah disertakan untuk menangani client-side routing React Router di Vercel.
