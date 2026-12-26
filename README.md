# Seecat Sepatoe

Website katalog layanan cuci sepatu **Seecat Sepatoe** yang dilengkapi dengan sistem ulasan pelanggan real-time, kalkulasi rating otomatis, serta fitur ringkasan ulasan berbasis AI.

Live Demo: [https://seecat-sepatoe.vercel.app](https://seecat-sepatoe.vercel.app)

## Fitur Utama

- **Katalog Layanan & Galeri**: Informasi lengkap paket layanan cuci sepatu (Fast Clean, Deep Clean, Super Deep Clean, Flip/Sandal, dll.) beserta galeri hasil pengerjaan.
- **Rating & Testimoni Real-time**: Pengunjung dapat memberikan rating bintang dan ulasan yang langsung tersimpan ke database Supabase.
- **Kalkulasi Rating Otomatis**: Skor bintang rata-rata pada setiap kartu layanan otomatis diperbarui berdasarkan ulasan yang masuk.
- **Ringkasan Ulasan AI**: Integrasi dengan Google Gemini API untuk merangkum seluruh ulasan pelanggan menjadi ringkasan singkat yang objektif dan rapi.
- **Pemesanan Langsung**: Terhubung ke WhatsApp untuk memudahkan pelanggan melakukan pemesanan.

## Tech Stack

- **Frontend**: React, Vite, TanStack Start
- **Database**: Supabase (PostgreSQL)
- **AI Engine**: Google Gemini API (`gemini-3.5-flash-lite`)
- **Hosting & Serverless Function**: Vercel

## Struktur Proyek

```text
seecat_sepatoe/
├── api/
│   └── summarize.js     # Serverless function untuk Google Gemini API
├── src/                 # Source code frontend React
├── .env                 # Environment variables (lokal, tidak di-push ke GitHub)
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── vercel.json          # Konfigurasi routing SPA & API di Vercel
```

## Konfigurasi Environment Variables

Buat file `.env` di root proyek (untuk pengembangan lokal) dan tambahkan variabel berikut di **Vercel → Settings → Environment Variables**:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

> **Catatan**: `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` digunakan di sisi frontend, sedangkan `GEMINI_API_KEY` hanya diakses di sisi server melalui `api/summarize.js`.

## Struktur Database (Supabase)

Buat tabel `reviews` di Supabase dengan kolom berikut:

| Nama Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `int8` / `uuid` | Primary Key |
| `nama_pelanggan` | `text` | Nama pemberi ulasan |
| `layanan` | `text` | Nama paket layanan |
| `rating` | `int2` / `int4` | Nilai bintang (1–5) |
| `komentar` | `text` | Isi ulasan pelanggan |
| `created_at` | `timestamptz` | Waktu pembuatan (default `now()`) |

Pastikan Row Level Security (RLS) mengizinkan akses publik (`anon`) untuk `SELECT` dan `INSERT`:

```sql
GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT, INSERT ON TABLE public.reviews TO anon;

CREATE POLICY "Izinkan publik baca ulasan" ON public.reviews
FOR SELECT TO anon USING (true);

CREATE POLICY "Izinkan publik kirim ulasan" ON public.reviews
FOR INSERT TO anon WITH CHECK (true);
```

## Cara Menjalankan secara Lokal

1. Clone repositori ini:
   ```bash
   git clone [https://github.com/0Yukine/seecat_sepatoe.git](https://github.com/0Yukine/seecat_sepatoe.git)
   cd seecat_sepatoe
   ```

2. Install dependensi:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Tambahkan file `.env` sesuai konfigurasi di atas, lalu jalankan server pengembangan:
   ```bash
   npm run dev
   ```