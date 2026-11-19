import { NextResponse } from "next/server";
import { db, Order } from "@/lib/db";
import { getSession } from "@/lib/auth";

// GET — Ambil pesanan milik user yang sedang login
export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Anda harus login untuk melihat pesanan" },
        { status: 401 }
      );
    }

    const orders = await db.getTable<Order>("Orders", { user_id: session.id });
    // Urutkan terbaru dulu
    const sorted = orders.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return NextResponse.json({ success: true, orders: sorted });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data pesanan" },
      { status: 500 }
    );
  }
}

// POST — Buat pesanan baru
export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Anda harus login untuk membuat pesanan" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { service_type, device_brand, device_model, complaint, booking_date, whatsapp } = body;

    // Validasi
    if (!service_type || !device_brand || !device_model || !complaint || !booking_date || !whatsapp) {
      return NextResponse.json(
        { success: false, error: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    if (!/^(\+62|62|0)[0-9]{8,13}$/.test(whatsapp.replace(/\s/g, ""))) {
      return NextResponse.json(
        { success: false, error: "Format nomor WhatsApp tidak valid (contoh: 08123456789)" },
        { status: 400 }
      );
    }

    const bookingDateObj = new Date(booking_date);
    if (isNaN(bookingDateObj.getTime()) || bookingDateObj < new Date()) {
      return NextResponse.json(
        { success: false, error: "Tanggal booking harus di hari yang akan datang" },
        { status: 400 }
      );
    }

    // Hitung estimasi harga berdasarkan jenis layanan
    const priceMap: Record<string, number> = {
      "Ganti Baterai": 350000,
      "Ganti Layar": 750000,
      "Servis Berkala": 150000,
      "Perbaikan Kamera": 500000,
      "Perbaikan Charging Port": 300000,
      "Pembelian Unit Baru": 0,
      "Trade-In / Tukar Tambah": 0,
      "Konsultasi Gratis": 0,
    };

    const estimated_price = priceMap[service_type] ?? 0;

    const newOrder = await db.insert<Order>("Orders", {
      user_id: session.id,
      user_name: session.name,
      user_email: session.email,
      service_type,
      device_brand,
      device_model,
      complaint: String(complaint).slice(0, 500),
      booking_date,
      whatsapp: whatsapp.replace(/\s/g, ""),
      estimated_price,
      status: "menunggu_konfirmasi",
      admin_note: "",
    });

    return NextResponse.json(
      { success: true, order: newOrder, message: "Pesanan berhasil dibuat!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal membuat pesanan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
