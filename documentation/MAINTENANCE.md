# Panduan Pemeliharaan (Maintenance) - BClub Company Profile

Dokumen ini berisi panduan teknis dan operasional untuk pemeliharaan rutin website **BClub Smartphone & Service**.

---

## 1. Informasi Sistem & Arsitektur

- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Repository GitHub:** [https://github.com/MufdHdyt/Profile-Company](https://github.com/MufdHdyt/Profile-Company)
- **Deployment Platform:** Vercel (Production)
- **Database Gateway:** Google Spreadsheet (via Google Apps Script Web App) dengan fallback database lokal (`data/local_db.json`).
- **Autentikasi:** Jose JWT Session (Cookie HTTP-Only `bclub_session`) + Bcryptjs Password Hashing.

---

## 2. Pemeliharaan Konten & Teks Usaha

Semua informasi umum perusahaan (nomor WhatsApp, jam buka, alamat, layanan, statistik, dan tautan Google Maps) dipusatkan di satu file konfigurasi:

📁 **`src/config/site.ts`**

Untuk mengubah data perusahaan:
1. Buka file `src/config/site.ts`.
2. Ubah baris yang diinginkan (misal `siteConfig.contact.whatsapp`, `siteConfig.contact.address`, dll.).
3. Commit dan push ke GitHub:
   ```bash
   git add src/config/site.ts
   git commit -m "chore: update kontak dan informasi gerai"
   git push origin main
   ```
4. Vercel akan otomatis melakukan *re-deploy* perubahan dalam waktu 1 menit.

---

## 3. Manajemen Berita, Pengguna, dan Pesanan

Admin dapat mengelola konten tanpa koding melalui **Dashboard Administrator**:

🔗 **URL Dashboard:** `https://[domain-anda].vercel.app/dashboard` *(atau `http://localhost:3000/dashboard` di lokal)*

### Fitur yang Tersedia:
1. **CRUD Berita:** Tambah wawasan/artikel baru, upload gambar, atau simpan sebagai *Draft*. Berita berstatus *Published* akan langsung tampil di beranda depan.
2. **Manajemen Pengguna:** Melihat pengguna yang mendaftar, mengubah role (Admin / User), dan menonaktifkan akun yang mencurigakan.
3. **Manajemen Pesanan:** Melihat daftar tiket booking layanan/smartphone yang masuk dari pelanggan, mengubah status pesanan (*Dikonfirmasi*, *Dalam Proses*, *Selesai*), dan tombol langsung untuk **Chat WhatsApp** pelanggan.
4. **Keamanan Akun:** Mengganti password akun Administrator secara berkala.

---

## 4. Keamanan & Backup Data

### A. Ganti Password Default Administrator
> **PENTING:** Akun awal menggunakan password bawaan `123456`. Sebelum website dipublikasikan secara luas, wajib login ke `/dashboard` lalu buka tab **Keamanan Akun** dan ganti dengan password yang kuat dan aman.

### B. Backup Database Google Spreadsheet
Jika menggunakan Google Spreadsheet sebagai database utama:
1. Buka Google Drive tempat file spreadsheet BClub disimpan.
2. Klik kanan pada file spreadsheet $\rightarrow$ **Download / Buat Salinan**.
3. Lakukan pencadangan berkala (misal: sebulan sekali) untuk menjaga arsip riwayat pesanan dan pengguna.

---

## 5. Pemeliharaan Media & Gambar

- Di lingkungan lokal, file yang diunggah tersimpan di folder `public/uploads/`.
- **Catatan Penting Media di Vercel:** File system di Vercel bersifat *serverless / ephemeral* (hanya-baca saat aplikasi berjalan). Jika ke depannya admin ingin sering mengunggah thumbnail berita baru langsung di web live Vercel, disarankan mengintegrasikan cloud storage seperti **Vercel Blob** atau **Cloudinary** pada fungsi `src/lib/storage.ts`.

---

## 6. Prosedur Deploy Ulang / Update Fitur

Setiap kali ada pembaruan kode atau perbaikan:
```bash
# 1. Pastikan build lolos tanpa error
npm run build

# 2. Push perubahan ke GitHub
git add .
git commit -m "feat/fix: deskripsi perubahan"
git push origin main
```
Vercel akan otomatis mendeteksi perubahan di branch `main` dan memperbarui website secara live.
