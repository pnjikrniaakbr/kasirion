"use client";

/**
 * components/ui/KasirionNumberInput.tsx
 * Komponen Input Angka Kustom bertema Matte Obsidian (#111318) & Deep Slate-Charcoal (#181B23).
 *
 * Menggantikan spinner panah putih bawaan browser dengan tombol stepper kustom vertikal
 * ChevronUp & ChevronDown dengan pendar halus teal saat di-hover/di-klik.
 */

import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

export interface KasirionNumberInputProps {
  id?: string;
  value: number | "";
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  ariaLabel?: string;
}

export const KasirionNumberInput: React.FC<KasirionNumberInputProps> = ({
  id,
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder = "0",
  prefix,
  suffix,
  className = "",
  containerClassName = "",
  disabled = false,
  required = false,
  autoComplete,
  ariaLabel,
}) => {
  const numericValue = typeof value === "number" ? value : 0;

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    if (disabled) return;
    const current = typeof value === "number" ? value : min ?? 0;
    const next = current + step;
    if (max !== undefined && next > max) return;
    onChange(next);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    if (disabled) return;
    const current = typeof value === "number" ? value : min ?? 0;
    const next = current - step;
    if (min !== undefined && next < min) return;
    onChange(next);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "") {
      onChange(min !== undefined ? min : 0);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      if (min !== undefined && parsed < min) {
        onChange(min);
        return;
      }
      if (max !== undefined && parsed > max) {
        onChange(max);
        return;
      }
      onChange(parsed);
    }
  };

  return (
    <div
      className={`relative flex items-center bg-[#111318] border border-white/[0.10] focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/20 rounded-xl overflow-hidden transition-all ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${containerClassName}`}
    >
      {/* Prefix (e.g. Badge Rp atau Ikon) */}
      {prefix && <div className="shrink-0 flex items-center pl-3.5">{prefix}</div>}

      {/* Input Angka Murni (Spinner bawaan dinonaktifkan di globals.css) */}
      <input
        id={id}
        type="number"
        value={value === 0 && placeholder !== "0" ? "" : value}
        onChange={handleChange}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        aria-label={ariaLabel}
        className={`w-full bg-transparent border-none text-white placeholder-slate-600 focus:outline-none tabular-nums px-3 py-2.5 ${className}`}
      />

      {/* Suffix (e.g. "menit", "%", dll) */}
      {suffix && <div className="shrink-0 flex items-center pr-2">{suffix}</div>}

      {/* Wadah Stepper Vertikal Kustom Kasirion */}
      <div className="flex flex-col border-l border-white/[0.08] bg-[#181B23]/90 rounded-r-xl overflow-hidden shrink-0">
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled || (max !== undefined && numericValue >= max)}
          onClick={handleIncrement}
          aria-label="Tambah nilai"
          className="px-2.5 py-1 text-slate-400 hover:text-teal-400 hover:bg-teal-500/15 active:bg-teal-500/25 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:bg-transparent transition-colors border-b border-white/[0.06] cursor-pointer flex items-center justify-center"
        >
          <ChevronUp className="h-3 w-3" />
        </button>
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled || (min !== undefined && numericValue <= min)}
          onClick={handleDecrement}
          aria-label="Kurangi nilai"
          className="px-2.5 py-1 text-slate-400 hover:text-teal-400 hover:bg-teal-500/15 active:bg-teal-500/25 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:bg-transparent transition-colors cursor-pointer flex items-center justify-center"
        >
          <ChevronDown className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};
