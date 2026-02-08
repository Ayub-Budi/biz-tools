"use client";

import { useState } from "react";
import Button from "@/components/button";
import Input from "@/components/input";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();
  
  // State untuk menyimpan input user
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // Mencegah refresh halaman
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Jika login berhasil, pindah ke dashboard
        router.push("/dashboard");
        router.refresh(); // Segarkan route agar middleware membaca cookie baru
      } else {
        // Tampilkan pesan error dari API
        setError(data.message || "Login gagal, silakan coba lagi.");
      }
    } catch (err) {
      setError("Terjadi kesalahan koneksi ke server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen p-5 bg-gray-200 gap-3">
      <div className="flex-1 bg-white rounded-lg shadow-md p-6 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        
        <form onSubmit={handleLogin} className="space-y-4 max-w-100 w-full">
          {/* Tampilkan error jika ada */}
          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm text-center">
              {error}
            </div>
          )}

          <Input 
            label="Username" 
            type="text" 
            placeholder="Masukkan username Anda"
            value={username}
            onChange={(e: any) => setUsername(e.target.value)} 
          />
          
          <Input
            label="Password"
            type="password"
            placeholder="Masukkan password Anda"
            value={password}
            onChange={(e: any) => setPassword(e.target.value)}
          />

          <Button 
            submit 
            type="primary" 
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}