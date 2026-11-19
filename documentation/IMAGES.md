# Panduan Aset Gambar Dummy - BClub

Semua gambar pada landing page disimpan secara lokal di folder `public/images/` agar tidak bergantung pada koneksi internet eksternal dan mudah diganti sewaktu-waktu.

| Nama File | Lokasi Penggunaan | Deskripsi & Format | Ukuran Ideal |
|---|---|---|---|
| `logo.svg` | Navbar & Footer | Logo vektor BClub dengan aksen Crimson & font tebal | Vektor (SVG) atau 300x80 px PNG transparan |
| `hero-flagship.png` | Hero Showcase | Foto produk smartphone flagship Neo-Brutalist Titanium Edition | 1000 x 1000 px (Rasio 1:1), format PNG/WebP |
| `service-lounge.png` | About Section | Foto gerai resmi, lounge perbaikan & teknisi bersertifikasi | 1200 x 800 px (Rasio 3:2), format PNG/WebP/JPG |
| `news-1.svg` | Kartu Berita 1 | Ilustrasi diagnostik baterai lithium & lab perbaikan | 600 x 400 px (Rasio 3:2) |
| `news-2.svg` | Kartu Berita 2 | Ilustrasi sistem kamera flagship & sensor low-light | 600 x 400 px (Rasio 3:2) |
| `news-3.svg` | Kartu Berita 3 | Ilustrasi promo voucher & tiket TechFest komunitas | 600 x 400 px (Rasio 3:2) |

## Cara Mengganti Gambar
Cukup timpa file di dalam folder `public/images/` dengan nama file yang sama, atau ubah path file di `src/config/site.ts`.

