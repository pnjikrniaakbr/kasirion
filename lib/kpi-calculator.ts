/**
 * lib/kpi-calculator.ts
 * Single source of truth untuk kalkulasi matematis 12 KPI Balanced Scorecard (K01–K12),
 * evaluasi status Traffic Light (GREEN, YELLOW, RED), serta agregasi worst-child sasaran strategis.
 * Mengacu pada context/PRD.md & context/RULES.md
 */

import type {
  AppData,
  KpiId,
  KpiResult,
  KpiStatus,
  PerspectiveId,
  PerspectiveSummary,
  StrategicObjective,
  StrategicObjectiveId,
} from "@/types/bsc";

/**
 * Perlindungan pembagian nol aman (Division by Zero Guard)
 * Mengembalikan fallback jika penyebut 0, NaN, atau tak hingga.
 */
export function safeDiv(numerator: number, denominator: number, fallback = 0): number {
  if (
    denominator === 0 ||
    !Number.isFinite(denominator) ||
    Number.isNaN(denominator) ||
    Number.isNaN(numerator)
  ) {
    return fallback;
  }
  return numerator / denominator;
}

/**
 * Evaluasi status Traffic Light berdasarkan arah metrik
 */
export function evaluateStatus(
  value: number,
  kpiId: KpiId
): KpiStatus {
  switch (kpiId) {
    case "K01": // Cash Variance Rate (lower is better, target: 0%)
      if (value <= 0.0001) return "GREEN";
      if (value <= 0.5) return "YELLOW";
      return "RED";

    case "K02": // Queue Wait Time (lower is better, target: <= 120s)
      if (value <= 120) return "GREEN";
      if (value <= 180) return "YELLOW";
      return "RED";

    case "K03": // Median Duration (lower is better, target: <= 45s)
      if (value <= 45) return "GREEN";
      if (value <= 60) return "YELLOW";
      return "RED";

    case "K04": // Payment Success Rate (higher is better, target: >= 98%)
      if (value >= 98) return "GREEN";
      if (value >= 95) return "YELLOW";
      return "RED";

    case "K05": // Closing Duration (lower is better, target: <= 15m)
      if (value <= 15) return "GREEN";
      if (value <= 25) return "YELLOW";
      return "RED";

    case "K06": // System Uptime (higher is better, target: >= 99%)
      if (value >= 99) return "GREEN";
      if (value >= 97) return "YELLOW";
      return "RED";

    case "K07": // Sandbox Pass Rate (higher is better, target: >= 90%)
      if (value >= 90) return "GREEN";
      if (value >= 80) return "YELLOW";
      return "RED";

    case "K08": // Onboarding Duration (lower is better, target: <= 3 days)
      if (value <= 3) return "GREEN";
      if (value <= 5) return "YELLOW";
      return "RED";

    case "K09": // Customer CSAT (higher is better, target: >= 4.5)
      if (value >= 4.5) return "GREEN";
      if (value >= 3.8) return "YELLOW";
      return "RED";

    case "K10": // Blind Closing Compliance (exact, target: 100%)
      if (value >= 100) return "GREEN";
      if (value >= 90) return "YELLOW";
      return "RED";

    case "K11": // Inventory Accuracy (higher is better, target: >= 98%)
      if (value >= 98) return "GREEN";
      if (value >= 95) return "YELLOW";
      return "RED";

    case "K12": // Usability Score SUS (higher is better, target: >= 80)
      if (value >= 80) return "GREEN";
      if (value >= 68) return "YELLOW";
      return "RED";
  }
}

/**
 * Menghitung seluruh 12 KPI murni dari snapshot AppData
 */
