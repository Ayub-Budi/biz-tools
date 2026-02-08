// app/api/stok/suggest/route.ts
import { db } from "@/db";
import { categories } from "@/db/schema";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey!);

export async function POST(req: Request) {
  try {
    const { filePath } = await req.json();
    if (!filePath)
      return NextResponse.json({ error: "Path kosong" }, { status: 400 });

    const absolutePath = path.join(process.cwd(), "public", filePath);
    if (!fs.existsSync(absolutePath)) {
      return NextResponse.json(
        { error: "File tidak ditemukan" },
        { status: 404 },
      );
    }

    const fileBuffer = fs.readFileSync(absolutePath);
    const base64Data = fileBuffer.toString("base64");

    const dbCategories = await db.select().from(categories);
    const categoryRef = dbCategories
      .map((c) => `- ${c.name} (ID: ${c.id})`)
      .join("\n");

    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
    });

    const prompt = `Analisa gambar produk ini. Berikan JSON: { "name": "nama produk", "category_id": "ID dari daftar" }. 
                   Pilih ID yang paling cocok dari daftar ini: \n${categoryRef}`;


    const result = await model.generateContent([
      prompt, 
      {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg",
        },
      },
    ]);

    const response = await result.response;
    const responseText = response
      .text()
      .replace(/```json|```/g, "")
      .trim();

    return NextResponse.json(JSON.parse(responseText));
  } catch (error: any) {
    console.error("API Error Detail:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
