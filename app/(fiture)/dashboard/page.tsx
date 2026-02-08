"use client";
import { useState, useEffect } from "react";
import LabelValue from "./component/label-value";
import Card from "./component/card";
import MultipelDropdown from "@/components/multipel-dropdown";

export default function DashboardPage() {
  const [value, setValue] = useState<string[]>([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalStock: 0, expiredStock: 0, lowStock: 0 });
  const [listExpired, setListExpired] = useState([]);
  const [listLow, setListLow] = useState([]);
  const [options, setOptions] = useState([]);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Ambil data statistik dan list untuk Card saat halaman dimuat
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resCount, resExp, resLow, resStock] = await Promise.all([
          fetch("/api/dashboard/count"),
          fetch("/api/dashboard/expired"),
          fetch("/api/dashboard/low-stock"),
          fetch("/api/stok"),
        ]);

        setStats(await resCount.json());
        setListExpired(await resExp.json());
        setListLow(await resLow.json());
        
        // Mengisi pilihan dropdown dari data stok asli
        const stockData = await resStock.json();
        setOptions(stockData.map((s: any) => ({ label: s.name, value: s.id })));
      } catch (error) {
        console.error("Gagal memuat data dashboard");
      }
    };
    fetchData();
  }, []);

  // 2. Fungsi untuk memanggil Gemini AI
  const handleAnalyze = async () => {
    if (value.length === 0) return alert("Pilih minimal 1 produk");
    
    setLoading(true);
    try {
      // Mengirim ID produk yang dipilih ke API Analyze
      const res = await fetch("/api/dashboard/analyze", {
        method: "POST",
        body: JSON.stringify({ ids: value }),
      });
      const data = await res.json();
      setAnalysis(data.analysis);
    } catch (error) {
      alert("Gagal menganalisa stok");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-4 gap-3">
        <LabelValue label="Total Users" value={stats.totalUsers.toString()} />
        <LabelValue label="Total Stock" value={stats.totalStock.toString()} />
        <LabelValue label="Expired Stock" value={stats.expiredStock.toString()} />
        <LabelValue label="Low Stock" value={stats.lowStock.toString()} />
      </div>

      <div className="flex gap-4">
        {/* Menggunakan data asli dari API */}
        <Card title="Expired Stock" data={listExpired} />
        <Card title="Low Stock" data={listLow} />
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-bold">Analisa Stock</h3>
        <div className="flex gap-4 items-center justify-center">
          <MultipelDropdown
            label="Pilih Produk"
            options={options}
            placeholder="pilih max 10"
            value={value}
            onChange={setValue}
            maxSelect={10}
          />
          <button 
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-blue-500 text-white rounded-full overflow-hidden relative p-1 cursor-pointer h-fit min-w-24"
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full aspect-square animate-spin bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700"></div>
            <div className="relative w-full h-full bg-black rounded-full p-2">
              {loading ? "..." : "Analisa"}
            </div>
          </button>
        </div>

        {/* Menampilkan Hasil Analisa AI */}
        {analysis && (
          <div className="border-2 border-blue-500 rounded-xl p-3 bg-blue-50/10">
            <p className="font-semibold text-lg text-blue-600 flex items-center gap-2">
              ✨ Hasil Analisa Gemini AI
            </p>
            <p className="whitespace-pre-wrap mt-2 text-gray-700 leading-relaxed">
              {analysis}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}