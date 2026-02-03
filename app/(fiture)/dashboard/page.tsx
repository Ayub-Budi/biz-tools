"use client";
import { useState } from "react";
import LabelValue from "./component/label-value";
import Card from "./component/card";
import MultipelDropdown from "@/components/multipel-dropdown";
export default function DashboardPage() {
  const [value, setValue] = useState<string[]>([]);
  const expiredStock = [
    { name: "Ayam", quantity: 10, no_gondola: "A.01" },
    { name: "Daging", quantity: 5, no_gondola: "A.02" },
    { name: "Gula", quantity: 8, no_gondola: "A.03" },
    { name: "Kopi", quantity: 12, no_gondola: "A.04" },
    { name: "Teh", quantity: 15, no_gondola: "A.05" },
  ];

  const lowStock = [
    { name: "Telur", quantity: 3, no_gondola: "B.01" },
    { name: "Bawang", quantity: 5, no_gondola: "B.02" },
    { name: "Kentang", quantity: 2, no_gondola: "B.03" },
    { name: "Kacang", quantity: 4, no_gondola: "B.04" },
    { name: "Tempe", quantity: 1, no_gondola: "B.05" },
  ];

  const option = [
    { label: "Ayam", value: "001" },
    { label: "Daging", value: "002" },
    { label: "Gula", value: "003" },
    { label: "Kopi", value: "004" },
    { label: "Teh", value: "005" },
    { label: "Telur", value: "006" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-4 gap-3">
        <LabelValue label="Total Users" value="10" />
        <LabelValue label="Total Stock" value="100" />
        <LabelValue label="Expired Stock" value="10" />
        <LabelValue label="Low Stock" value="5" />
      </div>

      <div className="flex gap-4">
        <Card title="Expired Stock" data={expiredStock} />
        <Card title="Low Stock" data={lowStock} />
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-bold">Analisa Stock</h3>
        <div className="flex gap-4 items-center justify-center">
          <MultipelDropdown
            label="Pilih Produk"
            options={option}
            placeholder="pilih max 10"
            value={value}
            onChange={setValue}
            maxSelect={10}
          />
          <button className="bg-blue-500 text-white rounded-full overflow-hidden relative p-1 cursor-pointer h-fit">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full aspect-square animate-spin bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700"></div>
            <div className="relative w-full h-full bg-black rounded-full p-2">
              Analisa
            </div>
          </button>
        </div>
        {/* <div className="border-2 border-blue-500 rounded-xl p-3">
          <p className="font-semibold text-lg">Hasil analisa</p>
          <p>
            Berdasarkan hasil analisa stok, produk Ayam, Daging, dan Gula
            memiliki tingkat permintaan yang tinggi serta perputaran stok yang
            cepat dan konsisten, sehingga diperlukan penambahan stok untuk
            mencegah terjadinya kekosongan dan menjaga kelancaran operasional.
            Sementara itu, produk Kopi dan Teh menunjukkan tingkat konsumsi yang
            relatif rendah dengan stok yang masih mencukupi, sehingga disarankan
            untuk mengurangi jumlah pengadaan sementara guna menghindari
            penumpukan dan meningkatkan efisiensi penyimpanan. Adapun produk
            Telur berada dalam kondisi stok yang seimbang antara persediaan dan
            pemakaian, sehingga tidak memerlukan penyesuaian stok dalam waktu
            dekat.
          </p>
        </div> */}
      </div>
    </div>
  );
}
