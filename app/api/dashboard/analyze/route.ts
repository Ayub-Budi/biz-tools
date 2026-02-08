import { db } from "@/db";
import { stok, categories } from "@/db/schema";
import { eq, sql, inArray } from "drizzle-orm";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey!);

export async function POST(req: Request) {
  try {
    // 1. Ambil data ID dari body request
    const body = await req.json();
    const { ids } = body; // Mengharapkan array ID dari MultipelDropdown

    if (!ids || ids.length === 0) {
      return NextResponse.json({ error: "Pilih produk terlebih dahulu" }, { status: 400 });
    }

    // 2. Ambil data stok berdasarkan ID yang dipilih (Max 10)
    const selectedStocks = await db.select({
      name: stok.name,
      category: categories.name,
      countIn: stok.countIn,
      countOut: stok.countOut,
      qty: sql<number>`(${stok.countIn} - ${stok.countOut})`,
      expiredAt: stok.expiredAt,
    })
    .from(stok)
    .leftJoin(categories, eq(stok.category_id, categories.id))
    .where(inArray(stok.id, ids.slice(0, 10))); // Batasi maksimal 10 data

    // 3. Format data untuk AI
    const stockListString = selectedStocks.map(item => 
      `- ${item.name} (${item.category}): Masuk: ${item.countIn}, Keluar: ${item.countOut}, Sisa: ${item.qty}, Expired: ${item.expiredAt || 'N/A'}`
    ).join("\n");

    // 4. Panggil Gemini (Teks Narasi/Markdown)
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
    
    const prompt = `
      Anda adalah asisten ahli manajemen logistik. Berikut adalah data stok terpilih:
      ${stockListString}
      
      Berikan analisa singkat dalam Bahasa Indonesia mengenai:
      1. Masalah potensial (stok menipis atau mendekati expired).
      2. Saran tindakan (restock atau promo).
      3. Analisa strategis berdasarkan perbandingan barang masuk dan keluar.
      
      Ketentuan:
      - Jika countOut mendekati countIn, sarankan restock banyak.
      - Jika countOut sangat rendah dibanding countIn, sarankan promo.
      - Output harus singkat, padat, dan berupa teks Markdown (bukan JSON).
      - jangan buat tabel berisi paragraf dan point-point.

      contoh Output:
      Analisa Manajemen Logistik Stok Terpilih
      1. Masalah Potensial : isi analysis
      2. Saran Tindakan :  isi analysis
      3. Analisa Strategis (Perbandingan Masuk vs. Keluar) : isi analysis
    `;      

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    return NextResponse.json({ 
      analysis: response.text(),
      dataAnalyzed: selectedStocks.length 
    });

  } catch (error: any) {
    console.error("Analyze Error:", error);
    return NextResponse.json({ error: "Gagal menganalisa" }, { status: 500 });
  }
}