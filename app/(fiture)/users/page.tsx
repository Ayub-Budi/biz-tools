"use client";
import { useState, useEffect } from "react";
import Button from "@/components/button";
import Card from "./component/card";
import Modal from "@/components/partial/modal";
import Input from "@/components/input";
import Dropdown from "@/components/dropdown";
import FileInput from "@/components/file-input"; // Impor FileInput global Anda

export default function UsersPage() {
  const [userList, setUserList] = useState([]); // State untuk data dari DB
  const [showModalAdd, setShowModalAdd] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // State untuk menangkap input form
  const [fotoUrl, setFotoUrl] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");

  // 1. Fungsi untuk mengambil data user dari API (GET)
  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    const data = await res.json();
    if (res.ok) setUserList(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Fungsi untuk menambah user via API (POST)
  const handleAddUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const body = {
      name: formData.get("name"),
      username: formData.get("username"), // Tambahkan input username di form
      email: formData.get("email"),
      password: formData.get("password"),
      gender: gender,
      role: role,
      foto_profile: fotoUrl, // URL dari FileInput
    };

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        alert("User berhasil ditambahkan!");
        setShowModalAdd(false);
        fetchUsers(); // Refresh daftar user
        setFotoUrl(""); // Reset foto
      } else {
        const err = await res.json();
        alert(err.message || "Gagal menambah user");
      }
    } catch (error) {
      alert("Terjadi kesalahan koneksi");
    } finally {
      setIsLoading(false);
    }
  };

  const optionsRole = [
    { label: "Admin", value: "admin" },
    { label: "Staff", value: "staff" },
  ];
  const optionsGender = [
    { label: "Laki-laki", value: "male" },
    { label: "Perempuan", value: "female" },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Daftar User</h2>
          <p>Manajemen data pengguna sistem stok.</p>
        </div>
        <Button type="primary" onClick={() => setShowModalAdd(true)}>
          Tambah User
        </Button>
      </div>

      {/* Grid Card Dinamis */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {userList.map((user: any) => (
          <Card
            key={user.id}
            user={{
              id: user.id,
              name: user.name,
              gender: user.gender as "male" | "female",
              email: user.email,
              role: user.role,
              foto_profile: user.foto_profile, // Pakai foto dari DB
            }}
          />
        ))}
      </div>

      <Modal
        title="Tambah User Baru"
        isOpen={showModalAdd}
        onClose={() => setShowModalAdd(false)}
      >
        <form className="flex flex-col gap-3" onSubmit={handleAddUser}>
          {/* FileInput Global untuk Upload Foto */}
          <FileInput 
            label="Foto Profil" 
            onChange={(url) => setFotoUrl(url)} 
          />

          <Input label="Nama Lengkap" name="name" type="text" placeholder="Masukkan nama" required />
          <Input label="Username" name="username" type="text" placeholder="Masukkan username" required />
          <Input label="Email" name="email" type="email" placeholder="Masukkan email" required />
          <Input label="Password" name="password" type="password" placeholder="Masukkan password" required />
          
          <Dropdown
            label="Gender"
            placeholder="Pilih gender"
            options={optionsGender}
            onChange={(val) => setGender(val)}
          />
          
          <Dropdown
            label="Role"
            placeholder="Pilih role"
            options={optionsRole}
            onChange={(val) => setRole(val)}
          />

          <Button submit type="primary" className="w-full" disabled={isLoading}>
            {isLoading ? "Memproses..." : "Simpan User"}
          </Button>
        </form>
      </Modal>
    </div>
  );
}