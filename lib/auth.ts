// src/lib/auth.ts
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

// 1. Ambil secret key dari .env
const secretKey = process.env.JWT_SECRET || "rahasia_super_aman_123";
const key = new TextEncoder().encode(secretKey);

/**
 * Fungsi untuk mengenkripsi data user menjadi token JWT
 */
export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h") // Token berlaku selama 2 jam
    .sign(key);
}

/**
 * Fungsi untuk membaca dan memverifikasi isi token JWT
 */
export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ["HS256"],
  });
  return payload;
}

/**
 * Fungsi untuk mengecek session yang sedang aktif
 */
export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  if (!session) return null;
  return await decrypt(session);
}

/**
 * Fungsi untuk menghapus session (Logout)
 */
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.set("session", "", { expires: new Date(0), path: "/" });
}