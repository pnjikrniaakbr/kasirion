/**
 * components/ui/VisualAssets.tsx
 * Koleksi aset ilustrasi SVG multi-layered editorial vector art untuk 15 SKU Usaha XYZ.
 * Setiap produk memiliki ilustrasi unik, pencahayaan radial khas, dan detail berlapis.
 * Tidak ada ikon yang dipakai ulang untuk dua produk berbeda.
 */

import React from "react";
import type { Product } from "@/types/bsc";

// Logo Kasirion Resmi (Memanggil /logo-kasirion.svg tanpa membaca file mentah)
export const KasirionLogoSvg: React.FC<{
  className?: string;
  alt?: string;
}> = ({ className = "h-11 w-11", alt = "Kasirion" }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/logo-kasirion.svg"
    alt={alt}
    width={44}
    height={44}
    className={`${className} object-contain`}
  />
);

/* =============================================================================
   15 MULTI-LAYERED EDITORIAL VECTOR ART (SKU PRD-001 s.d. PRD-015)
============================================================================= */

// 1. PRD-001: Kopi Susu Gula Aren (Gelas es dengan gradasi susu & lelehan gula aren)
export const KopiSusuGulaArenSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="aren-cup" x1="28" y1="20" x2="68" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
        <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
      </linearGradient>
      <linearGradient id="aren-syrup" x1="32" y1="62" x2="64" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#78350F" />
        <stop offset="60%" stopColor="#451A03" />
        <stop offset="100%" stopColor="#290E02" />
      </linearGradient>
      <linearGradient id="aren-milk" x1="30" y1="44" x2="66" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="50%" stopColor="#FEF3C7" />
        <stop offset="100%" stopColor="#FDE68A" />
      </linearGradient>
      <linearGradient id="aren-espresso" x1="30" y1="24" x2="66" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#92400E" />
        <stop offset="100%" stopColor="#713F12" />
      </linearGradient>
      <filter id="aren-glow" x="0" y="0" width="96" height="96" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="8" result="blur" />
      </filter>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="56" r="28" fill="#F59E0B" opacity="0.12" filter="url(#aren-glow)" />
    {/* Sedotan Bambu / Kertas Ramah Lingkungan */}
    <path d="M58 8L49 24" stroke="#14B8A6" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M58 8L49 24" stroke="#5EEAD4" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    {/* Body Gelas Kaca */}
    <path
      d="M28 24L33 78C33.3 81.3 36 84 39.3 84H56.7C60 84 62.7 81.3 63 78L68 24H28Z"
      fill="url(#aren-cup)"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="2"
    />
    {/* Lapisan 1: Gula Aren Pekat Karamel di Dasar */}
    <path
      d="M32.5 70L33 78C33.3 81.3 36 84 39.3 84H56.7C60 84 62.7 81.3 63 78L63.5 70C57 73 40 73 32.5 70Z"
      fill="url(#aren-syrup)"
    />
    {/* Tetesan Lelehan Aren */}
    <path d="M38 65C39 69 41 72 41 75" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M54 63C55 68 56 71 56 74" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
    {/* Lapisan 2: Fresh Milk Creamy */}
    <path
      d="M30.5 44L32.5 70C40 73 57 73 63.5 70L65.5 44C58 47 38 47 30.5 44Z"
      fill="url(#aren-milk)"
    />
    {/* Lapisan 3: Espresso Robusta-Arabica Blend */}
    <path
      d="M28.5 25L30.5 44C38 47 58 47 65.5 44L67.5 25C60 27 36 27 28.5 25Z"
      fill="url(#aren-espresso)"
    />
    {/* Kubus Es Batu Kristal 1 */}
    <rect
      x="36"
      y="30"
      width="10"
      height="10"
      rx="2.5"
      fill="rgba(255,255,255,0.7)"
      stroke="rgba(255,255,255,0.9)"
      strokeWidth="1"
      transform="rotate(16 36 30)"
    />
    {/* Kubus Es Batu Kristal 2 */}
    <rect
      x="50"
      y="34"
      width="9"
      height="9"
      rx="2"
      fill="rgba(255,255,255,0.6)"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="1"
      transform="rotate(-18 50 34)"
    />
    {/* Kilau Kaca Reflektif */}
    <path d="M31 28L34 76" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
    {/* Bibir Gelas */}
    <ellipse cx="48" cy="24" rx="20" ry="4" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
  </svg>
);

