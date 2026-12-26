# Seecat Sepatoe

Website katalog layanan cuci sepatu **Seecat Sepatoe** yang dilengkapi dengan sistem ulasan pelanggan real-time, kalkulasi rating otomatis, serta fitur ringkasan ulasan berbasis AI.

Live Demo: [https://seecat-sepatoe.vercel.app](https://seecat-sepatoe.vercel.app)

## Fitur Utama

- **Katalog Layanan & Galeri**: Informasi lengkap paket layanan cuci sepatu (Fast Clean, Deep Clean, Super Deep Clean, dll.) beserta galeri hasil pengerjaan.
- **Rating & Testimoni Real-time**: Pengunjung dapat memberikan rating bintang dan ulasan yang langsung tersimpan ke database Supabase.
- **Kalkulasi Rating Otomatis**: Skor bintang rata-rata pada setiap kartu layanan otomatis diperbarui berdasarkan ulasan yang masuk.
- **Ringkasan Ulasan AI**: Integrasi dengan Google Gemini API untuk merangkum seluruh ulasan pelanggan menjadi ringkasan singkat yang objektif.
- **Pemesanan Langsung**: Terhubung ke WhatsApp untuk memudahkan pelanggan melakukan pemesanan.

## Tech Stack

- **Frontend**: React, Vite, TanStack Start
- **Database**: Supabase (PostgreSQL)
- **AI**: Google Gemini API (`gemini-3.5-flash-lite`)
- **Hosting & Serverless Function**: Vercel

## Konfigurasi Environment Variables

Buat file `.env` di root proyek (untuk lokal) dan tambahkan variabel berikut di **Vercel → Settings → Environment Variables**:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key