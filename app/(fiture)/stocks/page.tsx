"use client";
import Button from "@/components/button";
import Card from "./components/card";
import { useState, useEffect } from "react";
import Modal from "@/components/partial/modal";
import Input from "@/components/input";
import FileInput from "@/components/file-input";
import Camera from "@/components/partial/camera";
import Icon from "@/components/partial/icon";
import Dropdown from "@/components/dropdown";

export default function StokPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [gondolas, setGondolas] = useState<any[]>([]);
  
  const [showModalAdd, setShowModalAdd] = useState(false);
  const [showSuggest, setShowSuggest] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isMagicLoading, setIsMagicLoading] = useState(false); // State untuk loading AI

  const [form, setForm] = useState({
    name: "",
    category_id: "",
    gondola_id: "",
    countIn: "0",
    expiredAt: "",
    image: "",
  });

  // 1. Ambil data dari API
  const fetchData = async () => {
    try {
      const [resStock, resCat, resGon] = await Promise.all([
        fetch("/api/stok"),
        fetch("/api/categories"),
        fetch("/api/gondolas"),
      ]);
      
      const dataStock = await resStock.json();
      setStocks(Array.isArray(dataStock) ? dataStock : []);
      
      const dataCat = await resCat.json();
      setCategories(Array.isArray(dataCat) ? dataCat.map((c: any) => ({ label: c.name, value: c.id })) : []);
      
      const dataGon = await resGon.json();
      setGondolas(Array.isArray(dataGon) ? dataGon.map((g: any) => ({ label: g.code, value: g.id })) : []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- FUNGSI SUGGEST MAGIC (MANUAL) ---
  const handleManualMagic = async () => {
    if (!form.image) {
      alert("Harap upload foto terlebih dahulu sebelum menekan Suggest Stock");
      return;
    }

    setIsMagicLoading(true);
    try {
      const res = await fetch("/api/stok/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath: form.image }),
      });

      if (!res.ok) throw new Error("Gagal menganalisa");

      const result = await res.json();

      // Isi form otomatis berdasarkan hasil analisa Gemini
      setForm((prev) => ({
        ...prev,
        name: result.name || prev.name,
        category_id: result.category_id || prev.category_id,
      }));
    } catch (error) {
      console.error("Magic Error:", error);
      alert("Gagal menganalisa gambar.");
    } finally {
      setIsMagicLoading(false);
    }
  };

  // 2. Simpan Data ke Database
  const handleSubmit = async () => {
    if (!form.name || !form.category_id || !form.gondola_id) {
      alert("Harap isi Nama, Kategori, dan Nomor Rak");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/stok", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        await fetchData(); 
        setShowModalAdd(false);
        setForm({ name: "", category_id: "", gondola_id: "", countIn: "0", expiredAt: "", image: "" });
      } else {
        const errorRes = await res.json();
        alert(errorRes.message || "Gagal menambah stok");
      }
    } catch (error) {
      alert("Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Daftar Stock</h2>
          <p>Ini adalah halaman daftar stock.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button type="primary" onClick={() => setShowModalAdd(true)}>
            Tambah Stock
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {stocks.length > 0 ? (
          stocks.map((stock: any) => (
            <Card key={stock.id} stock={stock} />
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500 py-10">Belum ada data stok.</p>
        )}
      </div>

      <Modal
        title="tambah stok"
        isOpen={showModalAdd}
        onClose={() => setShowModalAdd(false)}
      >
        <div className="flex flex-col gap-3">
          <Input
            label="Nama Stock"
            value={form.name}
            placeholder="Nama Stock"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          
          <Dropdown
            label="Category Stock"
            options={categories}
            value={form.category_id}
            placeholder="Category Stock"
            onChange={(value) => setForm((prev) => ({ ...prev, category_id: value }))}
          />

          <Dropdown
            label="Nomor Rak"
            options={gondolas}
            value={form.gondola_id}
            placeholder="Nomor Rak"
            onChange={(value) => setForm((prev) => ({ ...prev, gondola_id: value }))}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Jumlah Masuk"
              type="number"
              value={form.countIn}
              onChange={(e) => setForm({ ...form, countIn: e.target.value })}
            />
            <Input
              label="Tanggal Kadaluarsa"
              type="date"
              value={form.expiredAt}
              onChange={(e) => setForm({ ...form, expiredAt: e.target.value })}
            />
          </div>

          <FileInput
            label="Upload Dokumen"
            onChange={(url) => setForm((prev) => ({ ...prev, image: url }))}
          />

          {/* Tombol Suggest - Tampilan Tetap Sesuai Desain Anda */}
          <button
            type="button"
            className="bg-blue-500 text-white rounded-full overflow-hidden relative p-1 cursor-pointer disabled:opacity-70"
            onClick={handleManualMagic}
            disabled={isMagicLoading}
          >
            {/* Animasi spin hanya jalan saat loading */}
            <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full aspect-square bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700 ${isMagicLoading ? 'animate-spin' : 'hidden'}`}></div>
            <div className="relative w-full h-full bg-black rounded-full p-2 text-center text-xs font-bold uppercase">
              {isMagicLoading ? "Menganalisa..." : "suggest stock ✨"}
            </div>
          </button>

          <Button onClick={handleSubmit} disabled={loading || isMagicLoading} type="primary" className="w-full">
            {loading ? "Saving..." : "Tambah Stock"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}