// 2. PRD-002: Espresso Single Origin (Cangkir keramik hitam matte, crema keemasan, uap hangat)
export const EspressoSingleOriginSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="crema-amber" x1="30" y1="46" x2="66" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="45%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
      <linearGradient id="ceramic-cup" x1="28" y1="42" x2="68" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#0B0F19" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="54" r="26" fill="#D97706" opacity="0.12" />
    {/* Uap Aroma Single Origin */}
    <path d="M42 22C40 28 46 32 44 38" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M53 18C51 25 57 29 55 36" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeLinecap="round" />
    {/* Saucer / Piring Tatakan Keramik */}
    <ellipse cx="48" cy="76" r="32" ry="7" fill="#0F172A" stroke="#334155" strokeWidth="2" />
    <ellipse cx="48" cy="75" r="22" ry="4.5" fill="#1E293B" opacity="0.5" />
    {/* Gagang Cangkir Tebal */}
    <path
      d="M64 48C72 48 76 54 76 60C76 66 71 70 63 70"
      stroke="#1E293B"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M64 48C72 48 76 54 76 60C76 66 71 70 63 70"
      stroke="#334155"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Badan Cangkir Demitasse */}
    <path
      d="M28 44C28 66 36 74 48 74C60 74 68 66 68 44H28Z"
      fill="url(#ceramic-cup)"
      stroke="#334155"
      strokeWidth="2"
    />
    {/* Permukaan Crema Emas Tebal */}
    <ellipse cx="48" cy="45" rx="19" ry="6" fill="url(#crema-amber)" />
    {/* Swirl Minyak Crema Arabica */}
    <ellipse cx="45" cy="44.5" rx="11" ry="3.5" fill="#B45309" opacity="0.7" />
    <ellipse cx="43" cy="44" rx="5" ry="1.8" fill="#FDE68A" opacity="0.85" />
    {/* Kilau Cangkir */}
    <path d="M31 48C31 62 36 68 44 70" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// 3. PRD-003: Caffe Latte (Cangkir lebar dengan latte art motif rosetta halus)
export const CaffeLatteSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="latte-cup" x1="24" y1="38" x2="72" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id="latte-surface" x1="28" y1="40" x2="68" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#B45309" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="52" r="26" fill="#F59E0B" opacity="0.12" />
    {/* Piringan Lebar */}
    <ellipse cx="48" cy="74" rx="34" ry="7.5" fill="#0F172A" stroke="#334155" strokeWidth="2" />
    {/* Gagang Cangkir */}
    <path d="M68 46C76 46 80 52 80 58C80 64 75 68 66 67" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
    {/* Cangkir Caffe Latte Bulat */}
    <path d="M26 42C26 66 35 72 48 72C61 72 70 66 70 42H26Z" fill="url(#latte-cup)" stroke="#475569" strokeWidth="2" />
    {/* Permukaan Kopi Latte */}
    <ellipse cx="48" cy="42" rx="21" ry="7.5" fill="url(#latte-surface)" />
    {/* Steamed Milk Foam Halo */}
    <ellipse cx="48" cy="42" rx="18.5" ry="6.2" fill="#FEF3C7" opacity="0.3" />
    {/* Latte Art: Rosetta Klasik Bertingkat */}
    {/* Batang Tengah */}
    <path d="M48 47L48 37" stroke="#FFFBEB" strokeWidth="1.8" strokeLinecap="round" />
    {/* Kelopak Rosetta 1 (Bawah) */}
    <path d="M44 45C46 43 50 43 52 45" stroke="#FFFBEB" strokeWidth="1.6" strokeLinecap="round" />
    {/* Kelopak Rosetta 2 (Tengah) */}
    <path d="M42 42C45 40 51 40 54 42" stroke="#FFFBEB" strokeWidth="1.8" strokeLinecap="round" />
    {/* Kelopak Rosetta 3 (Atas) */}
    <path d="M40 39C44 37 52 37 56 39" stroke="#FFFBEB" strokeWidth="1.8" strokeLinecap="round" />
    {/* Jantung Puncak (Heart Top) */}
    <path d="M48 37C47 35.5 44 35.5 44 37.5C44 39.5 48 41 48 41C48 41 52 39.5 52 37.5C52 35.5 49 35.5 48 37Z" fill="#FFFBEB" />
  </svg>
);

