import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

// PUT: Update Data User
export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const body = await request.json();
    const { id } = params;

    // Jika user mengganti password, kita hash ulang
    if (body.password) {
      body.password = await bcrypt.hash(body.password, 10);
    }

    await db.update(users).set(body).where(eq(users.id, id));

    return NextResponse.json({ message: "User berhasil diupdate" });
  } catch (error) {
    return NextResponse.json({ message: "Gagal update user" }, { status: 500 });
  }
}

// DELETE: Hapus User
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }, // Gunakan Promise untuk Next.js 15
) {
  try {
    // 1. WAJIB: Await params sebelum mengambil id
    const { id } = await params;

    // Debugging: Cek di terminal apakah ID sudah muncul
    console.log("Menghapus User ID:", id);

    if (!id) {
      return NextResponse.json(
        { message: "ID User tidak ditemukan" },
        { status: 400 },
      );
    }

    // 2. Eksekusi penghapusan
    await db.delete(users).where(eq(users.id, id));

    return NextResponse.json({ message: "User berhasil dihapus", id });
  } catch (error: any) {
    console.error("Error Delete User:", error.message);

    // Proteksi jika user terkait dengan data history atau stok
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return NextResponse.json(
        {
          message:
            "User tidak bisa dihapus karena masih terkait dengan data transaksi/history!",
        },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "Gagal menghapus user" },
      { status: 500 },
    );
  }
}
