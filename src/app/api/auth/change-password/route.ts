import { NextResponse } from "next/server";
import { getSession, verifyPassword, hashPassword } from "@/lib/auth";
import { db, User } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { currentPassword, newPassword } = await req.json();

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { success: false, error: "Password lama dan password baru wajib diisi" },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password baru minimal 6 karakter" },
        { status: 400 }
      );
    }

    const users = await db.getTable<User>("Users", { id: session.id });
    if (users.length === 0) {
      return NextResponse.json({ success: false, error: "User tidak ditemukan" }, { status: 404 });
    }

    const user = users[0];
    const isCurrentValid = await verifyPassword(currentPassword, user.password_hash);
    if (!isCurrentValid) {
      return NextResponse.json(
        { success: false, error: "Password lama yang Anda masukkan salah" },
        { status: 400 }
      );
    }

    const newHashed = await hashPassword(newPassword);
    await db.update("Users", user.id, { password_hash: newHashed });

    return NextResponse.json({
      success: true,
      message: "Password berhasil diperbarui dengan aman!",
    });
  } catch (error) {
    console.error("Change password error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengganti password" },
      { status: 500 }
    );
  }
}