export function calculateAllKpis(data: AppData): Record<KpiId, KpiResult> {
  const { products, transactions, shifts, incidents, staffMetrics } = data;

  // --- K01: Tingkat Selisih Kas ---
  const totalExpectedCash = shifts.reduce((sum, s) => sum + (s.expectedCash || 0), 0);
  const totalVarianceAmount = shifts.reduce((sum, s) => sum + (s.varianceAmount || 0), 0);
  // Jika ada shift baru yang ditutup pada sesi operasional (> 14 shift demo),
  // evaluasi status K01 menggunakan hasil rekonsiliasi shift terbaru
  const latestShift = shifts.length > 0 ? shifts[0] : null;
  const k01Value =
    shifts.length > 14 && latestShift
      ? latestShift.variancePercentage
      : safeDiv(totalVarianceAmount, totalExpectedCash) * 100;
  const k01Status = evaluateStatus(k01Value, "K01");

  // --- K02: Rata-rata Waktu Tunggu Antrean ---
  const totalQueueWait = transactions.reduce((sum, t) => sum + (t.queueWaitSeconds || 0), 0);
  const k02Value = safeDiv(totalQueueWait, transactions.length, 0);
  const k02Status = evaluateStatus(k02Value, "K02");

  // --- K03: Median Durasi Transaksi Kasir ---
  let k03Value = 0;
  if (transactions.length > 0) {
    const sortedDurations = [...transactions.map((t) => t.durationSeconds || 0)].sort(
      (a, b) => a - b
    );
    const mid = Math.floor(sortedDurations.length / 2);
    k03Value =
      sortedDurations.length % 2 !== 0
        ? sortedDurations[mid]
        : (sortedDurations[mid - 1] + sortedDurations[mid]) / 2;
  }
  const k03Status = evaluateStatus(k03Value, "K03");

  // --- K04: Tingkat Keberhasilan Pembayaran ---
  const successPayments = transactions.filter((t) => t.paymentStatus === "SUCCESS").length;
  const k04Value = safeDiv(successPayments, transactions.length, 100) * 100;
  const k04Status = evaluateStatus(k04Value, "K04");

  // --- K05: Durasi Proses Closing Shift ---
  const totalClosingMinutes = shifts.reduce(
    (sum, s) => sum + (s.closingDurationMinutes || 0),
    0
  );
  const k05Value = safeDiv(totalClosingMinutes, shifts.length, 0);
  const k05Status = evaluateStatus(k05Value, "K05");

  // --- K06: Ketersediaan Layanan POS (System Uptime) ---
  const standardOperationalMinutes = 7 * 720; // 7 hari operasional standar = 5.040 mnt
  const totalOperational =
    incidents.length > 0 && incidents[0].totalOperationalMinutes > 0
      ? incidents[0].totalOperationalMinutes
      : standardOperationalMinutes;
  const totalDowntime = incidents.reduce((sum, i) => sum + (i.downtimeMinutes || 0), 0);
  const netOperational = Math.max(0, totalOperational - totalDowntime);
  const k06Value = safeDiv(netOperational, totalOperational, 1) * 100;
  const k06Status = evaluateStatus(k06Value, "K06");

  // --- K07: Tingkat Kelulusan Tugas Simulasi Kasir ---
  const totalSandboxPass = staffMetrics.reduce(
    (sum, m) => sum + (m.sandboxPassRate || 0),
    0
  );
  const k07Value = safeDiv(totalSandboxPass, staffMetrics.length, 0);
  const k07Status = evaluateStatus(k07Value, "K07");

  // --- K08: Rata-rata Lama Adaptasi / Pelatihan Kasir Baru ---
  const totalOnboardingDays = staffMetrics.reduce(
    (sum, m) => sum + (m.onboardingDays || 0),
    0
  );
  const k08Value = safeDiv(totalOnboardingDays, staffMetrics.length, 0);
  const k08Status = evaluateStatus(k08Value, "K08");

  // --- K09: Skor Kepuasan Pelanggan (CSAT) ---
  const ratedTransactions = transactions.filter((t) => t.customerRating !== null);
  const totalRatings = ratedTransactions.reduce(
    (sum, t) => sum + (t.customerRating || 0),
    0
  );
  const k09Value = safeDiv(totalRatings, ratedTransactions.length, 5);
  const k09Status = evaluateStatus(k09Value, "K09");

  // --- K10: Tingkat Kepatuhan SOP Tutup Kasir ---
  const compliantShifts = shifts.filter((s) => s.isBlindClosingCompliant).length;
  const k10Value = safeDiv(compliantShifts, shifts.length, 1) * 100;
  const k10Status = evaluateStatus(k10Value, "K10");

  // --- K11: Akurasi Stok Persediaan ---
  const accurateStockSkus = products.filter(
    (p) => p.systemStock === p.physicalStock
  ).length;
  const k11Value = safeDiv(accurateStockSkus, products.length, 1) * 100;
  const k11Status = evaluateStatus(k11Value, "K11");

  // --- K12: Skor Kemudahan Antarmuka (SUS) ---
  const totalUsability = staffMetrics.reduce(
    (sum, m) => sum + (m.usabilityScore || 0),
    0
  );
  const k12Value = safeDiv(totalUsability, staffMetrics.length, 0);
  const k12Status = evaluateStatus(k12Value, "K12");

  return {
    K01: {
      id: "K01",
      code: "K01",
      name: "Tingkat Selisih Kas",
      perspective: "financial",
      perspectiveLabel: "Finansial",
      strategicObjectiveId: "F01",
      strategicObjective: "Menjamin akurasi penerimaan kas operasional",
      value: k01Value,
      formattedValue: `${k01Value.toFixed(2)}%`,
      unit: "%",
      target: "0%",
      status: k01Status,
      formula: "(|Kas Fisik - Kas Sistem| / Total Penjualan Tunai) * 100%",
      description: "Toleransi selisih kas fisik vs pencatatan sistem pada penutupan shift",
      detailBreakdown: {
        totalVariance: totalVarianceAmount,
        totalExpected: totalExpectedCash,
      },
    },
    K02: {
      id: "K02",
      code: "K02",
      name: "Rata-rata Waktu Tunggu Antrean",
      perspective: "customer",
      perspectiveLabel: "Pelanggan",
      strategicObjectiveId: "C01",
      strategicObjective: "Mempercepat layanan transaksi & minimalkan antrean",
      value: k02Value,
      formattedValue: `${Math.round(k02Value)} dtk`,
      unit: "detik",
      target: "<= 120 detik",
      status: k02Status,
      formula: "Total Waktu Tunggu Antrean / Jumlah Transaksi",
      description: "Waktu tunggu pelanggan di meja kasir sebelum transaksi dimulai",
      detailBreakdown: {
        totalWaitSeconds: totalQueueWait,
        transactionCount: transactions.length,
      },
    },
    K03: {
      id: "K03",
      code: "K03",
      name: "Median Durasi Transaksi Kasir",
      perspective: "internal_process",
      perspectiveLabel: "Proses Internal",
      strategicObjectiveId: "I01",
      strategicObjective: "Optimalisasi kecepatan pemrosesan & rekonsiliasi",
      value: k03Value,
      formattedValue: `${Math.round(k03Value)} dtk`,
      unit: "detik",
      target: "<= 45 detik",
      status: k03Status,
      formula: "Nilai tengah (median) durasi pemindaian hingga struk tercetak",
      description: "Kecepatan kasir melayani satu transaksi pelanggan",
      detailBreakdown: {
        medianSeconds: k03Value,
        sampleCount: transactions.length,
      },
    },
    K04: {
      id: "K04",
      code: "K04",
      name: "Tingkat Keberhasilan Pembayaran",
      perspective: "internal_process",
      perspectiveLabel: "Proses Internal",
      strategicObjectiveId: "I01",
      strategicObjective: "Optimalisasi kecepatan pemrosesan & rekonsiliasi",
      value: k04Value,
      formattedValue: `${k04Value.toFixed(1)}%`,
      unit: "%",
      target: ">= 98%",
      status: k04Status,
      formula: "(Jumlah Pembayaran Berhasil / Total Percobaan) * 100%",
      description: "Keandalan gateway QRIS dan kelancaran pembayaran tunai",
      detailBreakdown: {
        successCount: successPayments,
        totalAttempts: transactions.length,
      },
    },
    K05: {
      id: "K05",
      code: "K05",
      name: "Durasi Proses Closing Shift",
      perspective: "internal_process",
      perspectiveLabel: "Proses Internal",
      strategicObjectiveId: "I01",
      strategicObjective: "Optimalisasi kecepatan pemrosesan & rekonsiliasi",
      value: k05Value,
      formattedValue: `${k05Value.toFixed(1)} mnt`,
      unit: "menit",
      target: "<= 15 menit",
      status: k05Status,
      formula: "Rata-rata waktu penyelesaian rekonsiliasi tutup shift (menit)",
      description: "Efisiensi kasir menjalankan prosedur tutup buku harian",
      detailBreakdown: {
        totalClosingMinutes,
        shiftCount: shifts.length,
      },
    },
    K06: {
      id: "K06",
      code: "K06",
      name: "Ketersediaan Layanan POS (Uptime)",
      perspective: "internal_process",
      perspectiveLabel: "Proses Internal",
      strategicObjectiveId: "I02",
      strategicObjective: "Keandalan sistem POS & akurasi stok real-time",
      value: k06Value,
      formattedValue: `${k06Value.toFixed(2)}%`,
      unit: "%",
      target: ">= 99%",
      status: k06Status,
      formula: "((Total Menit Operasional - Downtime) / Total Menit Operasional) * 100%",
      description: "Keandalan aplikasi POS bebas dari gangguan teknis dan jaringan",
      detailBreakdown: {
        totalOperationalMinutes: totalOperational,
        downtimeMinutes: totalDowntime,
      },
    },
    K07: {
      id: "K07",
      code: "K07",
      name: "Tingkat Kelulusan Simulasi Kasir",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      strategicObjectiveId: "L01",
      strategicObjective: "Meningkatkan kompetensi simulasi kasir baru",
      value: k07Value,
      formattedValue: `${k07Value.toFixed(1)}%`,
      unit: "%",
      target: ">= 90%",
      status: k07Status,
      formula: "Rata-rata persentase kelulusan skenario simulasi kasir",
      description: "Tingkat penguasaan SOP operasional kasir baru pada mode sandbox",
      detailBreakdown: {
        staffCount: staffMetrics.length,
      },
    },
    K08: {
      id: "K08",
      code: "K08",
      name: "Rata-rata Lama Adaptasi Kasir",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      strategicObjectiveId: "L02",
      strategicObjective: "Mempercepat waktu adaptasi kasir baru",
      value: k08Value,
      formattedValue: `${k08Value.toFixed(1)} hari`,
      unit: "hari",
      target: "<= 3 hari",
      status: k08Status,
      formula: "Rata-rata hari pelatihan hingga kasir siap bertugas mandiri",
      description: "Kecepatan on-boarding kasir baru mengoperasikan sistem POS",
      detailBreakdown: {
        staffCount: staffMetrics.length,
      },
    },
    K09: {
      id: "K09",
      code: "K09",
      name: "Skor Kepuasan Pelanggan (CSAT)",
      perspective: "customer",
      perspectiveLabel: "Pelanggan",
      strategicObjectiveId: "C02",
      strategicObjective: "Meningkatkan kepuasan & pengalaman belanja",
      value: k09Value,
      formattedValue: `${k09Value.toFixed(2)} ★`,
      unit: "skor (1-5)",
      target: ">= 4.5",
      status: k09Status,
      formula: "Rata-rata rating bintang kepuasan pelanggan (skala 1–5)",
      description: "Evaluasi pengalaman bertransaksi yang diberikan pelanggan",
      detailBreakdown: {
        ratedTransactions: ratedTransactions.length,
      },
    },
    K10: {
      id: "K10",
      code: "K10",
      name: "Kepatuhan SOP Blind Closing",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      strategicObjectiveId: "L03",
      strategicObjective: "Disiplin kepatuhan SOP tutup kasir",
      value: k10Value,
      formattedValue: `${k10Value.toFixed(1)}%`,
      unit: "%",
      target: "100%",
      status: k10Status,
      formula: "(Shift Blind Closing Sesuai SOP / Total Shift) * 100%",
      description: "Kedisiplinan kasir menghitung fisik uang tanpa melihat angka sistem",
      detailBreakdown: {
        compliantCount: compliantShifts,
        totalShifts: shifts.length,
      },
    },
    K11: {
      id: "K11",
      code: "K11",
      name: "Akurasi Stok Persediaan",
      perspective: "internal_process",
      perspectiveLabel: "Proses Internal",
      strategicObjectiveId: "I02",
      strategicObjective: "Keandalan sistem POS & akurasi stok real-time",
      value: k11Value,
      formattedValue: `${k11Value.toFixed(1)}%`,
      unit: "%",
      target: ">= 98%",
      status: k11Status,
      formula: "(SKU Stok Sistem == Fisik / Total SKU) * 100%",
      description: "Presisi pencatatan persediaan barang saat audit stock opname",
      detailBreakdown: {
        accurateCount: accurateStockSkus,
        totalProducts: products.length,
      },
    },
    K12: {
      id: "K12",
      code: "K12",
      name: "Skor Kemudahan Antarmuka (SUS)",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      strategicObjectiveId: "L04",
      strategicObjective: "Menyediakan antarmuka POS yang intuitif (SUS)",
      value: k12Value,
      formattedValue: `${k12Value.toFixed(1)}`,
      unit: "skor (0-100)",
      target: ">= 80",
      status: k12Status,
      formula: "Rata-rata skor System Usability Scale (SUS skala 0–100)",
      description: "Evaluasi ergonomi dan kemudahan antarmuka bagi pengguna kasir",
      detailBreakdown: {
        staffCount: staffMetrics.length,
      },
    },
  };
}

