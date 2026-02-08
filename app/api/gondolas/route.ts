import { db } from "@/db";
import { gondolas } from "@/db/schema";
import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";

// [READ ALL]
export async function GET() {
  try {
    const data = await db.select().from(gondolas).orderBy(desc(gondolas.createdAt));
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Gagal mengambil data gondola" }, { status: 500 });
  }
}

// [CREATE]
export async function POST(request: Request) {
  try {
    const {  code, desc } = await request.json();

    if (!code) {
      return NextResponse.json({ message: "Code gondola wajib diisi" }, { status: 400 });
    }

    await db.insert(gondolas).values({ code, desc });

    return NextResponse.json({ message: "Gondola berhasil ditambahkan" }, { status: 201 });
  } catch (error: any) {
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ message: "Nama gondola sudah ada" }, { status: 409 });
    }
    return NextResponse.json({ message: "Terjadi kesalahan server" }, { status: 500 });
  }
}