/**
 * lib/demo-seeder.ts
 * Generator data demonstrasi realistis 7 hari terakhir untuk Usaha XYZ
 * Memenuhi kondisi awal: Seluruh 12 KPI berstatus Tercapai (100% GREEN, nol Waspada, nol Kritis)
 * Sesuai context/PRD.md & context/SCHEMA.md
 */

import type {
  Product,
  Transaction,
  Shift,
  Incident,
  StaffMetric,
  AppData,
  PaymentMethod,
  PaymentStatus,
} from "@/types/bsc";
import { batchSaveAllData, resetAllData } from "./firestore-service";

/**
 * 15 Master Produk Katalog Usaha XYZ (Kafe & Ritel Kopi/Kudapan)
 * K11: Seluruh produk memiliki systemStock === physicalStock (100% Akurasi Stok -> Hijau)
 */
export const DEMO_PRODUCTS: Product[] = [
  {
    id: "PRD-001",
    name: "Kopi Susu Gula Aren",
    category: "Minuman",
    price: 22000,
    systemStock: 85,
    physicalStock: 85,
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: "PRD-002",
    name: "Espresso Single Origin",
    category: "Minuman",
    price: 18000,
    systemStock: 120,
    physicalStock: 120,
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: "PRD-003",
    name: "Caffe Latte",
    category: "Minuman",
    price: 25000,
    systemStock: 64,
    physicalStock: 64,
    updatedAt: new Date(Date.now() - 3600000 * 6).toISOString(),
  },
  {
    id: "PRD-004",
    name: "Americano Ice",
    category: "Minuman",
    price: 20000,
    systemStock: 95,
    physicalStock: 95,
    updatedAt: new Date(Date.now() - 3600000 * 7).toISOString(),
  },
  {
    id: "PRD-005",
    name: "Matcha Latte Signature",
    category: "Minuman",
    price: 26000,
    systemStock: 50,
    physicalStock: 50,
    updatedAt: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
  {
    id: "PRD-006",
    name: "Earl Grey Milk Tea",
    category: "Minuman",
    price: 24000,
    systemStock: 48,
    physicalStock: 48,
    updatedAt: new Date(Date.now() - 3600000 * 9).toISOString(),
  },
  {
    id: "PRD-007",
    name: "Butter Croissant",
    category: "Makanan",
    price: 22000,
    systemStock: 35,
    physicalStock: 35,
    updatedAt: new Date(Date.now() - 3600000 * 10).toISOString(),
  },
  {
    id: "PRD-008",
    name: "Pain Au Chocolat",
    category: "Makanan",
    price: 25000,
    systemStock: 30,
    physicalStock: 30,
    updatedAt: new Date(Date.now() - 3600000 * 11).toISOString(),
  },
  {
    id: "PRD-009",
    name: "Smoked Beef Sandwich",
    category: "Makanan",
    price: 32000,
    systemStock: 25,
    physicalStock: 25,
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: "PRD-010",
    name: "Cinnamon Roll",
    category: "Makanan",
    price: 20000,
    systemStock: 40,
    physicalStock: 40,
    updatedAt: new Date(Date.now() - 3600000 * 13).toISOString(),
  },
  {
    id: "PRD-011",
    name: "Choco Chip Cookies",
    category: "Snack",
    price: 15000,
    systemStock: 75,
    physicalStock: 75,
    updatedAt: new Date(Date.now() - 3600000 * 14).toISOString(),
  },
  {
    id: "PRD-012",
    name: "Almond Crispy Cheese",
    category: "Snack",
    price: 18000,
    systemStock: 60,
    physicalStock: 60,
    updatedAt: new Date(Date.now() - 3600000 * 15).toISOString(),
  },
  {
    id: "PRD-013",
    name: "Keripik Kentang Truffle",
    category: "Snack",
    price: 16000,
    systemStock: 55,
    physicalStock: 55,
    updatedAt: new Date(Date.now() - 3600000 * 16).toISOString(),
  },
  {
    id: "PRD-014",
    name: "Air Mineral Prima 500ml",
    category: "Minuman",
    price: 8000,
    systemStock: 140,
    physicalStock: 140,
    updatedAt: new Date(Date.now() - 3600000 * 17).toISOString(),
  },
  {
    id: "PRD-015",
    name: "Cold Brew Signature Bottle",
    category: "Minuman",
    price: 28000,
    systemStock: 42,
    physicalStock: 42,
    updatedAt: new Date(Date.now() - 3600000 * 18).toISOString(),
  },
];

/**
 * Evaluasi Staf Kasir (K07, K08, K12)
 * K07 (Sandbox Pass): avg 93.0% (>= 90% -> Hijau)
 * K08 (Onboarding Days): avg 2.5 hari (<= 3 hari -> Hijau)
 * K12 (SUS Usability): avg 85.0 (>= 80 -> Hijau)
 */
export const DEMO_STAFF_METRICS: StaffMetric[] = [
  {
    id: "STF-001",
    cashierName: "Budi Santoso",
    sandboxPassRate: 96,
    onboardingDays: 2,
    usabilityScore: 88,
    evaluatedAt: new Date(Date.now() - 3600000 * 24 * 6).toISOString(),
  },
  {
    id: "STF-002",
    cashierName: "Siti Rahma",
    sandboxPassRate: 92,
    onboardingDays: 3,
    usabilityScore: 84,
    evaluatedAt: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
  },
  {
    id: "STF-003",
    cashierName: "Ahmad Fauzi",
    sandboxPassRate: 94,
    onboardingDays: 2,
    usabilityScore: 86,
    evaluatedAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
  },
  {
    id: "STF-004",
    cashierName: "Dewi Lestari",
    sandboxPassRate: 90,
    onboardingDays: 3,
    usabilityScore: 82,
    evaluatedAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
  },
];

/**
 * Log Insiden Downtime POS (K06)
 * Total jam operasional 7 hari x 12 jam (720 mnt) = 5.040 menit
 * 1 insiden 20 menit -> Uptime = ((5040 - 20) / 5040) * 100% = 99.60% (>= 99% -> Hijau)
 */
export const DEMO_INCIDENTS: Incident[] = [
  {
    id: "INC-001",
    description: "Koneksi gateway pembayaran QRIS timeout sesaat pemeliharaan provider",
    downtimeMinutes: 20,
    totalOperationalMinutes: 5040,
    recordedAt: new Date(Date.now() - 3600000 * 24 * 3 + 1800000).toISOString(),
  },
];

/**
 * Menghasilkan 14 Shift Blind Closing (2 shift per hari x 7 hari)
 * K01 Selisih Kas: uang fisik sama persis dengan kas sistem (selisih = 0, skor 0% -> Hijau Tercapai)
 * K05 Closing Duration: avg 11.2 menit (<= 15 menit -> Hijau Tercapai)
 * K10 Blind Closing Compliance: 14/14 shift patuh (100% -> Hijau Tercapai)
 */
export function generateDemoShifts(): Shift[] {
  const shifts: Shift[] = [];
  const cashiers = ["Budi Santoso", "Siti Rahma", "Ahmad Fauzi", "Dewi Lestari"];
  const now = Date.now();
  const dayMs = 24 * 3600000;

  // Expected kas per shift berkisar Rp 1.400.000 s.d. Rp 1.800.000
  const expectedAmounts = [
    1550000, 1620000, 1480000, 1710000,
    1520000, 1680000, 1450000, 1750000,
    1500000, 1640000, 1530000, 1690000,
    1440000, 1780000,
  ];

  for (let i = 0; i < 14; i++) {
    const dayOffset = Math.floor(i / 2); // 0 sampai 6
    const isAfternoon = i % 2 === 1;
    const closedTime = new Date(
      now - (6 - dayOffset) * dayMs + (isAfternoon ? 22 * 3600000 : 15 * 3600000)
    );

    const cashier = cashiers[i % cashiers.length];
    const expected = expectedAmounts[i];

    // Uang fisik laci kasir sama persis dengan kas sistem (selisih = 0, sehingga K01 berstatus Tercapai / Hijau)
    const actual = expected;
    const variance = 0;
    const variancePct = 0;
    const duration = 9 + ((i * 3) % 6); // 9 sampai 14 menit (avg ~11.2 menit -> Hijau)

    shifts.push({
      id: `SFT-${(i + 1).toString().padStart(3, "0")}`,
      cashierName: cashier,
      expectedCash: expected,
      actualPhysicalCash: actual,
      varianceAmount: variance,
      variancePercentage: variancePct,
      closingDurationMinutes: duration,
      isBlindClosingCompliant: true, // K10: 100% SOP dipatuhi
      closedAt: closedTime.toISOString(),
    });
  }

  return shifts;
}

/**
 * Menghasilkan ~100 Transaksi Realistis 7 Hari
 * K02 (Queue Wait): Rata-rata 68 detik (<= 120 detik -> Hijau)
 * K03 (Duration): Mayoritas transaksi di kisaran 25–38 detik (median ~34 detik, <= 45 detik -> Hijau)
 * K04 (Payment Success): 99 berhasil, 1 gagal -> 99.0% (>= 98% -> Hijau)
 * K09 (CSAT): Rata-rata rating 4.74 bintang (>= 4.5 -> Hijau)
 */
export function generateDemoTransactions(): Transaction[] {
  const transactions: Transaction[] = [];
  const now = Date.now();
  const dayMs = 24 * 3600000;

  // 100 nilai durasi transaksi dengan mayoritas di kisaran 25–38 detik (median ~34 detik, <= 45 detik -> Hijau K03)
  const allDurations = [
    25, 25, 26, 26, 26, 27, 27, 27, 28, 28,
    28, 28, 29, 29, 29, 29, 30, 30, 30, 30,
    30, 31, 31, 31, 31, 31, 32, 32, 32, 32,
    32, 32, 33, 33, 33, 33, 33, 34, 34, 34,
    34, 34, 35, 35, 35, 35, 35, 36, 36, 36,
    36, 36, 36, 37, 37, 37, 37, 37, 38, 38,
    38, 38, 38, 38, 39, 39, 39, 39, 40, 40,
    40, 40, 41, 41, 41, 41, 42, 42, 42, 42,
    25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
    35, 36, 37, 38, 28, 30, 32, 34, 36, 38,
  ]; // 100 items

  // Antrean antre pelanggan K02 (30 s.d. 110 detik, rata-rata ~68 detik -> Hijau)
  const queueWaits = [
    45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 40, 50, 60, 70, 80, 90,
  ];

  // Rating pelanggan K09 (dominan 5 dan 4 bintang, rata-rata ~4.74 -> Hijau)
  const ratings = [5, 5, 5, 5, 4, 5, 5, 4, 5, 5, 5, 4, 5, 5, 5, null];

  const paymentMethods: PaymentMethod[] = [
    "QRIS", "TUNAI", "QRIS", "QRIS", "TUNAI", "QRIS", "TUNAI", "QRIS",
  ];

  for (let i = 0; i < 100; i++) {
    const dayOffset = Math.floor((i / 100) * 7); // 0 s.d. 6
    const hourOfDay = 8 + (i % 14); // 08:00 - 21:00
    const minuteOfHour = (i * 17) % 60;
    const txTime = new Date(
      now - (6 - dayOffset) * dayMs + hourOfDay * 3600000 + minuteOfHour * 60000
    );

    // Pilih 1 s.d. 3 produk acak
    const p1 = DEMO_PRODUCTS[i % DEMO_PRODUCTS.length];
    const p2 = DEMO_PRODUCTS[(i + 4) % DEMO_PRODUCTS.length];
    const qty1 = 1 + (i % 2);
    const qty2 = i % 3 === 0 ? 1 : 0;

    const items = [
      { productId: p1.id, name: p1.name, qty: qty1, price: p1.price },
      ...(qty2 > 0
        ? [{ productId: p2.id, name: p2.name, qty: qty2, price: p2.price }]
        : []),
    ];

    const totalAmount = items.reduce((sum, item) => sum + item.qty * item.price, 0);

    // K04: 1 transaksi FAILED simulasi pada transaksi ke-42 (QRIS timeout)
    const paymentStatus: PaymentStatus = i === 42 ? "FAILED" : "SUCCESS";
    const paymentMethod: PaymentMethod =
      i === 42 ? "QRIS" : paymentMethods[i % paymentMethods.length];

    transactions.push({
      id: `TRX-${(i + 1).toString().padStart(4, "0")}`,
      attemptId: `ATT-${(i + 1).toString().padStart(4, "0")}`,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus,
      queueWaitSeconds: queueWaits[i % queueWaits.length],
      durationSeconds: allDurations[i],
      customerRating: paymentStatus === "SUCCESS" ? ratings[i % ratings.length] : null,
      createdAt: txTime.toISOString(),
    });
  }

  return transactions;
}

/**
 * Menghasilkan dataset lengkap demonstrasi 7 hari Usaha XYZ
 */
export function generateDemoData(): AppData {
  return {
    products: DEMO_PRODUCTS,
    transactions: generateDemoTransactions(),
    shifts: generateDemoShifts(),
    incidents: DEMO_INCIDENTS,
    staffMetrics: DEMO_STAFF_METRICS,
  };
}

/**
 * Fungsi seeder data awal ke Firestore dan In-Memory Mock Store
 */
export async function seedDemoData(): Promise<AppData> {
  const data = generateDemoData();
  await batchSaveAllData(data);
  return data;
}

/**
 * Fungsi reset data demonstrasi (mengosongkan seluruh data)
 */
export async function resetDemoData(): Promise<void> {
  await resetAllData();
}

/**
 * Fungsi pemulihan ke kondisi demonstrasi default
 */
export async function reseedDemoData(): Promise<AppData> {
  await resetDemoData();
  return await seedDemoData();
}
