import { NextResponse } from "next/server";
import { db, Role } from "@/lib/db";

export async function GET() {
  try {
    const roles = await db.getTable<Role>("Roles");
    return NextResponse.json({ success: true, roles });
  } catch (error) {
    console.error("Fetch roles error:", error);
    return NextResponse.json({ success: false, error: "Gagal memuat daftar role" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, description, permissions } = await req.json();

    if (!name) {
      return NextResponse.json({ success: false, error: "Nama role wajib diisi" }, { status: 400 });
    }

    const cleanName = String(name).trim().toLowerCase();
    const existing = await db.getTable<Role>("Roles", { name: cleanName });
    if (existing.length > 0) {
      return NextResponse.json({ success: false, error: "Role dengan nama tersebut sudah ada" }, { status: 400 });
    }

    const newRole = await db.insert<Role>("Roles", {
      name: cleanName,
      description: description || "",
      permissions: permissions || "read",
      is_system: false,
    });

    return NextResponse.json({ success: true, role: newRole, message: "Role baru berhasil ditambahkan" });
  } catch (error) {
    console.error("Create role error:", error);
    return NextResponse.json({ success: false, error: "Gagal membuat role baru" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID role wajib disertakan" }, { status: 400 });

    const roles = await db.getTable<Role>("Roles", { id });
    if (roles.length === 0) return NextResponse.json({ success: false, error: "Role tidak ditemukan" }, { status: 404 });

    const role = roles[0];
    if (role.is_system === true || String(role.is_system) === "true") {
      return NextResponse.json(
        { success: false, error: "Role sistem bawaan (admin/user) tidak dapat dihapus." },
        { status: 400 }
      );
    }

    await db.delete("Roles", id);
    return NextResponse.json({ success: true, message: "Role berhasil dihapus" });
  } catch (error) {
    console.error("Delete role error:", error);
    return NextResponse.json({ success: false, error: "Gagal menghapus role" }, { status: 500 });
  }
}
