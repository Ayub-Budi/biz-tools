import { db } from "@/db";
import { gondolas } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// [GET SINGLE] - Mengambil satu data berdasarkan UUID
export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    // Gunakan string (UUID), jangan di-Number()
    const id = params.id;

    const data = await db.select().from(gondolas).where(eq(gondolas.id, id));

    if (data.length === 0) {
      return NextResponse.json(
        { message: "Gondola tidak ditemukan" },
        { status: 404 },
      );
    }
    return NextResponse.json(data[0]);
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

// [UPDATE] - Memperbarui data code dan desc
export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const id = params.id;
    const { code, desc } = await request.json();

    await db
      .update(gondolas)
      .set({
        code: code, // Sesuai schema: code
        desc: desc, // Sesuai schema: desc
      })
      .where(eq(gondolas.id, id));

    return NextResponse.json({ message: "Gondola berhasil diperbarui" });
  } catch (error) {
    return NextResponse.json({ message: "Gagal update data" }, { status: 500 });
  }
}

// [DELETE] - Menghapus data berdasarkan UUID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }, // Menangani params sebagai Promise
) {
  try {
    // 1. Wajib await params untuk mendapatkan ID (Solusi Next.js 15)
    const resolvedParams = await params;
    const id = resolvedParams.id;

    // Log untuk memastikan ID sampai ke backend
    console.log("Menghapus Gondola dengan ID:", id);

    if (!id) {
      return NextResponse.json(
        { message: "ID Gondola tidak ditemukan" },
        { status: 400 },
      );
    }

    // 2. Eksekusi penghapusan di database
    const result = await db.delete(gondolas).where(eq(gondolas.id, id));

    return NextResponse.json({
      message: "Gondola berhasil dihapus",
      id: id,
    });
  } catch (error: any) {
    console.error("Gagal Hapus Gondola:", error.message);

    // Cek jika error disebabkan karena relasi database (Foreign Key)
    if (error.code === "ER_ROW_IS_REFERENCED_2" || error.errno === 1451) {
      return NextResponse.json(
        {
          message:
            "Gondola gagal dihapus karena lokasi ini masih digunakan oleh barang di stok!",
        },
        { status: 409 },
      );
    }

    return NextResponse.json(
      {
        message: "Gagal menghapus data",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
