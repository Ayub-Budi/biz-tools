import { db } from "@/db";
import { stok, categories, gondolas } from "@/db/schema";
import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";

// [READ] - Mengambil data stok dengan Join ke Kategori dan Gondola
export async function GET() {
  try {
    const data = await db.select({
      id: stok.id,
      name: stok.name,
      countIn: stok.countIn,
      countOut: stok.countOut,
      image: stok.image,
      status: stok.status,
      expiredAt: stok.expiredAt,
      categoryName: categories.name, // Ambil nama kategori
      gondolaCode: gondolas.code,    // Ambil kode gondola
    })
    .from(stok)
    .leftJoin(categories, eq(stok.category_id, categories.id))
    .leftJoin(gondolas, eq(stok.gondola_id, gondolas.id))
    .orderBy(desc(stok.createdAt));

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Gagal mengambil data stok" }, { status: 500 });
  }
}

// [CREATE] - Menambah stok baru menggunakan ID relasi
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category_id, gondola_id, countIn, expiredAt, image } = body;

    if (!name || !category_id || !gondola_id) {
      return NextResponse.json({ message: "Nama, Kategori, dan Gondola wajib diisi" }, { status: 400 });
    }

    await db.insert(stok).values({
      name,
      category_id,
      gondola_id,
      countIn: parseInt(countIn) || 0,
      countOut: 0,
      image: image || null,
      status: "Tersedia",
      expiredAt: expiredAt ? new Date(expiredAt) : null,
    });

    return NextResponse.json({ message: "Stok berhasil ditambahkan" }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: "Gagal simpan stok", error: error.message }, { status: 500 });
  }
}