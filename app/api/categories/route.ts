import { db } from "@/db";
import { categories } from "@/db/schema";
import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";

// [READ] - Mengambil semua kategori
export async function GET() {
  try {
    const data = await db.select().from(categories).orderBy(desc(categories.createdAt));
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Gagal mengambil data kategori" }, { status: 500 });
  }
}

// [CREATE] - Menambah kategori baru
export async function POST(request: Request) {
  try {
    const { name, code } = await request.json();

    if (!name) {
      return NextResponse.json({ message: "Nama kategori wajib diisi" }, { status: 400 });
    }

    await db.insert(categories).values({
      name,
      code,
    });

    return NextResponse.json({ message: "Kategori berhasil ditambahkan" }, { status: 201 });
  } catch (error: any) {
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ message: "Nama kategori sudah ada" }, { status: 409 });
    }
    return NextResponse.json({ message: "Terjadi kesalahan server" }, { status: 500 });
  }
}