/**
 * Agregasi worst-child untuk sasaran strategis:
 * Jika salah satu anak RED -> RED.
 * Jika tidak ada RED namun ada YELLOW -> YELLOW.
 * Jika semua anak GREEN -> GREEN.
 */
export function aggregateWorstChildStatus(statuses: KpiStatus[]): KpiStatus {
  if (statuses.length === 0) return "GREEN";
  if (statuses.includes("RED")) return "RED";
  if (statuses.includes("YELLOW")) return "YELLOW";
  return "GREEN";
}

/**
 * Menghitung status seluruh sasaran strategis Strategy Map
 */
export function calculateStrategicObjectives(
  kpiResults: Record<KpiId, KpiResult>
): Record<StrategicObjectiveId, StrategicObjective> {
  const objectivesConfig: Array<{
    id: StrategicObjectiveId;
    code: string;
    name: string;
    perspective: PerspectiveId;
    perspectiveLabel: "Finansial" | "Pelanggan" | "Proses Internal" | "Pembelajaran & Pertumbuhan";
    kpiIds: KpiId[];
  }> = [
    {
      id: "F01",
      code: "F01",
      name: "Akurasi Penerimaan Kas",
      perspective: "financial",
      perspectiveLabel: "Finansial",
      kpiIds: ["K01"],
    },
    {
      id: "F02",
      code: "F02",
      name: "Stabilitas Pendapatan",
      perspective: "financial",
      perspectiveLabel: "Finansial",
      kpiIds: ["K01"],
    },
    {
      id: "C01",
      code: "C01",
      name: "Kecepatan Layanan & Antrean",
      perspective: "customer",
      perspectiveLabel: "Pelanggan",
      kpiIds: ["K02"],
    },
    {
      id: "C02",
      code: "C02",
      name: "Kepuasan Pelanggan (CSAT)",
      perspective: "customer",
      perspectiveLabel: "Pelanggan",
      kpiIds: ["K09"],
    },
    {
      id: "I01",
      code: "I01",
      name: "Efisiensi Transaksi & Kasir",
      perspective: "internal_process",
      perspectiveLabel: "Proses Internal",
      kpiIds: ["K03", "K04", "K05"],
    },
    {
      id: "I02",
      code: "I02",
      name: "Keandalan POS & Akurasi Stok",
      perspective: "internal_process",
      perspectiveLabel: "Proses Internal",
      kpiIds: ["K06", "K11"],
    },
    {
      id: "L01",
      code: "L01",
      name: "Kompetensi Simulasi Kasir",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      kpiIds: ["K07"],
    },
    {
      id: "L02",
      code: "L02",
      name: "Kecepatan Adaptasi Kasir",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      kpiIds: ["K08"],
    },
    {
      id: "L03",
      code: "L03",
      name: "Disiplin SOP Blind Closing",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      kpiIds: ["K10"],
    },
    {
      id: "L04",
      code: "L04",
      name: "Ergonomi Antarmuka (SUS)",
      perspective: "learning_growth",
      perspectiveLabel: "Pembelajaran & Pertumbuhan",
      kpiIds: ["K12"],
    },
  ];

  const results: Partial<Record<StrategicObjectiveId, StrategicObjective>> = {};

  objectivesConfig.forEach((cfg) => {
    const childStatuses = cfg.kpiIds.map((id) => kpiResults[id]?.status || "GREEN");
    results[cfg.id] = {
      ...cfg,
      status: aggregateWorstChildStatus(childStatuses),
    };
  });

  return results as Record<StrategicObjectiveId, StrategicObjective>;
}