// 4. PRD-004: Americano Ice (Gelas tinggi es batu kristal, kopi hitam pekat, irisan lemon segar)
export const AmericanoIceSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="americano-dark" x1="28" y1="26" x2="68" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#291206" />
        <stop offset="50%" stopColor="#1C0D05" />
        <stop offset="100%" stopColor="#0B0502" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="54" r="26" fill="#14B8A6" opacity="0.08" />
    {/* Irisan Lemon Kuning di Bibir Gelas */}
    <ellipse cx="66" cy="20" rx="9" ry="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
    <path d="M66 11L66 29M57 20L75 20" stroke="#FEF08A" strokeWidth="1" />
    {/* Sedotan Bening */}
    <path d="M38 10L44 26" stroke="rgba(255,255,255,0.7)" strokeWidth="4" strokeLinecap="round" />
    {/* Gelas Highball Faceted */}
    <path
      d="M30 24L35 80C35.2 82.5 37.5 84 40 84H56C58.5 84 60.8 82.5 61 80L66 24H30Z"
      fill="url(#americano-dark)"
      stroke="rgba(255,255,255,0.25)"
      strokeWidth="2"
    />
    {/* Kristal Es Batu 1 */}
    <rect
      x="38"
      y="32"
      width="12"
      height="12"
      rx="3"
      fill="rgba(255,255,255,0.65)"
      stroke="rgba(255,255,255,0.9)"
      strokeWidth="1.2"
      transform="rotate(22 38 32)"
    />
    {/* Kristal Es Batu 2 */}
    <rect
      x="46"
      y="48"
      width="11"
      height="11"
      rx="3"
      fill="rgba(255,255,255,0.55)"
      stroke="rgba(255,255,255,0.85)"
      strokeWidth="1.2"
      transform="rotate(-15 46 48)"
    />
    {/* Kristal Es Batu 3 (Tenggelam) */}
    <rect
      x="40"
      y="62"
      width="10"
      height="10"
      rx="2.5"
      fill="rgba(255,255,255,0.4)"
      stroke="rgba(255,255,255,0.7)"
      strokeWidth="1"
      transform="rotate(8 40 62)"
    />
    {/* Refleksi Cahaya Dingin */}
    <path d="M33 28L37 78" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" />
    {/* Bibir Gelas */}
    <ellipse cx="48" cy="24" rx="18" ry="3.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
  </svg>
);

// 5. PRD-005: Matcha Latte Signature (Gelas es gradasi hijau emerald matcha & susu segar)
export const MatchaLatteSignatureSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="matcha-emerald" x1="30" y1="48" x2="66" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="50%" stopColor="#059669" />
        <stop offset="100%" stopColor="#064E3B" />
      </linearGradient>
      <linearGradient id="matcha-milk" x1="30" y1="24" x2="66" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F0FDF4" />
        <stop offset="60%" stopColor="#D1FAE5" />
        <stop offset="100%" stopColor="#A7F3D0" />
      </linearGradient>
    </defs>
    {/* Soft Glow Emerald */}
    <circle cx="48" cy="54" r="28" fill="#10B981" opacity="0.16" />
    {/* Sedotan Hijau Teal */}
    <path d="M56 8L49 24" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" />
    {/* Gelas Kaca */}
    <path
      d="M29 24L34 78C34.2 81.3 37 84 40.3 84H55.7C59 84 61.8 81.3 62 78L67 24H29Z"
      fill="rgba(255,255,255,0.08)"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="2"
    />
    {/* Lapisan Matcha Emerald Bawah */}
    <path
      d="M32 50L34 78C34.2 81.3 37 84 40.3 84H55.7C59 84 61.8 81.3 62 78L64 50C58 54 38 54 32 50Z"
      fill="url(#matcha-emerald)"
    />
    {/* Lapisan Susu Segar Atas */}
    <path
      d="M29.5 25L32 50C38 54 58 54 64 50L66.5 25C60 27 36 27 29.5 25Z"
      fill="url(#matcha-milk)"
    />
    {/* Swirl Gradasi Matcha Menyatu ke Susu */}
    <path d="M36 46C42 42 46 54 52 48" stroke="#10B981" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    {/* Es Batu */}
    <rect x="36" y="32" width="10" height="10" rx="2.5" fill="rgba(255,255,255,0.7)" transform="rotate(18 36 32)" />
    <rect x="50" y="35" width="9" height="9" rx="2" fill="rgba(255,255,255,0.6)" transform="rotate(-15 50 35)" />
    {/* Taburan Daun Matcha Mikro di Permukaan */}
    <circle cx="44" cy="27" r="1.5" fill="#047857" />
    <circle cx="50" cy="28" r="1.8" fill="#065F46" />
    <circle cx="47" cy="25" r="1.3" fill="#047857" />
    {/* Bibir Gelas */}
    <ellipse cx="48" cy="24" rx="19" ry="3.8" stroke="rgba(255,255,255,0.4)" strokeWidth="1.8" />
  </svg>
);

