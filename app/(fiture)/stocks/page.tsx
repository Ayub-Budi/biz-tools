"use client";
import Button from "@/components/button";
import Card from "./components/card";
import { useState } from "react";
import Modal from "@/components/partial/modal";
import Input from "@/components/input";
import Camera from "@/components/partial/camera";
import Icon from "@/components/partial/icon";
import Dropdown from "@/components/dropdown";

export default function StokPage() {
  const [showModalAdd, setShowModalAdd] = useState(false);
  const [showSuggest, setShowSuggest] = useState(false);
  const [form, setForm] = useState({
    code: "",
    name: "",
    category: "",
    no_gondola: "",
  });

  const optionCategory = [
    {
      label: "Category 1",
      value: "category-1",
    },
    {
      label: "Category 2",
      value: "category-2",
    },
    {
      label: "Category 3",
      value: "category-3",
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
      label: "A3",
      value: "A3",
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
        <Card
          stock={{
            id: "1",
            name: "Stock 1",
            category: "Category 1",
            no_gondola: "A1",
          }}
        />
        <Card
          stock={{
            id: "1",
            name: "Stock 1",
            category: "Category 1",
            no_gondola: "A1",
          }}
        />
        <Card
          stock={{
            id: "1",
            name: "Stock 1",
            category: "Category 1",
            no_gondola: "A1",
          }}
        />
        <Card
          stock={{
            id: "1",
            name: "Stock 1",
            category: "Category 1",
            no_gondola: "A1",
          }}
        />
        <Card
          stock={{
            id: "1",
            name: "Stock 1",
            category: "Category 1",
            no_gondola: "A1",
          }}
        />
        <Card
          stock={{
            id: "1",
            name: "Stock 1",
            category: "Category 1",
            no_gondola: "A1",
          }}
        />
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
            onChange={(value) => setForm((prev) => ({ ...prev, category: value }))}
          />
          <Dropdown
            label="Nomor Rak"
            options={optionNoGondola}
            value={form.no_gondola}
            placeholder="Nomor Rak"
            onChange={(value) => setForm((prev) => ({ ...prev, no_gondola: value }))}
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
