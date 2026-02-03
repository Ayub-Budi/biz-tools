"use client";
import { useState } from "react";
import Button from "@/components/button";
import Card from "./component/card";
import Modal from "@/components/partial/modal";
import Input from "@/components/input";
import Dropdown from "@/components/dropdown";

const users = [
  {
    id: 1,
    name: "John Doe",
    gender: "male",
    email: "john.doe@example.com",
    role: "admin",
    img: "/img/profile/male1.jpg",
  },
  {
    id: 2,
    name: "Jane Smith",
    gender: "female",
    email: "jane.smith@example.com",
    role: "editor",
    img: "/img/profile/female1.jpg",
  },
  {
    id: 3,
    name: "Michael Brown",
    gender: "male",
    email: "michael.brown@example.com",
    role: "user",
    img: "/img/profile/male2.jpg",
  },
  {
    id: 4,
    name: "Emily Johnson",
    gender: "female",
    email: "emily.johnson@example.com",
    role: "user",
    img: "/img/profile/female3.jpg",
  },
  {
    id: 5,
    name: "David Wilson",
    gender: "male",
    email: "david.wilson@example.com",
    role: "moderator",
    img: "/img/profile/male3.png",
  },
  {
    id: 6,
    name: "Sophia Martinez",
    gender: "female",
    email: "sophia.martinez@example.com",
    role: "admin",
    img: "/img/profile/female2.jpg",
  },
];


export default function UsersPage() {
  const [showModalAdd, setShowModalAdd] = useState(false);
  const optionsRole = [
    { label: "Admin", value: "admin" },
    { label: "User", value: "user" },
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
          <p>Ini adalah halaman daftar user.</p>
        </div>
        <Button type="primary" onClick={() => setShowModalAdd(true)}>
          Tambah User
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {users.map((user) => (
          <Card
            key={user.id}
            user={{
              id: user.id,
              name: user.name,
              gender: user.gender as "male" | "female",
              email: user.email,
              role: user.role,
              img: user.img,
            }}
          />
        ))}
      </div>
      <Modal
        title="Tambah User"
        isOpen={showModalAdd}
        onClose={() => setShowModalAdd(false)}
      >
        <form className="flex flex-col gap-3" action="">
          <Input label="Nama" type="text" placeholder="Masukkan nama" />
          <Input label="Email" type="email" placeholder="Masukkan email" />
          <Input
            label="Password"
            type="password"
            placeholder="Masukkan password"
          />
          {/* <Input label="Gender" type="text" placeholder="Masukkan gender" /> */}
          <Dropdown
            label="Gender"
            placeholder="Pilih gender"
            options={optionsGender}
          />
          {/* <Input label="Role" type="text" placeholder="Masukkan role" /> */}
          <Dropdown
            label="Role"
            placeholder="Pilih role"
            options={optionsRole}
          />
          <Button submit type="primary" className="w-full">
            Tambah User
          </Button>
        </form>
      </Modal>
    </div>
  );
}