// 6. PRD-006: Earl Grey Milk Tea (Gelas teh susu amber dengan es & daun teh bergamot)
export const EarlGreyMilkTeaSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="earl-grey-amber" x1="30" y1="30" x2="66" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D97706" />
        <stop offset="60%" stopColor="#B45309" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
      <linearGradient id="earl-milk-blend" x1="30" y1="24" x2="66" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF3C7" />
        <stop offset="100%" stopColor="#FDE68A" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="54" r="26" fill="#F59E0B" opacity="0.12" />
    {/* Sedotan Gelas */}
    <path d="M57 8L49 24" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
    {/* Gelas Kaca */}
    <path
      d="M29 24L34 78C34.2 81.3 37 84 40.3 84H55.7C59 84 61.8 81.3 62 78L67 24H29Z"
      fill="rgba(255,255,255,0.08)"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="2"
    />
    {/* Cairan Earl Grey Tea Amber */}
    <path
      d="M31 40L34 78C34.2 81.3 37 84 40.3 84H55.7C59 84 61.8 81.3 62 78L65 40C58 44 38 44 31 40Z"
      fill="url(#earl-grey-amber)"
    />
    {/* Foam Susu Bergamot di Atas */}
    <path
      d="M29.5 25L31 40C38 44 58 44 65 40L66.5 25C60 27 36 27 29.5 25Z"
      fill="url(#earl-milk-blend)"
    />
    {/* Daun Bergamot / Teh Melayang */}
    <path d="M43 27C44 24 47 24 48 26C47 28 44 28 43 27Z" fill="#047857" />
    {/* Es Batu Kristal */}
    <rect x="38" y="36" width="11" height="11" rx="2.5" fill="rgba(255,255,255,0.65)" transform="rotate(20 38 36)" />
    <rect x="48" y="46" width="10" height="10" rx="2" fill="rgba(255,255,255,0.5)" transform="rotate(-15 48 46)" />
    {/* Bibir Gelas */}
    <ellipse cx="48" cy="24" rx="19" ry="3.8" stroke="rgba(255,255,255,0.4)" strokeWidth="1.8" />
  </svg>
);

// 7. PRD-007: Butter Croissant (Croissant bulan sabit berlapis keemasan renyah & butter pat)
export const ButterCroissantSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="croissant-gold" x1="16" y1="28" x2="80" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="35%" stopColor="#F59E0B" />
        <stop offset="70%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
    </defs>
    {/* Soft Glow Emas */}
    <circle cx="48" cy="50" r="28" fill="#F59E0B" opacity="0.15" />
    {/* Lempeng Mentega (Butter Pat) di Belakang */}
    <rect x="52" y="24" width="16" height="12" rx="2" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.5" transform="rotate(12 52 24)" />
    {/* Badan Bulan Sabit Croissant Berlapis */}
    <path
      d="M16 60C20 40 32 30 48 30C64 30 76 40 80 60C72 58 63 53 56 61C49 68 39 67 31 60C25 55 20 57 16 60Z"
      fill="url(#croissant-gold)"
      stroke="#78350F"
      strokeWidth="2.2"
    />
    {/* Segmen Lipatan Flaky Pastry 1 (Kiri) */}
    <path d="M34 35C38 43 38 56 34 64" stroke="#FEF3C7" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
    {/* Segmen Lipatan Tengah (Paling Menonjol) */}
    <path d="M48 31C50 42 50 56 48 67" stroke="#FFFBEB" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
    {/* Segmen Lipatan 3 (Kanan) */}
    <path d="M62 35C58 43 58 56 62 64" stroke="#FEF3C7" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
    {/* Tekstur Kerak Renyah */}
    <circle cx="42" cy="48" r="1.5" fill="#78350F" opacity="0.6" />
    <circle cx="54" cy="50" r="1.5" fill="#78350F" opacity="0.6" />
  </svg>
);

