# Progres Proyek - BClub

Terakhir diperbarui: 11 November 2026  
Posisi saat ini: **Step 1 - Landing Page (Pembaruan Harmoni Grid Kotak & Aksen Rounded)**

## Checklist
- [x] Inisiasi (data usaha & desain terkumpul)
- [x] STEP 1 - Landing page
  - [x] Setup Next.js App Router + Tailwind CSS
  - [x] Harmoni Desain Presisi & Rounded:
    - Elemen struktural/data berbentuk kotak teratur & kokoh (Stat instrument panel, panel fasilitas, form field)
    - Elemen interaktif & penanda status menggunakan sudut lengkung halus / pill (Badge status, chips, tombol CTA)
  - [x] Hero (Headline, badge status pill, CTA ganda ergonomis, stats matrix kotak presisi, showcase Titanium Edition Gen 9)
  - [x] About (Tentang BClub, 3 kartu keunggulan kotak dengan corner halus, showcase gerai Kelapa Gading, divided metric counter panel)
  - [x] Service (6 kartu solusi smartphone terstruktur rapi dengan badge kategori pill)
  - [x] Berita/Post (3 kartu berita editorial dengan frame visual tegas dan chip kategori)
  - [x] Contact + Google Maps Embed (Info gerai berstruktur rapi, formulir konsultasi cepat kotak ergonomis, peta Google Maps Kelapa Gading, fasilitas)
  - [x] Responsif & aksesibilitas dicek (Mobile, Tablet, Desktop)
  - [x] Dikonfirmasi pengguna
- [x] STEP 2 - User management & dashboard
  - [x] Apps Script (code.gs, setup.gs) + inisiasi tabel
  - [x] Login & register
  - [x] Role admin & user (JWT jose + HTTP-only cookie + Middleware route protection)
  - [x] Dashboard: Ringkasan statistik, manajemen user, manajemen role, CRUD berita lengkap
  - [x] Upload media lokal (/public/uploads)
  - [x] Dikonfirmasi pengguna
- [x] STEP 3 - Pemesanan (opsional / selesai)
  - [x] Form pemesanan / booking layanan & smartphone (/booking)
  - [x] Gambar QRIS dummy resmi BClub (/public/images/qris-bclub.svg)
  - [x] Halaman pembayaran dengan rincian tiket & scan QRIS (/payment/[orderId])
  - [x] Halaman "Pesanan Saya" untuk pelanggan melacak status tiket (/my-orders)
  - [x] Dashboard admin: tab Manajemen Pesanan, filter status, konfirmasi, & chat WhatsApp langsung
  - [x] Dikonfirmasi pengguna
- [x] STEP 4 - Deploy & maintenance
  - [x] Push kode lengkap ke GitHub repository (https://github.com/MufdHdyt/Profile-Company)
  - [x] Dokumen pemeliharaan lengkap (documentation/MAINTENANCE.md)
  - [ ] Deploy ke Vercel (Menunggu impor di dashboard Vercel)
  - [ ] Dikonfirmasi pengguna
  - [ ] Deploy ke Vercel
  - [ ] Dikonfirmasi pengguna

## Catatan & Keputusan
- **Penyelarasan Desain (Grid Kotak vs Aksen Lengkung)**:
  - **Elemen Berstruktur Kotak Rapi (*Clean Tech Boxes*)**:
    - Matriks statistik (50+ Outlet, 120K+ Pelanggan, 4.9 Rating) dibuat berstruktur kotak instrumen yang rapi dan terukur.
    - Panel metrik counter di section About menggunakan pembagi garis vertikal tegas (*divided panel*).
    - Formulir input menggunakan sudut kotak ergonomis (8px) yang kokoh dan presisi saat diisi.
    - Kotak fasilitas gerai dan kartu kontak berbentuk tile kotak yang bersih.
  - **Elemen Lengkung / Pill (*Ergonomic & Status Curves*)**:
    - Tag badge ("Destinasi Utama Smartphone", "Open Daily", "Gerai Aktif", kategori artikel) berbentuk kapsul melengkung (*rounded-full pill*) untuk kontras status yang jelas.
    - Tombol CTA utama menggunakan sudut *rounded-xl* (12px) yang pas dan mantap di tangan.

## Cara Menjalankan
Aplikasi sedang berjalan aktif di server lokal:
- Buka browser di: **http://localhost:3000**
- Panduan lengkap instalasi, struktur folder, dan persiapan setup Google Apps Script dapat dilihat di [`documentation/SETUP.md`](./SETUP.md).
- Panduan aset gambar ada di [`documentation/IMAGES.md`](./IMAGES.md).
