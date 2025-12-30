import LabelValue from "./component/label-value";
import Card from "./component/card";
export default function DashboardPage() {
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

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-4 gap-3">
        <LabelValue label="Total Users" value="1,234" />
        <LabelValue label="Total Stock" value="2,345" />
        <LabelValue label="Expired Stock" value="3,456" />
        <LabelValue label="Low Stock" value="4,567" />
      </div>

      <div className="flex gap-4">
        <Card title="Expired Stock" data={expiredStock} />
        <Card title="Low Stock" data={lowStock} />
      </div>

      <div>
        <h3 className="text-2xl font-bold">
          Analisa Stock
        </h3>
        
      </div>
    </div>
  );
}
