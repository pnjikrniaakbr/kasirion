# AGENTS.md — Panduan Arsitektur & Konvensi Agen AI

## Profil Proyek
- **Nama Aplikasi:** `kasirion-bsc`
- **Judul Akademik:** Perancangan Strategy Map dan Indikator Kinerja Kunci (KPI) Sistem Point of Sale (POS) Berbasis Balanced Scorecard pada Usaha XYZ
- **Domain:** Perencanaan Strategi Sistem Informasi (PSSI) — Kuadran McFarlan: **Factory**

## Tech Stack Terpasang
- **Core Framework:** Next.js 16 (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 + `clsx` + `tailwind-merge`
- **Animasi:** Framer Motion (`framer-motion`)
- **Visualisasi & Diagram:** React Flow (`@xyflow/react`) & Recharts (`recharts`)
- **Database Backend:** Firebase Cloud Firestore (`firebase/firestore`)
- **Ikon & Toast:** Lucide React (`lucide-react`) & Sonner (`sonner`)

## Konvensi Penamaan & Struktur
- **Komponen React:** `PascalCase.tsx` (contoh: `PosTerminal.tsx`, `StrategyMapCanvas.tsx`)
- **Modul Logika & Layanan:** `kebab-case.ts` (contoh: `kpi-calculator.ts`, `firestore-service.ts`)
- **Definisi Tipe:** Sentralisasi di `src/types/bsc.ts`

## Batasan Penting bagi Agen AI
- Jangan mengubah rumus, satuan, maupun ambang batas target dari ke-12 KPI (`K01`–`K12`) yang telah ditetapkan dalam `context/PRD.md`.
- Pastikan setiap perubahan di modul Kasir POS langsung memengaruhi perhitungan KPI di Dasbor Strategy Map secara *real-time* melalui Cloud Firestore.