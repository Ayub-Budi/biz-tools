"use client";
import { useState, useEffect, useRef } from "react";
import Icon from "./partial/icon";

type Option = {
  label: string;
  value: string;
};

type DropdownProps = {
  label: string;
  placeholder: string;
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
};

export default function Dropdown({
  label,
  placeholder,
  options,
  value,
  onChange,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  const handleSelect = (val: string) => {
    onChange?.(val);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full">
      <label className="block text-gray-700 font-bold mb-1">{label}</label>

      <div ref={dropdownRef} className="relative">
        <button
          type="button"
          className="w-full px-3 py-2 border rounded-lg text-left bg-white hover:bg-gray-50 flex items-center justify-between focus:outline-none focus:ring focus:border-blue-300"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span>{selectedOption?.label || placeholder}</span>
          <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} />
        </button>

        {isOpen && (
          <ul className="absolute z-10 w-full bg-white border rounded-lg shadow-lg max-h-60 overflow-auto mt-1">
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={`px-3 py-2 cursor-pointer hover:bg-gray-200 ${
                  option.value === value ? "bg-gray-100 font-semibold" : ""
                }`}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
