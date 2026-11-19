import { NextResponse } from "next/server";
import { db, User, Role } from "@/lib/db";
import { hashPassword, signSession, setSessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Semua kolom (nama, email, password) wajib diisi" },
        { status: 400 }
      );
    }

    const cleanEmail = String(email).trim().toLowerCase();

    // Validasi format email sederhana
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Format email tidak valid" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password minimal harus 6 karakter" },
        { status: 400 }
      );
    }

    // Periksa apakah email sudah terdaftar
    const existing = await db.getTable<User>("Users", { email: cleanEmail });
    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, error: "Email sudah terdaftar. Silakan gunakan email lain atau login." },
        { status: 400 }
      );
    }

    // Role default untuk registrasi adalah 'user'
    const roles = await db.getTable<Role>("Roles", { name: "user" });
    const userRoleId = roles[0]?.id || "role-user-id";

    // Hash password sebelum disimpan
    const hashedPassword = await hashPassword(password);

    const newUser = await db.insert<User>("Users", {
      name: String(name).trim(),
      email: cleanEmail,
      password_hash: hashedPassword,
      role_id: userRoleId,
      status: "active",
    });

    const sessionPayload = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: "user",
      role_id: userRoleId,
    };

    const token = await signSession(sessionPayload);
    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      user: sessionPayload,
      message: "Registrasi akun berhasil!",
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan pada server saat registrasi" },
      { status: 500 }
    );
  }
}
