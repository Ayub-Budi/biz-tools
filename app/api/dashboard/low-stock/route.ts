import { db } from "@/db";
import { stok, gondolas } from "@/db/schema";
import { eq, and, sql, asc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await db.select({
      name: stok.name,
      qty: sql<number>`(count_in - count_out)`,
      gondola: gondolas.code
    })
    .from(stok)
    .leftJoin(gondolas, eq(stok.gondola_id, gondolas.id))
    .where(
      and(
        sql`(count_in - count_out) <= 10`,
        sql`(count_in - count_out) > 0`
      )
    )
    .orderBy(asc(sql`(count_in - count_out)`)) // Urutkan dari stok terdikit
    .limit(5);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Error fetch low stock" }, { status: 500 });
  }
}