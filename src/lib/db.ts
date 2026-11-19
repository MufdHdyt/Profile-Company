import fs from "fs";
import path from "path";

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string;
  is_system: boolean | string;
  created_at: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role_id: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_path: string;
  status: "draft" | "published";
  author_id: string;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  service_type: string;
  device_brand: string;
  device_model: string;
  complaint: string;
  booking_date: string;
  whatsapp: string;
  estimated_price: number;
  status: "menunggu_konfirmasi" | "dikonfirmasi" | "dalam_proses" | "selesai" | "dibatalkan";
  admin_note: string;
  created_at: string;
  updated_at: string;
}

interface LocalDB {
  Roles: Role[];
  Users: User[];
  News: News[];
  Orders: Order[];
}

const LOCAL_DB_PATH = path.join(process.cwd(), "data", "local_db.json");

// Inisialisasi data lokal default (digunakan saat offline/sebelum Apps Script dideploy)
function getDefaultData(): LocalDB {
  const now = new Date().toISOString();
  return {
    Roles: [
      {
        id: "role-admin-id",
        name: "admin",
        description: "Administrator penuh sistem dan konten",
        permissions: "all",
        is_system: true,
        created_at: now,
      },
      {
        id: "role-user-id",
        name: "user",
        description: "Pengguna terdaftar publik",
        permissions: "read,order",
        is_system: true,
        created_at: now,
      },
    ],
    Users: [
      {
        id: "user-admin-default",
        name: "Super Administrator",
        email: "admin@gmail.com",
        // Hash bcrypt untuk '123456'
        password_hash: "$2b$10$hsXieTXov8u7rHdSmHekdudrg3EY6hu4wmOEI6EkeL9LoUlw6LNiW",
        role_id: "role-admin-id",
        status: "active",
        created_at: now,
        updated_at: now,
      },
    ],
    News: [
      {
        id: "news-1",
        title: "5 Kebiasaan Penting Menjaga Battery Health Smartphone Tetap 100%",
        slug: "menjaga-battery-health-smartphone",
        excerpt: "Ulasan mendalam tentang manajemen suhu, siklus pengisian 20-80%, dan dampak adaptor non-resmi terhadap degradasi lithium.",
        content: "<p>Kesehatan baterai (battery health) adalah salah satu faktor krusial yang menentukan masa pakai smartphone flagship Anda. Hindari membiarkan baterai berada di bawah 20% secara berkala atau menggunakan fast charger yang tidak berstandar resmi PD/PPS.</p><p>Laboratorium teknisi BClub merekomendasikan siklus pengisian cerdas antara 20% hingga 80% untuk mengurangi stress elektrokimia pada sel lithium.</p>",
        thumbnail_path: "/images/news-1.svg",
        status: "published",
        author_id: "admin@gmail.com",
        created_at: now,
        updated_at: now,
      },
      {
        id: "news-2",
        title: "Uji Performa Kamera Flagship 2025: Siapa Raja Night Mode?",
        slug: "uji-performa-kamera-flagship-2025",
        excerpt: "Komparasi sensor 1-inch dan ISP AI terbaru dalam menangkap detail minim cahaya ekstrem di sudut metropolitan Jakarta.",
        content: "<p>Dalam uji laboratorium malam hari di Jakarta Utara, kami mengadu sensor flagship 1-inch generasi terbaru melawan modul ISP AI terbaru. Hasilnya membuktikan dynamic range meningkat hingga 40% dalam kondisi pencahayaan rendah tanpa noise berlebih.</p>",
        thumbnail_path: "/images/news-2.svg",
        status: "published",
        author_id: "admin@gmail.com",
        created_at: now,
        updated_at: now,
      },
      {
        id: "news-3",
        title: "BClub Member TechFest 2025: Tukar Tambah Ekstra Diskon 15%",
        slug: "bclub-member-techfest-2025",
        excerpt: "Dapatkan merchandise eksklusif dan voucher servis bernilai jutaan rupiah khusus pemegang kartu member digital BClub.",
        content: "<p>Kunjungi gerai flagship BClub Kelapa Gading akhir pekan ini untuk menikmati taksiran ekstra 15% untuk program Trade-In Plus smartphone lama Anda. Setiap penukaran unit berhak atas gratis migrasi data WhatsApp dan total gadget care.</p>",
        thumbnail_path: "/images/news-3.svg",
        status: "published",
        author_id: "admin@gmail.com",
        created_at: now,
        updated_at: now,
      },
    ],
    Orders: [],
  };
}