// 8. PRD-008: Pain Au Chocolat (Pastry persegi berlapis dengan isian cokelat leleh di ujung)
export const PainAuChocolatSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="pain-crust" x1="20" y1="30" x2="76" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="50%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="50" r="26" fill="#D97706" opacity="0.15" />
    {/* Badan Roti Persegi Berlapis */}
    <rect x="20" y="32" width="56" height="36" rx="8" fill="url(#pain-crust)" stroke="#78350F" strokeWidth="2.2" />
    {/* Guratan Pisau Pemanggang di Permukaan (Scoring Lines) */}
    <path d="M32 36C38 42 38 58 32 64" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
    <path d="M48 34C52 42 52 58 48 66" stroke="#FFFBEB" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
    <path d="M64 36C58 42 58 58 64 64" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
    {/* Isian Batang Cokelat Leleh Mengintip di Sisi Kiri */}
    <ellipse cx="22" cy="44" rx="3.5" ry="5" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="22" cy="56" rx="3.5" ry="5" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    {/* Isian Batang Cokelat Leleh Mengintip di Sisi Kanan */}
    <ellipse cx="74" cy="44" rx="3.5" ry="5" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="74" cy="56" rx="3.5" ry="5" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    {/* Kilau Mentega */}
    <path d="M26 36L44 34" stroke="rgba(255,255,255,0.4)" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// 9. PRD-009: Smoked Beef Sandwich (Roti panggang diagonal, irisan daging asap, keju lumer & selada)
export const SmokedBeefSandwichSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="toast-bread" x1="16" y1="26" x2="80" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="60%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="50" r="28" fill="#F59E0B" opacity="0.12" />
    {/* Roti Panggang Segitiga Atas */}
    <path
      d="M16 56L48 24L80 56H16Z"
      fill="url(#toast-bread)"
      stroke="#78350F"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Pola Panggangan Charred Lines */}
    <path d="M34 38L42 46M44 32L58 46" stroke="#92400E" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    {/* Lapisan 1: Keju Cheddar Kuning Meleleh */}
    <path d="M18 56L28 62L40 58L54 62L68 57L78 56H18Z" fill="#FACC15" />
    {/* Lapisan 2: Smoked Beef Daging Asap Merah Gurih */}
    <path d="M20 60H76L73 66H23L20 60Z" fill="#BE123C" stroke="#9F1239" strokeWidth="1" />
    {/* Lapisan 3: Daun Selada Hijau Keriting Segar */}
    <path
      d="M17 65C21 68 26 64 31 68C36 64 41 68 47 64C53 68 59 64 65 68C70 64 75 68 79 65L77 70H19L17 65Z"
      fill="#10B981"
    />
    {/* Irisan Tomat Merah */}
    <ellipse cx="36" cy="67" rx="6" ry="2.5" fill="#EF4444" />
    <ellipse cx="60" cy="67" rx="6" ry="2.5" fill="#EF4444" />
    {/* Roti Panggang Bawah */}
    <path d="M20 70H76L72 76H24L20 70Z" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
  </svg>
);

// 10. PRD-010: Cinnamon Roll (Gulungan kayu manis dengan glasir gula putih meleleh)
export const CinnamonRollSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cinnamon-dough" x1="22" y1="26" x2="74" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="50%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="50" r="28" fill="#F59E0B" opacity="0.15" />
    {/* Basis Roti Bulat */}
    <circle cx="48" cy="50" r="28" fill="url(#cinnamon-dough)" stroke="#78350F" strokeWidth="2.2" />
    {/* Swirl Spiral Kayu Manis Beraroma */}
    <path
      d="M48 50C44 50 42 46 44 43C47 39 54 40 56 45C59 52 50 58 43 56C34 53 35 40 43 34C54 26 68 35 68 48C68 62 50 70 38 66C26 61 24 44 32 32"
      stroke="#451A03"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Glasir Gula Putih Vanilla Leleh (Icing Frosting) */}
    <path
      d="M36 34C40 32 46 36 50 34C55 32 58 36 62 38"
      stroke="#FFFBEB"
      strokeWidth="4"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M40 46C44 48 50 45 54 48"
      stroke="#FFFBEB"
      strokeWidth="4.5"
      strokeLinecap="round"
      opacity="0.95"
    />
    {/* Tetesan Icing Meleleh ke Bawah */}
    <path d="M34 52C34 58 36 62 38 64" stroke="#FFFBEB" strokeWidth="3" strokeLinecap="round" />
    <path d="M58 54C60 60 62 64 64 66" stroke="#FFFBEB" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// 11. PRD-011: Choco Chip Cookies (Kukis panggang bertekstur dengan keping cokelat pekat)