/**
 * Ringkasan kinerja per 4 perspektif BSC untuk kartu Bento Summary
 */
export function calculatePerspectiveSummaries(
  kpiResults: Record<KpiId, KpiResult>
): Record<PerspectiveId, PerspectiveSummary> {
  const perspectives: Array<{
    id: PerspectiveId;
    label: "Finansial" | "Pelanggan" | "Proses Internal" | "Pembelajaran & Pertumbuhan";
    kpis: KpiId[];
  }> = [
    { id: "financial", label: "Finansial", kpis: ["K01"] },
    { id: "customer", label: "Pelanggan", kpis: ["K02", "K09"] },
    {
      id: "internal_process",
      label: "Proses Internal",
      kpis: ["K03", "K04", "K05", "K06", "K11"],
    },
    {
      id: "learning_growth",
      label: "Pembelajaran & Pertumbuhan",
      kpis: ["K07", "K08", "K10", "K12"],
    },
  ];

  const summaries: Partial<Record<PerspectiveId, PerspectiveSummary>> = {};

  perspectives.forEach((p) => {
    const items = p.kpis.map((kpiId) => kpiResults[kpiId]);
    const greenCount = items.filter((i) => i?.status === "GREEN").length;
    const yellowCount = items.filter((i) => i?.status === "YELLOW").length;
    const redCount = items.filter((i) => i?.status === "RED").length;

    // Bobot penilaian: GREEN = 1.0, YELLOW = 0.6, RED = 0.0
    const weightedScore =
      items.length > 0
        ? ((greenCount * 1.0 + yellowCount * 0.6) / items.length) * 100
        : 100;

    summaries[p.id] = {
      perspective: p.id,
      label: p.label,
      totalKpis: items.length,
      greenCount,
      yellowCount,
      redCount,
      overallStatus: aggregateWorstChildStatus(items.map((i) => i.status)),
      scorePercentage: Math.round(weightedScore),
    };
  });

  return summaries as Record<PerspectiveId, PerspectiveSummary>;
}
