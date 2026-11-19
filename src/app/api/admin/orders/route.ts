import { NextResponse } from "next/server";
import { db, Order } from "@/lib/db";

// GET — Admin ambil semua pesanan (dengan filter opsional ?status=...)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const statusFilter = searchParams.get("status");

    let orders = await db.getTable<Order>("Orders");

    if (statusFilter) {
      orders = orders.filter((o) => o.status === statusFilter);
    }

    // Urutkan terbaru dulu
    const sorted = orders.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return NextResponse.json({ success: true, orders: sorted });
  } catch (error) {
    console.error("GET /api/admin/orders error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data pesanan" },
      { status: 500 }
    );
  }
}

// PATCH — Admin ubah status pesanan
export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, admin_note } = body;

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: "ID dan status pesanan wajib diisi" },
        { status: 400 }
      );
    }

    const validStatuses = ["menunggu_konfirmasi", "dikonfirmasi", "dalam_proses", "selesai", "dibatalkan"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: "Status tidak valid" },
        { status: 400 }
      );
    }

    const updated = await db.update("Orders", id, {
      status,
      admin_note: admin_note || "",
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Pesanan tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: "Status pesanan berhasil diperbarui" });
  } catch (error) {
    console.error("PATCH /api/admin/orders error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memperbarui status pesanan" },
      { status: 500 }
    );
  }
}

// DELETE — Admin hapus pesanan
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ success: false, error: "ID pesanan wajib diisi" }, { status: 400 });
    }

    const deleted = await db.delete("Orders", id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: "Pesanan tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Pesanan berhasil dihapus" });
  } catch (error) {
    console.error("DELETE /api/admin/orders error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus pesanan" },
      { status: 500 }
    );
  }
}
