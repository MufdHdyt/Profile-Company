import fs from "fs";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg", "image/svg+xml"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export interface SaveFileResult {
  success: boolean;
  filePath?: string; // e.g. "/uploads/news-12345.webp"
  error?: string;
}

/**
 * Menyimpan file buffer ke folder public/uploads/
 * Fungsi ini modular sehingga mudah dialihkan ke Vercel Blob/Cloudinary pada Step 4.
 */
export async function saveFile(file: File): Promise<SaveFileResult> {
  try {
    // Validasi tipe file
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return {
        success: false,
        error: "Format file tidak didukung. Harap gunakan format JPG, PNG, atau WebP.",
      };
    }

    // Validasi ukuran
    if (file.size > MAX_FILE_SIZE) {
      return {
        success: false,
        error: "Ukuran file terlalu besar. Maksimal ukuran file adalah 5 MB.",
      };
    }

    // Pastikan folder uploads ada
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    // Nama file acak yang aman
    const ext = path.extname(file.name) || (file.type === "image/png" ? ".png" : ".jpg");
    const uniqueName = `upload-${Date.now()}-${Math.random().toString(36).substring(2, 8)}${ext}`;
    const destinationPath = path.join(UPLOAD_DIR, uniqueName);

    // Tulis buffer ke disk
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(destinationPath, buffer);

    return {
      success: true,
      filePath: `/uploads/${uniqueName}`,
    };
  } catch (error) {
    console.error("Gagal menyimpan file:", error);
    return {
      success: false,
      error: "Gagal menyimpan file ke penyimpanan server.",
    };
  }
}

/**
 * Menghapus file dari public/uploads/
 */
export async function deleteFile(filePath: string): Promise<boolean> {
  try {
    if (!filePath || !filePath.startsWith("/uploads/")) return false;
    const fileName = path.basename(filePath);
    const fullPath = path.join(UPLOAD_DIR, fileName);

    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      return true;
    }
    return false;
  } catch (error) {
    console.error("Gagal menghapus file:", error);
    return false;
  }
}
