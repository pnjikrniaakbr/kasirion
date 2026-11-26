/**
 * types/bsc.ts
 * Definisi TypeScript terpusat untuk Balanced Scorecard (BSC), 12 KPI,
 * entitas Firestore, dan pemetaan Strategy Map.
 * Mengacu pada context/PRD.md, context/SCHEMA.md, context/DESIGN.md, & context/RULES.md
 */

import type {
  Product,
  Transaction,
  TransactionItem,
  Shift,
  Incident,
  StaffMetric,
  PaymentMethod,
  PaymentStatus,
  ProductCategory,
  FirestoreCollectionName,
} from "./firestore";

// Re-export entitas Firestore agar modul lain cukup mengimpor dari types/bsc
export type {
  Product,
  Transaction,
  TransactionItem,
  Shift,
  Incident,
  StaffMetric,
  PaymentMethod,
  PaymentStatus,
  ProductCategory,
  FirestoreCollectionName,
};

// Snapshot komprehensif seluruh data aplikasi
export interface AppData {
  products: Product[];
  transactions: Transaction[];
  shifts: Shift[];
  incidents: Incident[];
  staffMetrics: StaffMetric[];
}

// 4 Perspektif Balanced Scorecard
export type PerspectiveId =
  | "financial"
  | "customer"
  | "internal_process"
  | "learning_growth";

export type PerspectiveLabel =
  | "Finansial"
  | "Pelanggan"
  | "Proses Internal"
  | "Pembelajaran & Pertumbuhan";

export interface PerspectiveMeta {
  id: PerspectiveId;
  label: PerspectiveLabel;
  order: number;
  description: string;
}

// Status Traffic Light
export type KpiStatus = "GREEN" | "YELLOW" | "RED";

// Daftar 12 Kode KPI
export type KpiId =
  | "K01"
  | "K02"
  | "K03"
  | "K04"
  | "K05"
  | "K06"
  | "K07"
  | "K08"
  | "K09"
  | "K10"
  | "K11"
  | "K12";

// Sasaran Strategis (Strategic Objectives)
export type StrategicObjectiveId =
  | "F01" // Menjamin akurasi dan integritas penerimaan kas operasional
  | "F02" // Menjaga efisiensi biaya operasional dan stabilitas pendapatan harian
  | "C01" // Mempercepat layanan transaksi dan meminimalkan antrean di meja kasir
  | "C02" // Meningkatkan kepuasan dan pengalaman berbelanja pelanggan
  | "I01" // Mengoptimalkan kecepatan pemrosesan transaksi, pembayaran digital, dan rekonsiliasi shift
  | "I02" // Menjamin keandalan ketersediaan layanan POS (uptime) serta akurasi stok barang real-time
  | "L01" // Meningkatkan kompetensi operasional kasir baru melalui simulasi terstandar
  | "L02" // Mempercepat lama adaptasi/pelatihan kasir baru
  | "L03" // Menegakkan disiplin kepatuhan SOP tutup kasir (Blind Closing)
  | "L04" // Menyediakan antarmuka POS yang intuitif dan ramah pengguna (high usability)
  | "L05"
  | "L06";

export interface StrategicObjective {
  id: StrategicObjectiveId;
  code: string;
  name: string;
  perspective: PerspectiveId;
  perspectiveLabel: PerspectiveLabel;
  kpiIds: KpiId[];
  status: KpiStatus; // Ditentukan oleh aturan worst-child (RED > YELLOW > GREEN)
}

// Metadata Definisi KPI
export interface KpiDefinition {
  id: KpiId;
  code: string; // e.g., "K01"
  name: string; // e.g., "Tingkat Selisih Kas (Cash Variance Rate)"
  perspective: PerspectiveId;
  perspectiveLabel: PerspectiveLabel;
  strategicObjectiveId: StrategicObjectiveId;
  strategicObjective: string;
  unit: string; // "%", "detik", "menit", "hari", "skor (1-5)", "skor (0-100)"
  targetLabel: string; // e.g., "0%", "<= 120 detik"
  formula: string;
  description: string;
  direction: "lower_is_better" | "higher_is_better" | "exact";
}

// Hasil Kalkulasi Aktual Setiap KPI
export interface KpiResult {
  id: KpiId;
  code: string;
  name: string;
  perspective: PerspectiveId;
  perspectiveLabel: PerspectiveLabel;
  strategicObjectiveId: StrategicObjectiveId;
  strategicObjective: string;
  value: number; // Nilai numerik hasil kalkulasi
  formattedValue: string; // String terformat dengan satuan, e.g., "0.25%", "52 detik"
  unit: string;
  target: string;
  status: KpiStatus; // GREEN | YELLOW | RED
  formula: string;
  description: string;
  detailBreakdown?: Record<string, number | string>; // Info pendukung (misal: penyebut, pembilang)
  trend?: "up" | "down" | "neutral";
}

// Data Node untuk Diagram React Flow Strategy Map
export interface StrategyNodeData extends Record<string, unknown> {
  id: string;
  kpiId?: KpiId;
  objectiveId?: StrategicObjectiveId;
  type: "kpi" | "objective";
  code: string;
  name: string;
  perspective: PerspectiveId;
  status: KpiStatus;
  value?: number;
  formattedValue?: string;
  target?: string;
  unit?: string;
  kpiResult?: KpiResult;
}

// Ringkasan Agregat Skor Per-Perspektif
export interface PerspectiveSummary {
  perspective: PerspectiveId;
  label: PerspectiveLabel;
  totalKpis: number;
  greenCount: number;
  yellowCount: number;
  redCount: number;
  overallStatus: KpiStatus;
  scorePercentage: number; // 0-100%
}