export const ChocoChipCookiesSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cookie-golden" x1="22" y1="22" x2="74" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="40%" stopColor="#F59E0B" />
        <stop offset="80%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="48" r="28" fill="#F59E0B" opacity="0.14" />
    {/* Bentuk Kue Kukis Bulat Bertekstur Tidak Rata */}
    <path
      d="M48 20C62 20 74 30 76 44C78 58 68 72 52 76C38 79 24 70 20 54C16 38 30 20 48 20Z"
      fill="url(#cookie-golden)"
      stroke="#78350F"
      strokeWidth="2.2"
    />
    {/* Retakan Kue (Cracks) */}
    <path d="M36 32L42 38M56 46L62 44M44 60L40 66" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
    {/* Choco Chip Morsels Nyata */}
    <ellipse cx="38" cy="34" rx="4" ry="3.5" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="58" cy="34" rx="4.5" ry="4" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="34" cy="52" rx="4.5" ry="4" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="54" cy="54" rx="4.5" ry="4" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="46" cy="44" rx="3.5" ry="3.2" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="64" cy="48" rx="3.2" ry="3" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    <ellipse cx="44" cy="66" rx="3.5" ry="3" fill="#451A03" stroke="#290E02" strokeWidth="1" />
    {/* Kilau Cokelat Meleleh */}
    <circle cx="37" cy="33" r="1.2" fill="#78350F" />
    <circle cx="57" cy="33" r="1.4" fill="#78350F" />
  </svg>
);

// 12. PRD-012: Almond Crispy Cheese (Kepingan tuile tipis renyah dengan irisan almond & parutan keju)
export const AlmondCrispyCheeseSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="crispy-tuile" x1="20" y1="28" x2="76" y2="72" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="60%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="50" r="28" fill="#FACC15" opacity="0.14" />
    {/* Piringan Tuile Tipis Renyah Melengkung */}
    <ellipse cx="48" cy="50" rx="30" ry="24" fill="url(#crispy-tuile)" stroke="#B45309" strokeWidth="2" />
    {/* Irisan Almond Panggang Gurih (Slivered Almonds) */}
    <ellipse cx="38" cy="42" rx="7" ry="3.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" transform="rotate(-25 38 42)" />
    <ellipse cx="56" cy="40" rx="7.5" ry="3.8" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" transform="rotate(35 56 40)" />
    <ellipse cx="46" cy="54" rx="8" ry="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" transform="rotate(10 46 54)" />
    <ellipse cx="32" cy="56" rx="6.5" ry="3.2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" transform="rotate(-40 32 56)" />
    {/* Parutan Keju Cheddar/Parmesan Emas Tabur */}
    <line x1="42" y1="34" x2="50" y2="36" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="34" y1="48" x2="40" y2="52" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="56" y1="50" x2="64" y2="48" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="48" y1="62" x2="56" y2="60" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="28" y1="38" x2="33" y2="42" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// 13. PRD-013: Keripik Kentang Truffle (Pouch hitam matte premium dengan aksen emas & keripik kentang)
export const KeripikKentangTruffleSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="truffle-pouch" x1="26" y1="20" x2="70" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="60%" stopColor="#0F172A" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="48" cy="52" r="28" fill="#F59E0B" opacity="0.12" />
    {/* Pouch Kemasan Berdiri (Standing Pouch) Hitam Matte */}
    <path
      d="M30 20H66L70 76C70 80 66 84 62 84H34C30 84 26 80 26 76L30 20Z"
      fill="url(#truffle-pouch)"
      stroke="rgba(255,255,255,0.15)"
      strokeWidth="2"
    />
    {/* Garis Segel Atas (Zip Seal) */}
    <line x1="29" y1="26" x2="67" y2="26" stroke="#475569" strokeWidth="1.5" strokeDasharray="2 2" />
    {/* Pita Emas Mewah / Truffle Seal */}
    <rect x="36" y="34" width="24" height="24" rx="4" fill="#181B23" stroke="#F59E0B" strokeWidth="1.5" />
    <path d="M48 38L52 46H44L48 38Z" fill="#F59E0B" />
    <line x1="41" y1="51" x2="55" y2="51" stroke="#FEF08A" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="43" y1="54" x2="53" y2="54" stroke="#F59E0B" strokeWidth="1" strokeLinecap="round" />
    {/* 2 Keping Keripik Kentang Bergelombang di Depan Kemasan */}
    <ellipse cx="64" cy="74" rx="14" ry="8" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" transform="rotate(-15 64 74)" />
    <path d="M54 72C58 75 66 70 72 74" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
    <ellipse cx="34" cy="76" rx="12" ry="7" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" transform="rotate(20 34 76)" />
    {/* Taburan Truffle Hitam Mikro */}
    <circle cx="63" cy="73" r="1.2" fill="#1E293B" />
    <circle cx="67" cy="75" r="1" fill="#1E293B" />
  </svg>
);

