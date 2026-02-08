"use client";
import Image from "next/image";

const LabelValue = ({
  label,
  value,
}: Readonly<{ label: string; value: string }>) => {
  return (
    <div className="flex justify-between">
      <p className="font-semibold text-sm">{label}</p>
      <p className="font-semibold text-gray-500 truncate ml-2">{value}</p>
    </div>
  );
};

// Sesuaikan tipe data dengan hasil JOIN dari API
type Stock = {
  id: string;
  name: string;
  categoryName: string; // Dari leftJoin categories
  gondolaCode: string;  // Dari leftJoin gondolas
  image: string;
};

export default function Card({ stock }: Readonly<{ stock: Stock }>) {
  return (
    <div className="p-4 bg-blue-50 rounded-lg shadow-md flex flex-col gap-3 h-full">
      <div className="w-full h-40 bg-gray-300 rounded-lg relative overflow-hidden">
        {stock.image ? (
          <Image
            src={stock.image}
            alt={stock.name}
            fill // Menggunakan fill agar responsif mengikuti container h-40
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
            No Image
          </div>
        )}
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <h3 className="text-lg font-bold line-clamp-1">{stock.name}</h3>
        <div className="flex flex-col gap-1 p-2 bg-white shadow-md rounded-lg border-t-2 border-blue-400">
          <LabelValue label="ID" value={stock.id.substring(0, 8) + "..."} />
          <LabelValue label="Nomor Rak" value={stock.gondolaCode} />
          <LabelValue label="Category" value={stock.categoryName} />
        </div>
      </div>
    </div>
  );
}