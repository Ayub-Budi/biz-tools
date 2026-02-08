import { db } from "@/db";
import { stok } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// [UPDATE] - Memperbarui data stok berdasarkan UUID
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, category_id, gondola_id, countIn, countOut, expiredAt, status, image } = body;

    await db.update(stok)
      .set({
        name,
        category_id,
        gondola_id,
        countIn: parseInt(countIn),
        countOut: parseInt(countOut),
        expiredAt: expiredAt ? new Date(expiredAt) : null,
        image: image || null,
        status: status || "Tersedia"
      })
      .where(eq(stok.id, id));

    return NextResponse.json({ message: "Data stok berhasil diperbarui" });
  } catch (error: any) {
    return NextResponse.json({ message: "Gagal update stok" }, { status: 500 });
  }
}

// [DELETE] - Menghapus data stok
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    if (!id) return NextResponse.json({ message: "ID tidak ditemukan" }, { status: 400 });

    await db.delete(stok).where(eq(stok.id, id));
    
    return NextResponse.json({ message: "Stok berhasil dihapus" });
  } catch (error: any) {
    return NextResponse.json({ message: "Gagal menghapus stok" }, { status: 500 });
  }
}