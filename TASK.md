# TASK.md — Roadmap Implementasi Kasirion-BSC

## Fase 1: Fondasi Data & Koneksi Cloud Firestore
- [x] Buat file konfigurasi Firebase Client di `lib/firebase.ts` menggunakan variabel lingkungan `NEXT_PUBLIC_FIREBASE_*` dengan fallback reaktif
- [x] Definisikan seluruh interface TypeScript (`Product`, `Transaction`, `Shift`, `Incident`, `StaffMetric`, `KpiResult`, `StrategyNodeData`) di `types/firestore.ts` dan `types/bsc.ts` sesuai `context/SCHEMA.md`
- [x] Buat layanan CRUD Firestore (`lib/firestore-service.ts`), in-memory mock store (`lib/mock-store.ts`), dan generator data demonstrasi 7 hari (`lib/demo-seeder.ts`)

## Fase 2: Engine Kalkulasi 12 KPI & Visualisasi Strategy Map
- [x] Implementasikan fungsi kalkulasi murni untuk `K01` s.d. `K12` beserta penentuan status `GREEN`, `YELLOW`, dan `RED` di `lib/kpi-calculator.ts` lengkap dengan pembagian nol aman (`safeDiv`)
- [x] Implementasikan pemetaan status agregat untuk sasaran strategis pada 4 perspektif BSC (`Finansial`, `Pelanggan`, `Proses Internal`, `Pembelajaran & Pertumbuhan`) dengan aturan penurunan status worst-child
- [x] Bangun komponen diagram interaktif `components/bsc/StrategyMapCanvas.tsx` & `components/bsc/CustomKpiNode.tsx` menggunakan `@xyflow/react` lengkap dengan 4 swimlane dan 11 konektor panah sebab-akibat
- [x] Bangun komponen kartu rincian metrik `components/bsc/KpiScorecardGrid.tsx` & `components/bsc/KpiCard.tsx` serta grafik tren `components/bsc/AnalyticsCharts.tsx` menggunakan `recharts`

## Fase 3: Modul Operasional Kasir (Kuadran Factory)
- [x] Bangun layar transaksi POS (`components/pos/PosTerminal.tsx`) dengan katalog produk, keranjang belanja, *live stopwatch* durasi transaksi (`K03`), dan pilihan metode bayar Tunai/QRIS (`K04`)
- [x] Tambahkan modal survei kepuasan pelanggan 1–5 bintang (`components/pos/CustomerRatingModal.tsx`) setelah transaksi berhasil (`K09`)
- [x] Bangun modal tutup kasir buta (`components/pos/BlindClosingModal.tsx`) untuk input kas fisik dan kalkulasi selisih kas otomatis (`K01`, `K05`, `K10`)
- [x] Bangun panel simulasi skenario (`components/pos/ScenarioSimulator.tsx`) untuk menguji insiden *downtime* (`K06`), *stock opname* (`K11`), dan hasil uji latih kasir (`K07`, `K08`, `K12`)

## Fase 4: Integrasi Navigasi, Animasi & Penyempurnaan
- [x] Satukan seluruh modul pada `app/page.tsx` dengan *real-time listener* `onSnapshot` dari Cloud Firestore & single subscription hub
- [x] Buat komponen `components/layout/Navbar.tsx` untuk beralih cepat antara **Mode Kasir (Operasional)** dan **Mode Pengelola (Dasbor BSC)** serta tombol **Reset / Isi Data Demo**
- [x] Tambahkan transisi animasi `framer-motion` dan notifikasi `sonner` pada setiap perubahan transaksi dan status KPI
- [x] Verifikasi akhir: bebas error TypeScript (`npx tsc --noEmit`) dan lulus uji build produksi Next.js Turbopack (`npm run build`)
