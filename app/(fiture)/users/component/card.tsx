"use client";
import DynamicIcon from "@/components/partial/icon";
import Button from "@/components/button";
import Image from "next/image";

// Sesuaikan tipe data dengan Schema MySQL Anda
type User = {
  id: string; // ID di database adalah UUID (varchar 36)
  name: string;
  gender: "male" | "female"; // Pastikan data ini dikirim dari API
  email: string;
  role: string;
  foto_profile?: string; // Nama kolom sesuai schema.ts
};

export default function UserCard({ user }: Readonly<{ user: User }>) {
  // Ambil inisial nama jika foto tidak ada
  const initialName = user.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="p-4 flex flex-col gap-3 bg-blue-50 rounded-lg shadow-md h-full">
      <div className="flex gap-3">
        <div className="w-20 h-20 bg-gray-300 rounded-lg relative overflow-hidden flex items-center justify-center">
          {user.foto_profile ? (
            <Image
              src={user.foto_profile}
              alt={user.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="text-xl font-bold text-gray-500">
              {initialName}
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-lg font-bold line-clamp-1">{user.name}</h3>
          <div
            className={`flex items-center w-fit gap-3 p-1 rounded-lg mt-1 ${
              user.gender === "female" ? "bg-pink-200 text-pink-700" : "bg-blue-200 text-blue-700"
            }`}
          >
            <DynamicIcon
              name={user.gender === "female" ? "Venus" : "Mars"}
              className="w-5 h-5"
            />
          </div>
        </div>
      </div>
      
      <div className="p-3 bg-white shadow-md rounded-lg flex flex-col gap-1 border-t-2 border-blue-400">
        <div className="flex justify-between text-sm">
          <p className="font-semibold">ID</p>
          <p className="font-semibold text-gray-500">{user.id.substring(0, 8)}...</p>
        </div>
        <div className="flex justify-between text-sm">
          <p className="font-semibold">Role</p>
          <p className="font-semibold text-gray-500 capitalize">{user.role}</p>
        </div>
        <div className="flex justify-between text-sm">
          <p className="font-semibold">Email</p>
          <p className="font-semibold text-gray-500 truncate ml-4">{user.email}</p>
        </div>
      </div>

      <Button outline type="primary" className="mt-auto">
        Detail
      </Button>
    </div>
  );
}