// 14. PRD-014: Air Mineral Prima 500ml (Botol PET frosted minimalis, air kristal murni & tutup biru)
export const AirMineralPrimaSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="water-blue" x1="34" y1="36" x2="62" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    {/* Soft Glow Biru Kristal */}
    <circle cx="48" cy="52" r="26" fill="#0284C7" opacity="0.16" />
    {/* Tutup Botol Ulir Biru */}
    <rect x="42" y="10" width="12" height="7" rx="2" fill="#0284C7" stroke="#38BDF8" strokeWidth="1.2" />
    <line x1="45" y1="13" x2="45" y2="17" stroke="#BAE6FD" strokeWidth="1" />
    <line x1="48" y1="13" x2="48" y2="17" stroke="#BAE6FD" strokeWidth="1" />
    <line x1="51" y1="13" x2="51" y2="17" stroke="#BAE6FD" strokeWidth="1" />
    {/* Cincin Leher Botol */}
    <rect x="40" y="17" width="16" height="3" rx="1" fill="#0369A1" />
    {/* Leher Botol Ergonomis */}
    <path d="M43 20L36 32H60L53 20H43Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
    {/* Badan Botol Minimalis Bertulang */}
    <rect
      x="34"
      y="32"
      width="28"
      height="52"
      rx="6"
      fill="rgba(56,189,248,0.12)"
      stroke="rgba(255,255,255,0.35)"
      strokeWidth="2"
    />
    {/* Air Mineral Murni di Dalam */}
    <rect x="36" y="44" width="24" height="38" rx="4" fill="url(#water-blue)" opacity="0.3" />
    {/* Label Botol Minimalis Kasirion Prima */}
    <rect x="34" y="46" width="28" height="18" fill="#0284C7" opacity="0.85" />
    <path d="M38 55C42 53 46 57 50 54C54 51 58 55 62 53" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    {/* Kilau Kaca Reflektif */}
    <path d="M37 36L39 80" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// 15. PRD-015: Cold Brew Signature Bottle (Botol kaca amber apothecary vintage dengan label minimalis)
