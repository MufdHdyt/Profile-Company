import { NextResponse } from "next/server";
import { db, User, Role } from "@/lib/db";
import { verifyPassword, signSession, setSessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email dan password wajib diisi" },
        { status: 400 }
      );
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const users = await db.getTable<User>("Users", { email: cleanEmail });

    if (users.length === 0) {
      return NextResponse.json(
        { success: false, error: "Email atau password yang Anda masukkan salah" },
        { status: 401 }
      );
    }

    const user = users[0];

    if (user.status === "inactive") {
      return NextResponse.json(
        { success: false, error: "Akun Anda sedang dinonaktifkan oleh Administrator" },
        { status: 403 }
      );
    }

    const isMatch = await verifyPassword(password, user.password_hash);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, error: "Email atau password yang Anda masukkan salah" },
        { status: 401 }
      );
    }

    // Ambil nama role
    const roles = await db.getTable<Role>("Roles", { id: user.role_id });
    const roleName = roles[0]?.name || (user.email === "admin@gmail.com" ? "admin" : "user");

    const sessionPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: roleName,
      role_id: user.role_id,
    };

    const token = await signSession(sessionPayload);
    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      user: sessionPayload,
      message: "Login berhasil! Mengalihkan...",
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan pada server saat proses login" },
      { status: 500 }
    );
  }
}
