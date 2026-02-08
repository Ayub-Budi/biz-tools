import { db } from "@/db";
import { users } from "@/db/schema";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Hash password-nya dulu
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // 2. Masukkan ke database
    await db.insert(users).values({
      name: "Administrator",
      username: "admin",
      email: "admin@mail.com",
      password: hashedPassword,
      role: "admin",
    });

    return NextResponse.json({ message: "User Admin berhasil dibuat!" });
  } catch (error) {
    return NextResponse.json({ error: "Gagal membuat user atau user sudah ada" }, { status: 500 });
  }
}