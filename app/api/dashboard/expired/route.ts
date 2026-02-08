import { db } from "@/db";
import { stok, gondolas } from "@/db/schema";
import { eq, lt, asc, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const now = new Date();
    const data = await db.select({
      name: stok.name,
      qty: sql<number>`(count_in - count_out)`,
      gondola: gondolas.code
    })
    .from(stok)
    .leftJoin(gondolas, eq(stok.gondola_id, gondolas.id))
    .where(lt(stok.expiredAt, now))
    .orderBy(asc(stok.expiredAt)) // Urutkan dari yang paling lama expired
    .limit(5);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Error fetch expired" }, { status: 500 });
  }
}