"use client";

import { useState } from "react";

export interface FileInputProps {
  onChange?: (url: string) => void;
  label?: string;
}

export default function FileInput({ onChange, label }: FileInputProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // 1. Tampilkan preview lokal dan set state file
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setUploading(true);

    // 2. Siapkan Data untuk API Global
    const formData = new FormData();
    formData.append("file", selectedFile);
    // Tidak perlu 'folder' karena API sekarang sudah fix ke folder global

    try {
      // 3. Proses Upload
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data.url) {
        // 4. Kirim URL link (string) hasil upload ke Parent
        onChange?.(data.url);
      } else {
        alert("Gagal mengunggah file!");
      }
    } catch (error) {
      console.error("Error upload:", error);
      alert("Terjadi kesalahan koneksi saat mengunggah.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="block text-gray-700 font-bold mb-1">{label}</label>

      {/* Pratinjau Gambar */}
      {preview && (
        <div className="mb-2 w-32 h-32 relative border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
          <img
            src={preview}
            alt="Preview"
            className="object-cover w-full h-full"
          />
          {uploading && (
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
              <span className="text-[10px] font-bold animate-pulse">
                UPLOADING...
              </span>
            </div>
          )}
        </div>
      )}

      {/* Input File */}
      <input
        type="file"
        onChange={handleFileChange}
        accept="image/*"
        className="block w-full text-sm text-gray-500 
          file:mr-4 file:py-2 file:px-4 
          file:rounded-full file:border-0 
          file:text-sm file:font-semibold 
          file:bg-blue-50 file:text-blue-700 
          hover:file:bg-blue-100 cursor-pointer"
      />

      {/* Info File setelah Berhasil */}
      {file && !uploading && (
        <div className="flex flex-col text-[10px] text-green-600 font-medium">
          <p className="truncate max-w-[200px]">
            ✓ {file.name} berhasil diunggah
          </p>
        </div>
      )}
    </div>
  );
}
