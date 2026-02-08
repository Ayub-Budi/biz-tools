// src/db/index.ts
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema"; // Mengambil semua tabel dari schema.ts

// 1. Ambil koneksi URL dari file .env
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL tidak ditemukan di file .env");
}

// 2. Buat koneksi pool (lebih efisien daripada koneksi tunggal)
const connection = mysql.createPool(connectionString);

// 3. Inisialisasi Drizzle dengan schema agar fitur 'db.query' aktif
export const db = drizzle(connection, { schema, mode: "default" });