"use client"

// Sesuaikan tipe data dengan output dari API dashboard
type StockItem = {
  name: string;
  qty: number;      // Sesuai dengan API: qty
  gondola: string;  // Sesuai dengan API: gondola
};

type CardProps = {
  title: string;
  data: StockItem[];
};

export default function Card({ title, data }: CardProps) {
  return (
    <div className="bg-blue-50 p-3 rounded-lg shadow-md flex-1 flex flex-col">
      <h3 className="text-lg font-bold mb-2">{title}</h3>

      <div className="flex-1 flex flex-col gap-2 p-3 bg-white shadow-md rounded-lg border-2 border-blue-500 min-h-[150px]">
        {data.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-sm text-gray-500 text-center italic">
              Tidak ada data {title.toLowerCase()}
            </p>
          </div>
        ) : (
          data.map((item, index) => (
            <div key={index} className="flex justify-between text-sm border-b border-gray-50 pb-1 last:border-0">
              <p className="text-gray-700">
                {item.name} <span className="font-semibold text-blue-600">({item.qty})</span>
              </p>
              <p className="font-medium text-gray-900">{item.gondola}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};