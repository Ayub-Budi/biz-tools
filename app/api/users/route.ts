import { db } from "@/db";
import { users } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { eq, or } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    // 1. Ambil data dari body request
    const body = await request.json();
    const { name, username, email, password, role, foto_profile } = body;

    // 2. Validasi input sederhana
    if (!username || !password || !email) {
      return NextResponse.json(
        { message: "Data tidak lengkap! Username, Email, dan Password wajib diisi." },
        { status: 400 }
      );
    }

    // 3. Cek apakah username atau email sudah ada di database
    const existingUser = await db.query.users.findFirst({
      where: or(eq(users.username, username), eq(users.email, email)),
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Username atau Email sudah digunakan." },
        { status: 409 }
      );
    }

    // 4. Hash password (Keamanan wajib)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 5. Simpan ke database MySQL
    await db.insert(users).values({
      name,
      username,
      email,
      password: hashedPassword,
      role: role || "staff", // Default ke staff jika tidak diisi
      foto_profile: foto_profile || null, // Link URL dari API upload global Anda
    });

    return NextResponse.json(
      { message: "User berhasil dibuat!" },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("API_USERS_ERROR:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan internal server." },
      { status: 500 }
    );
  }
}

// GET: Mengambil semua daftar user
export async function GET() {
  try {
    const allUsers = await db.query.users.findMany({
      orderBy: [desc(users.createdAt)],
      // Jangan kirim password ke frontend demi keamanan
      columns: {
        password: false,
      },
    });
    return NextResponse.json(allUsers);
  } catch (error) {
    return NextResponse.json({ message: "Gagal mengambil data" }, { status: 500 });
  }
}

// POST: (Sudah kita buat sebelumnya untuk Tambah User)