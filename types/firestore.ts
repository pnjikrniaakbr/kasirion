/**
 * types/firestore.ts
 * Skema 5 koleksi utama Cloud Firestore untuk Kasirion-BSC
 * Sesuai context/SCHEMA.md
 */

export type ProductCategory = "Minuman" | "Makanan" | "Snack";

export interface Product {
  id: string; // e.g., "PRD-001"
  name: string;
  category: ProductCategory | string;
  price: number; // Rupiah
  systemStock: number; // Stok tercatat di sistem
  physicalStock: number; // Stok fisik aktual (stock opname)
  updatedAt: string; // ISO 8601 string / Timestamp representation
}

export interface TransactionItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
}

export type PaymentMethod = "TUNAI" | "QRIS";
export type PaymentStatus = "SUCCESS" | "FAILED";

export interface Transaction {
  id: string;
  attemptId: string; // Mencegah duplikasi omzet saat retry
  items: TransactionItem[];
  totalAmount: number; // Rupiah
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  queueWaitSeconds: number; // K02 (Queue Wait Time)
  durationSeconds: number; // K03 (Transaction Duration)
  customerRating: number | null; // K09 (1-5 or null jika dilewati)
  createdAt: string; // ISO 8601 string
}

export interface Shift {
  id: string;
  cashierName: string;
  expectedCash: number; // Penjualan tunai tercatat sistem
  actualPhysicalCash: number; // Input fisik kasir (blind closing)
  varianceAmount: number; // Math.abs(actualPhysicalCash - expectedCash)
  variancePercentage: number; // K01 (Variance %)
  closingDurationMinutes: number; // K05 (Closing duration in minutes)
  isBlindClosingCompliant: boolean; // K10 (Blind closing SOP compliance)
  closedAt: string; // ISO 8601 string
}

export interface Incident {
  id: string;
  description: string;
  downtimeMinutes: number; // K06
  totalOperationalMinutes: number; // Default: 720 menit/hari
  recordedAt: string; // ISO 8601 string
}

export interface StaffMetric {
  id: string;
  cashierName: string;
  sandboxPassRate: number; // K07 (0-100%)
  onboardingDays: number; // K08 (Hari adaptasi)
  usabilityScore: number; // K12 (SUS scale 0-100)
  evaluatedAt: string; // ISO 8601 string
}

export type FirestoreCollectionName =
  | "products"
  | "transactions"
  | "shifts"
  | "incidents"
  | "staff_metrics";
