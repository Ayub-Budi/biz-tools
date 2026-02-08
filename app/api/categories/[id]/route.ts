import { db } from "@/db";
import { categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// [GET SINGLE] - Ambil satu data kategori berdasarkan UUID
export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    // Gunakan string langsung, jangan di-Number()
    const id = params.id; 
    
    const data = await db.select().from(categories).where(eq(categories.id, id));
    
    if (data.length === 0) {
      return NextResponse.json({ message: "Data tidak ditemukan" }, { status: 404 });
    }
    
    return NextResponse.json(data[0]);
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

// [UPDATE] - Memperbarui data name dan code
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id; 
    const { name, code } = await request.json();

    await db.update(categories)
      .set({ 
        name, // Sesuai kolom schema: name
        code  // Sesuai kolom schema: code
      })
      .where(eq(categories.id, id));

    return NextResponse.json({ message: "Kategori berhasil diperbarui" });
  } catch (error) {
    return NextResponse.json({ message: "Gagal mengupdate data" }, { status: 500 });
  }
}

// [DELETE] - Menghapus kategori berdasarkan UUID
export async function DELETE(
  request: Request, 
  { params }: { params: Promise<{ id: string }> } // Gunakan Promise jika pakai Next.js 15
) {
  try {
    // 1. Await params-nya dulu!
    const resolvedParams = await params;
    const id = resolvedParams.id;

    console.log("Mencoba menghapus ID:", id); // Cek di terminal apakah ID muncul

    if (!id) {
      return NextResponse.json({ message: "ID Kosong / Tidak Valid" }, { status: 400 });
    }

    // 2. Eksekusi Delete
    const result = await db.delete(categories).where(eq(categories.id, id));

    return NextResponse.json({ message: "Berhasil dihapus", id });
  } catch (error: any) {
    console.error("Error Delete:", error.message);
    return NextResponse.json({ message: "Gagal", error: error.message }, { status: 500 });
  }
}