"use client"
type StockItem = {
  name: string;
  quantity: number;
  no_gondola: string;
};

type CardProps = {
  title: string;
  data: StockItem[];
};
export default function Card({ title, data }: CardProps) {
  return (
    <div className="bg-blue-50 p-3 rounded-lg shadow-md flex-1 flex flex-col">
      <h3 className="text-lg font-bold mb-2">{title}</h3>

      <div className="flex-1 flex flex-col gap-2 p-3 bg-white shadow-md rounded-lg border-2 border-blue-500">
        {data.length === 0 ? (
          <p className="text-sm text-gray-500 text-center">
            Tidak ada data
          </p>
        ) : (
          data.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <p>
                {item.name} ({item.quantity})
              </p>
              <p className="font-medium">{item.no_gondola}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};