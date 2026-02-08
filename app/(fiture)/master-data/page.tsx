"use client";
import { useState, useEffect } from "react";
import Button from "@/components/button";
import Icon from "@/components/partial/icon";
import Modal from "@/components/partial/modal";
import Input from "@/components/input";

// Komponen Card dengan fungsi onDelete
const Card = ({ id, name, desc, onDelete }: { id: string, name: string; desc: string, onDelete: (id: string) => void }) => {
  return (
    <div className="bg-blue-50 p-4 rounded-lg shadow-md relative group border border-blue-100 hover:border-blue-300 transition-all">
      <button 
        onClick={() => onDelete(id)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded"
      >
        <Icon name="Trash2" className="w-5 h-5 text-red-500" />
      </button>
      <h3 className="text-lg font-bold pr-6 text-blue-900">{name}</h3>
      <p className="text-gray-500 text-sm italic">{desc || "Tanpa deskripsi"}</p>
    </div>
  );
};

export default function MasterDataPage() {
  // States untuk data dari API
  const [categories, setCategories] = useState<any[]>([]);
  const [gondolas, setGondolas] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // States untuk modal
  const [showModalAddCategory, setShowModalAddCategory] = useState(false);
  const [showModalAddGondola, setShowModalAddGondola] = useState(false);

  // 1. Fungsi Fetch Data dari Backend
  const fetchData = async () => {
    try {
      const [resCat, resGon] = await Promise.all([
        fetch("/api/categories"),
        fetch("/api/gondolas")
      ]);
      const dataCat = await resCat.json();
      const dataGon = await resGon.json();
      
      setCategories(Array.isArray(dataCat) ? dataCat : []);
      setGondolas(Array.isArray(dataGon) ? dataGon : []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 2. Fungsi Simpan (POST) - Perbaikan pada referensi form
  const handleSave = async (e: React.FormEvent<HTMLFormElement>, url: string, closeModal: () => void) => {
    e.preventDefault();
    
    // Simpan referensi form agar tidak hilang setelah await (Solusi Error Reset Null)
    const formElement = e.currentTarget; 
    const formData = new FormData(formElement);
    const payload = Object.fromEntries(formData.entries());

    setLoading(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchData(); // Refresh data terbaru
        formElement.reset(); // Reset form aman di sini
        closeModal(); // Tutup modal
      } else {
        const errData = await res.json();
        alert(errData.message || "Gagal menyimpan data");
      }
    } catch (error) {
      alert("Terjadi kesalahan koneksi ke server");
    } finally {
      setLoading(false);
    }
  };

  // 3. Fungsi Hapus (DELETE)
  const handleDelete = async (apiUrl: string, id: string) => {
    if (!confirm("Hapus data ini? Tindakan ini tidak bisa dibatalkan.")) return;
    
    try {
      const res = await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchData();
      } else {
        const err = await res.json();
        alert(err.message || "Gagal menghapus data. Data mungkin terikat dengan stok.");
      }
    } catch (error) {
      alert("Kesalahan saat menghubungi server.");
    }
  };

  return (
    <div className="flex flex-col gap-8 p-6">
      
      {/* SECTION KATEGORI */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Daftar Kategori</h2>
            <p className="text-sm text-gray-500">Kelola kategori barang untuk stok.</p>
          </div>
          <Button type="primary" onClick={() => setShowModalAddCategory(true)}>
            + Tambah Kategori
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat: any) => (
            <Card 
              key={cat.id} 
              id={cat.id} 
              name={cat.name} 
              desc={cat.code} 
              onDelete={(id) => handleDelete("/api/categories", id)} 
            />
          ))}
          {categories.length === 0 && <p className="text-gray-400 text-sm italic">Belum ada kategori.</p>}
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* SECTION GONDOLA */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Daftar Gondola / Rak</h2>
            <p className="text-sm text-gray-500">Lokasi penyimpanan fisik di gudang.</p>
          </div>
          <Button type="primary" onClick={() => setShowModalAddGondola(true)}>
            + Tambah Gondola
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {gondolas.map((gon: any) => (
            <Card 
              key={gon.id} 
              id={gon.id} 
              name={gon.code} 
              desc={gon.desc} 
              onDelete={(id) => handleDelete("/api/gondolas", id)} 
            />
          ))}
          {gondolas.length === 0 && <p className="text-gray-400 text-sm italic">Belum ada gondola.</p>}
        </div>
      </div>

      {/* MODAL TAMBAH KATEGORI */}
      <Modal isOpen={showModalAddCategory} onClose={() => setShowModalAddCategory(false)} title="Tambah Kategori">
        <form onSubmit={(e) => handleSave(e, "/api/categories", () => setShowModalAddCategory(false))} className="flex flex-col gap-4 p-2">
          <Input label="Nama Kategori" name="name" placeholder="Misal: Elektronik" required />
          <Input label="Kode Kategori" name="code" placeholder="Misal: ELK" />
          <Button submit type="primary" className="w-full" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan Kategori"}
          </Button>
        </form>
      </Modal>

      {/* MODAL TAMBAH GONDOLA */}
      <Modal isOpen={showModalAddGondola} onClose={() => setShowModalAddGondola(false)} title="Tambah Gondola/Rak">
        <form onSubmit={(e) => handleSave(e, "/api/gondolas", () => setShowModalAddGondola(false))} className="flex flex-col gap-4 p-2">
          <Input label="Kode Gondola (Rak)" name="code" placeholder="Misal: A-01" required />
          <Input label="Deskripsi / Area" name="desc" placeholder="Misal: Lantai 2" />
          <Button submit type="primary" className="w-full" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan Gondola"}
          </Button>
        </form>
      </Modal>

    </div>
  );
}