import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    // Kita bisa kirim folder tujuan via formData, contoh: "users" atau "stok"
    const folder = (formData.get("folder") as string) || "others";

    if (!file) {
      return NextResponse.json({ error: "File tidak ditemukan" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploadDir = path.join(process.cwd(), "public/uploads", folder);
    await mkdir(uploadDir, { recursive: true });
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
    const filePath = path.join(uploadDir, filename);

    await writeFile(filePath, buffer);
    return NextResponse.json({ 
      url: `/uploads/${folder}/${filename}` 
    });

  } catch (error) {
    return NextResponse.json({ error: "Gagal upload file" }, { status: 500 });
  }
}