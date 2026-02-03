"use client"

import { useState } from "react"

export interface FileInputProps {
    onChange?: (file: File | null) => void;
    label?: string
}

export default function FileInput({ onChange, label }: FileInputProps) {
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        setFile(file ?? null);
        onChange?.(file ?? null);
    };

    return (
        <div className="flex flex-col gap-2">
            <label className="block text-gray-700 font-bold mb-1">{label}</label>
            <input
                type="file"
                onChange={handleFileChange}
                className="bg-gray-100 p-2 rounded-lg"
            />
            {file && (
                <div className="flex flex-col">
                    <p className="text-lg font-bold">{file.name}</p>
                    <p className="text-sm">{file.size} bytes</p>
                </div>
            )}
        </div>
    )
}
