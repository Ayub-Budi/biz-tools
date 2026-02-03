"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./partial/icon";

type Option = {
  label: string;
  value: string;
};

type DropdownProps = {
  label: string;
  placeholder: string;
  options: Option[];
  value?: string[];
  maxSelect?: number;
  onChange?: (value: string[]) => void;
};

export default function MultipelDropdown({
  label,
  placeholder,
  options,
  value = [],
  maxSelect,
  onChange,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isMaxReached =
    typeof maxSelect === "number" && value.length >= maxSelect;

  const handleToggle = (val: string) => {
    const isSelected = value.includes(val);

    if (!isSelected && isMaxReached) return;

    const newValue = isSelected
      ? value.filter((v) => v !== val)
      : [...value, val];

    onChange?.(newValue);
  };

  const selectedLabels = options
    .filter((opt) => value.includes(opt.value))
    .map((opt) => opt.label)
    .join(", ");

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
      <label className="block text-gray-700 font-bold mb-1">
        {label}
        {maxSelect && (
          <span className="text-sm text-gray-400 ml-1">
            (maks {maxSelect})
          </span>
        )}
      </label>

      <div ref={dropdownRef} className="relative">
        <button
          type="button"
          className="w-full px-3 py-2 border rounded-lg text-left bg-white hover:bg-gray-50 flex items-center justify-between"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="truncate">
            {value.length > 0 ? selectedLabels : placeholder}
          </span>
          <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} />
        </button>

        {isOpen && (
          <ul className="absolute z-10 w-full bg-white border rounded-lg shadow-lg max-h-60 overflow-auto mt-1">
            {options.map((option) => {
              const checked = value.includes(option.value);
              const isDisabled = !checked && isMaxReached;

              return (
                <li
                  key={option.value}
                  onClick={() => !isDisabled && handleToggle(option.value)}
                  className={`px-3 py-2 flex items-center gap-2
                    ${
                      isDisabled
                        ? "opacity-50 cursor-not-allowed"
                        : "cursor-pointer hover:bg-gray-100"
                    }
                  `}
                >
                  <span className="flex-1">{option.label}</span>
                  {checked && (
                    <Icon name="Check" className="text-blue-600" />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {maxSelect && (
        <p className="text-xs text-gray-400 mt-1">
          {value.length} / {maxSelect} dipilih
        </p>
      )}
    </div>
  );
}
