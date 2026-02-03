"use client";
import Button from "@/components/button";
import Card from "./components/card";
import { useState } from "react";
import Modal from "@/components/partial/modal";
import Input from "@/components/input";
import FileInput from "@/components/file-input";
import Camera from "@/components/partial/camera";
import Icon from "@/components/partial/icon";
import Dropdown from "@/components/dropdown";

export default function StokPage() {
  const [showModalAdd, setShowModalAdd] = useState(false);
  const [showSuggest, setShowSuggest] = useState(false);
  const [form, setForm] = useState<{
    code: string;
    name: string;
    category: string;
    no_gondola: string;
    image: File | null;
  }>({
    code: "",
    name: "",
    category: "",
    no_gondola: "",
    image: null,
  });

  const stocks = [
    {
      id: "1",
      name: "Daging Sapi",
      category: "daging",
      no_gondola: "A1",
      image: "/img/stok/daging-sapi.jpg",
    },
    {
      id: "2",
      name: "Bayam Segar",
      category: "sayur",
      no_gondola: "B1",
      image: "/img/stok/bayam.jpg",
    },
    {
      id: "3",
      name: "Wortel",
      category: "sayur",
      no_gondola: "B2",
      image: "/img/stok/wortel.jpg",
    },
    {
      id: "4",
      name: "Susu Coklat",
      category: "susu",
      no_gondola: "C2",
      image: "/img/stok/susu.jpg",
    },
    {
      id: "5",
      name: "Garam Halus",
      category: "bumbu",
      no_gondola: "D1",
      image: "/img/stok/garam.jpg",
    },
    {
      id: "6",
      name: "Air Mineral",
      category: "minuman",
      no_gondola: "E1",
      image: "/img/stok/air-mineral.jpg",
    },
  ];

  const optionCategory = [
    {
      label: "Daging",
      value: "daging",
    },
    {
      label: "Sayur",
      value: "sayur",
    },
    {
      label: "Susu",
      value: "susu",
    },
    {
      label: "Bumbu",
      value: "bumbu",
    },
    {
      label: "Minuman",
      value: "minuman",
    },
  ];

  const optionNoGondola = [
    {
      label: "A1",
      value: "A1",
    },
    {
      label: "A2",
      value: "A2",
    },
    {
      label: "B1",
      value: "B1",
    },
    {
      label: "B2",
      value: "B2",
    },
    {
      label: "C1",
      value: "C1",
    },
    {
      label: "C2",
      value: "C2",
    },
    {
      label: "D1",
      value: "D1",
    },
    {
      label: "D2",
      value: "D2",
    },
    {
      label: "E1",
      value: "E1",
    },
    {
      label: "E2",
      value: "E2",
    },
  ];

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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
        {stocks.map((stock) => (
          <Card key={stock.id} stock={stock} />
        ))}
      </div>

      <Modal
        title="tambah stok"
        isOpen={showModalAdd}
        onClose={() => setShowModalAdd(false)}
      >
        <div className="flex flex-col gap-3">
          <Input
            label="ID Stock"
            value={form.code}
            name="code"
            placeholder="ID Stock"
            onChange={handleFormChange}
          />

          <Input
            label="Nama Stock"
            value={form.name}
            placeholder="Nama Stock"
            name="name"
            onChange={handleFormChange}
          />
          <Dropdown
            label="Category Stock"
            options={optionCategory}
            value={form.category}
            placeholder="Category Stock"
            onChange={(value) =>
              setForm((prev) => ({ ...prev, category: value }))
            }
          />
          <Dropdown
            label="Nomor Rak"
            options={optionNoGondola}
            value={form.no_gondola}
            placeholder="Nomor Rak"
            onChange={(value) =>
              setForm((prev) => ({ ...prev, no_gondola: value }))
            }
          />
          <FileInput
            label="Upload Dokumen"
            onChange={(file) => setForm((prev) => ({ ...prev, image: file }))}
          />
          <button
            className="bg-blue-500 text-white rounded-full overflow-hidden relative p-1 cursor-pointer"
            onClick={() => setShowSuggest(true)}
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full aspect-square animate-spin bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700"></div>
            <div className="relative w-full h-full bg-black rounded-full p-2">
              suggest stock
            </div>
          </button>
          <Button>
            Tambah Stock
          </Button>
        </div>
        {showSuggest && (
          <div className="fixed inset-0 bg-white px-3 py-6 flex flex-col gap-6 items-center z-20">
            <div className="flex flex-col items-center gap-1 w-full">
              <div className="flex items-center justify-end w-full">
                <button onClick={() => setShowSuggest(false)}>
                  <Icon name="CircleX" />
                </button>
              </div>
              <p className="text-2xl font-bold">
                Ambil foto dan lihat keajaiban
              </p>
            </div>
            <div className="max-w-120">
              <Camera active={showSuggest} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
