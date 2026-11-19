import { NextResponse } from "next/server";
import { db, User, Role } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const users = await db.getTable<User>("Users");
    const roles = await db.getTable<Role>("Roles");

    const roleMap = new Map(roles.map((r) => [r.id, r.name]));

    // Saring informasi sensitif: jangan pernah kirim password_hash ke client
    const sanitized = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role_id: u.role_id,
      role_name: roleMap.get(u.role_id) || "user",
      status: u.status,
      created_at: u.created_at,
    }));

    return NextResponse.json({ success: true, users: sanitized });
  } catch (error) {
    console.error("Fetch users error:", error);
    return NextResponse.json({ success: false, error: "Gagal memuat daftar pengguna" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { id, role_id, status } = await req.json();
    if (!id) return NextResponse.json({ success: false, error: "ID user wajib disertakan" }, { status: 400 });

    const users = await db.getTable<User>("Users", { id });
    if (users.length === 0) {
      return NextResponse.json({ success: false, error: "Pengguna tidak ditemukan" }, { status: 404 });
    }
    const targetUser = users[0];

    // Proteksi: Admin tidak boleh menonaktifkan dirinya sendiri
    if (id === session.id && status === "inactive") {
      return NextResponse.json(
        { success: false, error: "Anda tidak dapat menonaktifkan akun admin Anda sendiri." },
        { status: 400 }
      );
    }

    // Proteksi: Tidak boleh mengubah role atau menonaktifkan admin terakhir di sistem
    const roles = await db.getTable<Role>("Roles");
    const adminRole = roles.find((r) => r.name === "admin");
    if (adminRole && targetUser.role_id === adminRole.id) {
      const allUsers = await db.getTable<User>("Users");
      const activeAdmins = allUsers.filter((u) => u.role_id === adminRole.id && u.status === "active");

      if (activeAdmins.length <= 1 && (status === "inactive" || (role_id && role_id !== adminRole.id))) {
        return NextResponse.json(
          { success: false, error: "Tindakan ditolak: Sistem harus memiliki setidaknya satu admin aktif." },
          { status: 400 }
        );
      }
    }

    const updatePayload: Record<string, unknown> = {};
    if (role_id !== undefined) updatePayload.role_id = role_id;
    if (status !== undefined) updatePayload.status = status;

    await db.update("Users", id, updatePayload);

    return NextResponse.json({ success: true, message: "Data pengguna berhasil diperbarui" });
  } catch (error) {
    console.error("Update user error:", error);
    return NextResponse.json({ success: false, error: "Gagal memperbarui pengguna" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID user wajib disertakan" }, { status: 400 });

    // Proteksi: Admin tidak bisa menghapus dirinya sendiri
    if (id === session.id) {
      return NextResponse.json(
        { success: false, error: "Anda tidak dapat menghapus akun Anda sendiri." },
        { status: 400 }
      );
    }

    // Proteksi: Tidak boleh menghapus admin terakhir
    const users = await db.getTable<User>("Users", { id });
    if (users.length === 0) return NextResponse.json({ success: false, error: "User tidak ditemukan" }, { status: 404 });
    const targetUser = users[0];

    const roles = await db.getTable<Role>("Roles");
    const adminRole = roles.find((r) => r.name === "admin");
    if (adminRole && targetUser.role_id === adminRole.id) {
      const allUsers = await db.getTable<User>("Users");
      const activeAdmins = allUsers.filter((u) => u.role_id === adminRole.id);
      if (activeAdmins.length <= 1) {
        return NextResponse.json(
          { success: false, error: "Tindakan ditolak: Tidak dapat menghapus admin terakhir." },
          { status: 400 }
        );
      }
    }

    await db.delete("Users", id);
    return NextResponse.json({ success: true, message: "Pengguna berhasil dihapus" });
  } catch (error) {
    console.error("Delete user error:", error);
    return NextResponse.json({ success: false, error: "Gagal menghapus pengguna" }, { status: 500 });
  }
}