export const ColdBrewSignatureSvg: React.FC<{ className?: string }> = ({
  className = "h-20 w-20",
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="apothecary-amber" x1="32" y1="28" x2="64" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#78350F" />
        <stop offset="50%" stopColor="#451A03" />
        <stop offset="100%" stopColor="#1C0A02" />
      </linearGradient>
    </defs>
    {/* Soft Glow Amber */}
    <circle cx="48" cy="52" r="26" fill="#D97706" opacity="0.14" />
    {/* Tutup Logam Ulir Hitam Matte */}
    <rect x="42" y="10" width="12" height="7" rx="2" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
    {/* Leher Botol Kaca Amber */}
    <path d="M43 17L36 30H60L53 17H43Z" fill="#78350F" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
    {/* Badan Botol Apothecary Berbahu Tegak */}
    <rect
      x="33"
      y="30"
      width="30"
      height="54"
      rx="5"
      fill="url(#apothecary-amber)"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="2"
    />
    {/* Label Craft Minimalis Kertas Textured */}
    <rect x="36" y="42" width="24" height="30" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
    {/* Garis Tipografi Minimalis */}
    <line x1="40" y1="48" x2="56" y2="48" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
    <line x1="42" y1="54" x2="54" y2="54" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="44" y1="59" x2="52" y2="59" stroke="#78350F" strokeWidth="1" strokeLinecap="round" />
    <rect x="45" y="64" width="6" height="4" rx="1" fill="#B45309" />
    {/* Refleksi Kaca Halus */}
    <path d="M35 34L37 80" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* =============================================================================
   MAPPING 15 SKU PRODUK KE ILUSTRASI VEKTOR & KARAKTER PENCAHAYAAN
============================================================================= */

export interface ProductVisualMeta {
  component: React.ComponentType<{ className?: string }>;
  radialGlowColor: string; // Warna pencahayaan radial studio
  highlightColor: string;
}

export function getProductVisualMeta(product: Product): ProductVisualMeta {
  const id = product.id.toUpperCase();
  const name = product.name.toLowerCase();

  // 1. Kopi Susu Gula Aren
  if (id === "PRD-001" || name.includes("gula aren")) {
    return {
      component: KopiSusuGulaArenSvg,
      radialGlowColor: "rgba(245, 158, 11, 0.16)",
      highlightColor: "#F59E0B",
    };
  }

  // 2. Espresso Single Origin
  if (id === "PRD-002" || (name.includes("espresso") && !name.includes("latte"))) {
    return {
      component: EspressoSingleOriginSvg,
      radialGlowColor: "rgba(217, 119, 6, 0.18)",
      highlightColor: "#D97706",
    };
  }

  // 3. Caffe Latte
  if (id === "PRD-003" || name.includes("caffe latte") || name.includes("caffe")) {
    return {
      component: CaffeLatteSvg,
      radialGlowColor: "rgba(245, 158, 11, 0.15)",
      highlightColor: "#FBBF24",
    };
  }

  // 4. Americano Ice
  if (id === "PRD-004" || name.includes("americano")) {
    return {
      component: AmericanoIceSvg,
      radialGlowColor: "rgba(20, 184, 166, 0.15)",
      highlightColor: "#14B8A6",
    };
  }

  // 5. Matcha Latte Signature
  if (id === "PRD-005" || name.includes("matcha")) {
    return {
      component: MatchaLatteSignatureSvg,
      radialGlowColor: "rgba(16, 185, 129, 0.20)",
      highlightColor: "#10B981",
    };
  }

  // 6. Earl Grey Milk Tea
  if (id === "PRD-006" || name.includes("earl grey") || name.includes("milk tea")) {
    return {
      component: EarlGreyMilkTeaSvg,
      radialGlowColor: "rgba(245, 158, 11, 0.15)",
      highlightColor: "#F59E0B",
    };
  }

  // 7. Butter Croissant
  if (id === "PRD-007" || name.includes("croissant")) {
    return {
      component: ButterCroissantSvg,
      radialGlowColor: "rgba(251, 191, 36, 0.18)",
      highlightColor: "#FBBF24",
    };
  }

  // 8. Pain Au Chocolat
  if (id === "PRD-008" || name.includes("chocolat")) {
    return {
      component: PainAuChocolatSvg,
      radialGlowColor: "rgba(217, 119, 6, 0.18)",
      highlightColor: "#D97706",
    };
  }

  // 9. Smoked Beef Sandwich
  if (id === "PRD-009" || name.includes("sandwich")) {
    return {
      component: SmokedBeefSandwichSvg,
      radialGlowColor: "rgba(245, 158, 11, 0.16)",
      highlightColor: "#F59E0B",
    };
  }

  // 10. Cinnamon Roll
  if (id === "PRD-010" || name.includes("cinnamon")) {
    return {
      component: CinnamonRollSvg,
      radialGlowColor: "rgba(217, 119, 6, 0.16)",
      highlightColor: "#D97706",
    };
  }

  // 11. Choco Chip Cookies
  if (id === "PRD-011" || name.includes("cookie")) {
    return {
      component: ChocoChipCookiesSvg,
      radialGlowColor: "rgba(245, 158, 11, 0.16)",
      highlightColor: "#F59E0B",
    };
  }

  // 12. Almond Crispy Cheese
  if (id === "PRD-012" || name.includes("crispy") || name.includes("almond")) {
    return {
      component: AlmondCrispyCheeseSvg,
      radialGlowColor: "rgba(250, 204, 21, 0.18)",
      highlightColor: "#FACC15",
    };
  }

  // 13. Keripik Kentang Truffle
  if (id === "PRD-013" || name.includes("keripik") || name.includes("truffle")) {
    return {
      component: KeripikKentangTruffleSvg,
      radialGlowColor: "rgba(245, 158, 11, 0.14)",
      highlightColor: "#F59E0B",
    };
  }

  // 14. Air Mineral Prima 500ml
  if (id === "PRD-014" || name.includes("mineral") || name.includes("prima")) {
    return {
      component: AirMineralPrimaSvg,
      radialGlowColor: "rgba(2, 132, 199, 0.20)",
      highlightColor: "#38BDF8",
    };
  }

  // 15. Cold Brew Signature Bottle
  if (id === "PRD-015" || name.includes("cold brew")) {
    return {
      component: ColdBrewSignatureSvg,
      radialGlowColor: "rgba(217, 119, 6, 0.18)",
      highlightColor: "#D97706",
    };
  }

  // Default fallback
  return {
    component: KopiSusuGulaArenSvg,
    radialGlowColor: "rgba(20, 184, 166, 0.15)",
    highlightColor: "#14B8A6",
  };
}

// Helper langsung untuk mengambil komponen ilustrasi
export function getProductIllustration(product: Product, className = "h-20 w-20"): React.ReactNode {
  const meta = getProductVisualMeta(product);
  const Component = meta.component;
  return <Component className={className} />;
}
