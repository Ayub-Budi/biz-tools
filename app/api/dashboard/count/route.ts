import { db } from "@/db";
import { users, stok } from "@/db/schema";
import { sql, and, lt, gt } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // 1. Hitung Total Users
    const [userCount] = await db.select({ value: sql<number>`count(*)` }).from(users);

    // 2. Hitung Total Item Stock (Menjumlahkan countIn - countOut)
    const [stockStats] = await db.select({
      totalItems: sql<number>`sum(count_in - count_out)`,
      totalRows: sql<number>`count(*)`
    }).from(stok);

    // 3. Hitung Expired Stock (Tanggal expired < hari ini)
    const today = new Date();
    const [expiredCount] = await db.select({ value: sql<number>`count(*)` })
      .from(stok)
      .where(lt(stok.expiredAt, today));

    // 4. Hitung Low Stock (Stok tipis, misal sisa di bawah 10 unit)
    const [lowStockCount] = await db.select({ value: sql<number>`count(*)` })
      .from(stok)
      .where(
        and(
          sql`(count_in - count_out) < 10`,
          sql`(count_in - count_out) > 0`
        )
      );

    return NextResponse.json({
      totalUsers: userCount.value || 0,
      totalStock: stockStats.totalItems || 0,
      expiredStock: expiredCount.value || 0,
      lowStock: lowStockCount.value || 0,
    });
  } catch (error: any) {
    console.error("Dashboard API Error:", error.message);
    return NextResponse.json({ message: "Gagal memuat data dashboard" }, { status: 500 });
  }
}