# ARCHITECTURE.md — Arsitektur Teknis Kasirion-BSC

## 1. Gambaran Umum Arsitektur
Aplikasi dibangun menggunakan **Next.js 16 (App Router)** dengan pola *Real-Time Reactive Architecture*. Seluruh perubahan data operasional dari modul kasir disimpan ke **Firebase Cloud Firestore** dan langsung dipancarkan kembali melalui *listener* `onSnapshot` ke mesin kalkulasi KPI di sisi klien.

```text
[ Layar Kasir POS & Simulator ]
              │
              ▼ (Write: transactions, shifts, products, incidents)
   [ Firebase Cloud Firestore / In-Memory Mock Store ]
              │
              ▼ (Real-time onSnapshot Listener)
[ Pure KPI Calculator Engine (lib/kpi-calculator.ts) ]
              │
              ├──► [ StrategyMapCanvas (@xyflow/react) ]
              ├──► [ KpiScorecardGrid (K01 - K12) ]
              └──► [ AnalyticsCharts (Recharts) ]
```

## 2. Struktur Direktori Proyek (Root Level)
```text
kasirion-bsc/
├── app/
│   ├── globals.css               # Konfigurasi Tailwind CSS v4 & @xyflow/react style
│   ├── layout.tsx                # Root layout, font setup, dan Sonner Toaster
│   └── page.tsx                  # Kontainer utama dengan switcher Mode Kasir vs Mode Pengelola
├── components/
│   ├── layout/
│   │   └── Navbar.tsx            # Header aplikasi, identitas Usaha XYZ, & Role Switcher
│   ├── pos/
│   │   ├── PosTerminal.tsx       # Katalog produk, keranjang, live timer transaksi, & checkout
│   │   ├── CustomerRatingModal.tsx # Pop-up rating kepuasan pelanggan 1-5 bintang (K09)
│   │   ├── BlindClosingModal.tsx # Modal tutup kasir buta & hitung selisih kas (K01, K05, K10)
│   │   └── ScenarioSimulator.tsx # Panel simulasi insiden downtime, stock opname, & latihan staf
│   └── bsc/
│       ├── StrategyMapCanvas.tsx # Visualisasi React Flow 4 perspektif & panah kausalitas
│       ├── CustomKpiNode.tsx     # Custom node React Flow dengan traffic-light status
│       ├── KpiScorecardGrid.tsx  # Grid 12 KPI lengkap dengan rumus, target, & badge status
│       ├── KpiCard.tsx           # Kartu KPI framer-motion dengan badge & rincian
│       └── AnalyticsCharts.tsx   # Grafik tren omzet & distribusi kinerja per perspektif
├── lib/
│   ├── firebase.ts               # Inisialisasi Firebase App & Firestore SDK
│   ├── mock-store.ts             # In-memory reactive store fallback dengan listener onSnapshot
│   ├── firestore-service.ts      # Layanan CRUD terpusat ke koleksi Cloud Firestore
│   ├── kpi-calculator.ts         # Fungsi kalkulasi murni K01–K12 & status Strategy Map
│   ├── demo-seeder.ts            # Generator data demonstrasi 7 hari Usaha XYZ
│   └── utils.ts                  # Helper formatting mata uang & class merging
└── types/
    ├── firestore.ts              # Skema 5 koleksi Firestore
    └── bsc.ts                    # Definisi interface TypeScript seluruh entitas & hasil KPI
```

## 3. Strategi Sinkronisasi & Performa
- **Single Subscription Hub:** Pendaftaran `onSnapshot` ke 5 koleksi Firestore dipusatkan pada level kontainer utama (`app/page.tsx`) agar tidak terjadi duplikasi koneksi jaringan saat pengguna berpindah tab antara *Mode Kasir* dan *Mode Pengelola*.
- **Memoized KPI Calculation:** Pemanggilan `calculateAllKpis()` dibungkus dengan `useMemo` sehingga perhitungan ulang hanya dieksekusi ketika ada dokumen baru atau pembaruan pada koleksi data.
- **Graceful Zero-Config Fallback:** Jika variabel `.env.local` belum terhubung ke project Firebase aktif, sistem secara otomatis beralih ke `mock-store.ts` tanpa melempar error koneksi, mempertahankan reaktivitas 100% untuk presentasi dan pengujian lokal.
