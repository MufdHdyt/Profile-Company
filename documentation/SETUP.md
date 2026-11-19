# Panduan Menjalankan Proyek & Setup Lingkungan (SETUP.md) - BClub

Dokumen ini memuat panduan lengkap cara menjalankan proyek di komputer lokal (development) serta persiapan integrasi basis data Google Spreadsheet via Google Apps Script untuk **Step 2**.

---

## 1. Persyaratan Sistem
Pastikan perangkat Anda telah terpasang:
- **Node.js**: Versi 18.x atau lebih baru (direkomendasikan Node.js 20+ / 22+).
- **npm**: Versi 9.x atau lebih baru (biasanya otomatis terpasang bersama Node.js).
- **Git**: Untuk manajemen versi source code.
- **Web Browser modern**: Chrome, Edge, Firefox, atau Safari.

---

## 2. Cara Menjalankan Aplikasi di Komputer Lokal

### Langkah 1: Pasang Dependensi
Buka terminal/PowerShell di direktori proyek, lalu jalankan:
```bash
npm install
```

### Langkah 2: Menjalankan Server Development (Disarankan)
Untuk menjalankan mode pengembangan dengan fitur *hot-reload* (perubahan kode langsung terlihat di browser):
```bash
npm run dev
```
Setelah muncul pesan `Ready in ...`, buka browser dan kunjungi:
👉 **[http://localhost:3000](http://localhost:3000)**

### Langkah 3: Menjalankan Mode Produksi
Jika ingin menguji performa build rilis seperti di server live:
```bash
# 1. Bangun bundle produksi
npm run build

# 2. Jalankan server produksi
npm run start
```

---

## 3. Struktur Direktori Proyek

```text
├── documentation/          # Dokumentasi proyek
│   ├── PROGRESS.md         # Catatan pemantau status pengerjaan step demi step
│   ├── IMAGES.md           # Daftar dan spesifikasi ukuran aset gambar
│   └── SETUP.md            # Panduan instalasi dan setup teknis ini
├── public/                 # File statis yang dapat diakses publik
│   ├── images/             # Gambar dummy lokal & logo BClub
│   └── uploads/            # Folder target upload media (Step 2, di-ignore git)
├── src/
│   ├── app/                # Next.js App Router (Halaman & layout)
│   │   ├── layout.tsx      # Root layout, Google Fonts, & metadata SEO
│   │   ├── page.tsx        # Halaman Landing Page utama (Step 1)
│   │   ├── globals.css     # Tailwind CSS & konfigurasi styling
│   │   └── login/          # Halaman autentikasi login (Step 2)
│   ├── components/         # Komponen UI modular
│   │   ├── Navbar.tsx      # Navigasi & menu mobile responsif
│   │   ├── Hero.tsx        # Section hero utama & showcase produk
│   │   ├── About.tsx       # Section tentang perusahaan & keunggulan
│   │   ├── Services.tsx    # Section 6 kartu layanan utama
│   │   ├── News.tsx        # Section wawasan & tips teknologi
│   │   ├── Contact.tsx     # Section kontak, formulir tiket, & Google Maps
│   │   └── Footer.tsx      # Footer lengkap & tautan cepat
│   └── config/
│       └── site.ts         # Konfigurasi data teks, kontak, & identitas terpusat
├── .env.example            # Contoh konfigurasi environment variable
├── .gitignore              # Daftar file rahasia & build yang tidak boleh ikut ke git
├── package.json            # Daftar dependensi & script proyek
├── tailwind.config.ts      # Konfigurasi warna, border, dan token visual
└── tsconfig.json           # Konfigurasi TypeScript
```

---

## 4. Konfigurasi Environment Variables (`.env.local`)

File konfigurasi lokal digunakan sebagai brankas kecil untuk kunci rahasia agar tidak bocor ke GitHub.

1. Salin file `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Isi variabel berikut:
   ```env
   # Google Apps Script Web App (Diperoleh pada Step 2)
   APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycb.../exec
   APPS_SCRIPT_SECRET=buat_kunci_rahasia_acak_minimal_32_karakter

   # Kunci Rahasia Sesi Login Pengguna (JWT)
   JWT_SECRET=buat_token_jwt_acak_rahasia_panjang
   ```

---

## 5. Panduan Persiapan Database Google Spreadsheet (Untuk Step 2)

Pada Step 2, sistem akun dan dashboard admin akan menggunakan **Google Spreadsheet sebagai database** melalui perantara **Google Apps Script Web App**.

### Mengapa Menggunakan Arsitektur Ini?
```text
Browser Pengguna -> Server Next.js -> Google Apps Script Web App -> Google Spreadsheet
```
- Browser pengunjung **tidak pernah** memanggil Apps Script atau Google Sheet secara langsung.
- Hanya server Next.js yang berkomunikasi dengan Apps Script menggunakan **secret token bersama** (`APPS_SCRIPT_SECRET`).
- Dengan cara ini, Google Spreadsheet Anda tetap terlindungi dan tidak bisa diakses sembarang orang dari internet.

### Langkah Setup Google Apps Script:
1. Buka [Google Drive](https://drive.google.com) dan buat satu **Google Spreadsheet baru** (beri nama misalnya: `Database BClub`).
2. Di menu spreadsheet, klik **Ekstensi (Extensions) > Apps Script**.
3. Di editor Apps Script:
   - Salin isi file `code.gs` (akan dibuat pada Step 2) ke dalam file script.
   - Salin isi file `setup.gs` (akan dibuat pada Step 2) ke file script kedua.
4. Simpan **Script Properties** (Kunci Rahasia):
   - Klik ikon gerigi ⚙️ (**Project Settings**) di bilah kiri Apps Script.
   - Gulir ke bagian **Script Properties**, klik **Add script property**.
   - Masukkan Property: `APPS_SCRIPT_SECRET`, dan Value: samakan dengan nilai yang ada di `.env.local`.
   - Klik **Save script properties**.
5. Menjalankan Inisiasi Tabel Otomatis:
   - Kembali ke Editor kode (`setup.gs`).
   - Pilih fungsi `initTables` di dropdown atas editor, lalu klik tombol **Run**.
   - Berikan izin otorisasi akses Google Sheet bila diminta.
   - Fungsi ini akan otomatis membuat sheet: `Users`, `Roles`, `News`, dan akun admin awal (`admin@gmail.com` / `123456`) secara idempoten (aman dijalankan berulang).
6. Melakukan Deploy Web App:
   - Klik tombol biru **Deploy > New deployment** di kanan atas.
   - Pilih jenis: **Web app**.
   - Konfigurasi:
     - **Description**: `BClub API v1`
     - **Execute as**: `Me (email akun Google Anda)`
     - **Who has access**: `Anyone` *(Aman karena setiap request wajib memvalidasi APPS_SCRIPT_SECRET)*
   - Klik **Deploy**, lalu salin **Web app URL**.
   - Tempel URL tersebut ke variabel `APPS_SCRIPT_URL` di file `.env.local` proyek Anda.

---

## 6. Catatan Penting Media Upload di Vercel

- Di lingkungan komputer lokal (*development*), semua upload gambar berita/thumbnail akan disimpan di folder `public/uploads/`.
- Saat nanti di-deploy ke Vercel (Step 4), disk Vercel bersifat *stateless* (hanya-baca pada saat runtime). Oleh karena itu, modul penyimpanan dibuat modular (`lib/storage.ts`) sehingga pada Step 4 dapat dengan mudah dihubungkan ke penyimpanan cloud seperti Vercel Blob atau Cloudinary.

---

## 7. Masalah Umum & Solusi (*Troubleshooting*)

- **Port 3000 sudah terpakai?**  
  Jalankan di port lain: `npx next dev -p 3001` atau matikan proses lama yang masih berjalan di port 3000.
- **Tampilan gambar belum muncul?**  
  Pastikan nama file dan ekstensi di `public/images/` sesuai dengan yang terdaftar di `src/config/site.ts` (lihat juga [`documentation/IMAGES.md`](./IMAGES.md)).
- **Ingin mengganti teks atau informasi kontak?**  
  Cukup buka dan ubah data di file [`src/config/site.ts`](../src/config/site.ts).