function getLocalDB(): LocalDB {
  try {
    if (!fs.existsSync(path.dirname(LOCAL_DB_PATH))) {
      fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
    }
    if (!fs.existsSync(LOCAL_DB_PATH)) {
      const defaultData = getDefaultData();
      fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(defaultData, null, 2), "utf-8");
      return defaultData;
    }
    const content = fs.readFileSync(LOCAL_DB_PATH, "utf-8");
    return JSON.parse(content) as LocalDB;
  } catch (err) {
    console.error("Error membaca local_db.json:", err);
    return getDefaultData();
  }
}

function saveLocalDB(data: LocalDB): void {
  try {
    if (!fs.existsSync(path.dirname(LOCAL_DB_PATH))) {
      fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
    }
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error menulis local_db.json:", err);
  }
}

/**
 * Memanggil Google Apps Script Web App jika URL tersedia di environment variable
 */
async function callAppsScript<T>(payload: Record<string, unknown>): Promise<T | null> {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;

  if (!url || !secret || url.includes("YOUR_DEPLOYMENT_ID")) {
    return null; // Gunakan fallback local_db
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, secret }),
    });

    if (!res.ok) {
      console.warn(`Apps Script HTTP ${res.status}: ${res.statusText}`);
      return null;
    }

    const json = await res.json();
    if (json.success) {
      return json.data as T;
    } else {
      console.warn("Apps Script Error:", json.error);
      return null;
    }
  } catch (error) {
    console.warn("Koneksi ke Apps Script gagal, beralih ke penyimpanan lokal:", error);
    return null;
  }
}

// --------------------------------------------------------------------------
// DATABASE CRUD INTERFACE
// --------------------------------------------------------------------------

export const db = {
  async getTable<T = Record<string, unknown>>(tableName: "Roles" | "Users" | "News" | "Orders", filter?: Record<string, unknown>): Promise<T[]> {
    // 1. Coba Apps Script
    const remoteData = await callAppsScript<T[]>({
      action: "read",
      table: tableName,
      filter,
    });

    if (remoteData !== null) {
      return remoteData;
    }

    // 2. Fallback ke Local DB
    const local = getLocalDB();
    const rows = (local[tableName] || []) as unknown as Record<string, unknown>[];

    if (!filter) return rows as T[];

    const filtered = rows.filter((row) =>
      Object.keys(filter).every((k) => String(row[k]) === String(filter[k]))
    );
    return filtered as T[];
  },

  async insert<T = Record<string, unknown>>(tableName: "Roles" | "Users" | "News" | "Orders", data: Record<string, unknown>): Promise<T> {
    const now = new Date().toISOString();
    const fullData = {
      id: (data.id as string) || `id-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      ...data,
      created_at: (data.created_at as string) || now,
      updated_at: (data.updated_at as string) || now,
    };

    // 1. Coba Apps Script
    const remoteResult = await callAppsScript<T>({
      action: "create",
      table: tableName,
      data: fullData,
    });

    // Selalu simpan juga ke local db agar data sinkron
    const local = getLocalDB();
    // @ts-expect-error dynamic key
    local[tableName].push(fullData);
    saveLocalDB(local);

    return (remoteResult || fullData) as T;
  },

  async update(tableName: "Roles" | "Users" | "News" | "Orders", id: string, data: Record<string, unknown>): Promise<boolean> {
    const now = new Date().toISOString();
    const updatePayload = { ...data, updated_at: now };

    // 1. Coba Apps Script
    await callAppsScript({
      action: "update",
      table: tableName,
      id,
      data: updatePayload,
    });

    // 2. Update Local DB
    const local = getLocalDB();
    // @ts-expect-error dynamic key
    const list = local[tableName] as Record<string, unknown>[];
    const index = list.findIndex((item) => String(item.id) === String(id));
    if (index !== -1) {
      list[index] = { ...list[index], ...updatePayload };
      saveLocalDB(local);
      return true;
    }
    return false;
  },

  async delete(tableName: "Roles" | "Users" | "News" | "Orders", id: string): Promise<boolean> {
    // 1. Coba Apps Script
    await callAppsScript({
      action: "delete",
      table: tableName,
      id,
    });

    // 2. Delete Local DB
    const local = getLocalDB();
    // @ts-expect-error dynamic key
    const list = local[tableName] as Record<string, unknown>[];
    const initialLen = list.length;
    // @ts-expect-error dynamic key
    local[tableName] = list.filter((item) => String(item.id) !== String(id));
    if (local[tableName].length < initialLen) {
      saveLocalDB(local);
      return true;
    }
    return false;
  },
};
