import { db } from "@/db";
import { stok, categories, gondolas } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Ambil ID Kategori dan Gondola yang tersedia di database
    const allCats = await db.select().from(categories);
    const allGons = await db.select().from(gondolas);

    if (allCats.length === 0 || allGons.length === 0) {
      return NextResponse.json({ 
        message: "Gagal: Pastikan tabel categories dan gondolas sudah memiliki data sebelum injek stok!" 
      }, { status: 400 });
    }

    // 2. Data 15 barang beragam
    const seedData = [
      { name: "Daging Sapi Sirloin", in: 50, out: 45, exp: "2026-02-10" },
      { name: "Ayam Utuh Segar", in: 30, out: 28, exp: "2026-02-03" }, // Expired
      { name: "Ikan Salmon Fillet", in: 15, out: 12, exp: "2026-02-15" }, // Low Stock
      { name: "Bayam Organik", in: 100, out: 95, exp: "2026-02-05" }, // Low Stock
      { name: "Wortel Lokal", in: 40, out: 10, exp: "2026-03-01" },
      { name: "Kentang Dieng", in: 60, out: 58, exp: "2026-03-10" }, // Low Stock
      { name: "Susu UHT Cokelat", in: 24, out: 20, exp: "2026-08-20" },
      { name: "Keju Cheddar", in: 20, out: 19, exp: "2026-01-20" }, // Expired
      { name: "Yogurt Strawberry", in: 15, out: 5, exp: "2026-02-28" },
      { name: "Garam Beriodium", in: 50, out: 2, exp: "2027-01-01" },
      { name: "Merica Bubuk", in: 30, out: 25, exp: "2026-12-15" },
      { name: "Minyak Goreng 2L", in: 12, out: 11, exp: "2026-10-10" }, // Low Stock
      { name: "Air Mineral 600ml", in: 200, out: 150, exp: "2027-05-01" },
      { name: "Teh Celup Kotak", in: 40, out: 38, exp: "2026-01-05" }, // Expired
      { name: "Kopi Bubuk Robusta", in: 25, out: 24, exp: "2026-12-01" }, // Low Stock
    ];

    // 3. Loop untuk Insert data
    const insertPromises = seedData.map((item, index) => {
      return db.insert(stok).values({
        name: item.name,
        category_id: allCats[index % allCats.length].id, // Bergantian tiap kategori
        gondola_id: allGons[index % allGons.length].id,   // Bergantian tiap rak
        countIn: item.in,
        countOut: item.out,
        status: "Tersedia",
        expiredAt: new Date(item.exp),
      });
    });

    await Promise.all(insertPromises);

    return NextResponse.json({ 
      message: `Berhasil menginjek ${seedData.length} data stok!` 
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}