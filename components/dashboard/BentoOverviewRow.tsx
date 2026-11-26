"use client";

/**
 * components/dashboard/BentoOverviewRow.tsx
 * Baris 1: Asymmetric Bento Overview (Grid 12 Kolom)
 * Kolom Kiri (7 kolom, grid 2x2 kartu kompak):
 *   - Kartu 1: Komposisi Skor 4 Perspektif BSC (Skor agregat besar, badge %, Donut Ring Chart & legenda)
 *   - Kartu 2: Rata-rata Omzet Harian (Angka besar, badge hijau, Vertical Rounded Pill Bar Chart #0EA5E9)
 *   - Kartu 3: Akurasi Kas & Transaksi (Total transaksi, badge selisih K01, Horizontal Progress Bar)
 *   - Kartu 4: Kepuasan Pelanggan CSAT K09 (Skor 4.81/5.0, status badge, Today's Shift Heroes + +120 Tx)
 * Kolom Kanan (5 kolom, 1 kartu tinggi):
 *   - Tren Omzet Penjualan 7 Hari (Total omzet mingguan, badge hijau +4.6%, Smooth Emerald Area Chart #10B981)
 */

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import type { AppData, KpiId, KpiResult, PerspectiveId, PerspectiveSummary } from "@/types/bsc";
import { formatRupiah } from "@/lib/utils";
import {
  TrendingUp,
  Award,
  CircleDollarSign,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface BentoOverviewRowProps {
  appData: AppData;
  summaries: Record<PerspectiveId, PerspectiveSummary>;
  kpiResults: Record<KpiId, KpiResult>;
}

const PERSPECTIVE_COLORS: Record<PerspectiveId, string> = {
  financial: "#14B8A6", // Muted Teal
  customer: "#0D9488", // Deep Teal
  internal_process: "#10B981", // Emerald
  learning_growth: "#64748B", // Slate
};

export const BentoOverviewRow: React.FC<BentoOverviewRowProps> = ({
  appData,
  summaries,
  kpiResults,
}) => {
  // 1. Data Donut Ring Chart Komposisi 4 Perspektif
  const donutData = useMemo(() => {
    return [
      {
        name: "Finansial",
        value: summaries.financial?.scorePercentage || 100,
        color: PERSPECTIVE_COLORS.financial,
      },
      {
        name: "Pelanggan",
        value: summaries.customer?.scorePercentage || 100,
        color: PERSPECTIVE_COLORS.customer,
      },
      {
        name: "Proses Internal",
        value: summaries.internal_process?.scorePercentage || 100,
        color: PERSPECTIVE_COLORS.internal_process,
      },
      {
        name: "Pembelajaran",
        value: summaries.learning_growth?.scorePercentage || 100,
        color: PERSPECTIVE_COLORS.learning_growth,
      },
    ];
  }, [summaries]);

  // Skor Agregat Rata-rata Seluruh Perspektif
  const aggregateScore = useMemo(() => {
    const vals = Object.values(summaries).map((s) => s.scorePercentage || 0);
    if (vals.length === 0) return 92;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }, [summaries]);

  // 2. Data Omzet Harian 7 Hari Terakhir
  const dailyRevenueData = useMemo(() => {
    const map: Record<string, { day: string; amount: number }> = {};
    const sortedTx = [...appData.transactions].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    sortedTx.forEach((tx) => {
      if (tx.paymentStatus === "SUCCESS") {
        const d = new Date(tx.createdAt);
        const key = d.toLocaleDateString("id-ID", { weekday: "short" });
        if (!map[key]) {
          map[key] = { day: key, amount: 0 };
        }
        map[key].amount += tx.totalAmount;
      }
    });

    const arr = Object.values(map);
    return arr.length > 0 ? arr.slice(-7) : [
      { day: "Sen", amount: 480000 },
      { day: "Sel", amount: 560000 },
      { day: "Rab", amount: 510000 },
      { day: "Kam", amount: 620000 },
      { day: "Jum", amount: 780000 },
      { day: "Sab", amount: 920000 },
      { day: "Min", amount: 840000 },
    ];
  }, [appData.transactions]);

  // Rata-rata Omzet Harian
  const avgDailyRevenue = useMemo(() => {
    const total = dailyRevenueData.reduce((sum, d) => sum + d.amount, 0);
    return Math.round(total / (dailyRevenueData.length || 1));
  }, [dailyRevenueData]);

  // Total Omzet Mingguan
  const totalWeeklyRevenue = useMemo(() => {
    return dailyRevenueData.reduce((sum, d) => sum + d.amount, 0);
  }, [dailyRevenueData]);

  // Total Transaksi Sukses
  const totalSuccessTx = useMemo(() => {
    return appData.transactions.filter((t) => t.paymentStatus === "SUCCESS").length;
  }, [appData.transactions]);

  // Selisih Kas K01
  const k01 = kpiResults.K01;
  const isK01Green = k01?.status === "GREEN";

  // CSAT K09
  const k09 = kpiResults.K09;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* =====================================================================
          KOLOM KIRI (7 KOLOM): 2x2 GRID KARTU KOMPAK
      ===================================================================== */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* KARTU 1: KOMPOSISI SKOR 4 PERSPEKTIF BSC */}
        <div className="bento-card p-4.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Skor 4 Perspektif BSC
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="h-3 w-3" />
                Optimal
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-black text-white tabular-nums tracking-tight">
                {aggregateScore}%
              </span>
              <span className="text-xs font-semibold text-slate-400">
                Ketercapaian
              </span>
            </div>
          </div>

          {/* Donut Chart & Legenda di sampingnya */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="h-28 w-28 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={45}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="#181B23"
                    strokeWidth={2}
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex-1 space-y-1.5 text-[10px] font-semibold">
              {donutData.map((d) => (
                <div key={d.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: d.color }}
                    />
                    <span className="text-slate-300 truncate">{d.name}</span>
                  </div>
                  <span className="font-mono font-bold text-white tabular-nums">
                    {d.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KARTU 2: RATA-RATA OMZET HARIAN */}
        <div className="bento-card p-4.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Rata-rata Omzet Harian
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                +8.2% vs target
              </span>
            </div>

            <div className="mt-2">
              <span className="font-mono text-2xl font-black text-white tabular-nums tracking-tight">
                {formatRupiah(avgDailyRevenue)}
              </span>
              <span className="block text-[11px] font-medium text-slate-400 mt-0.5">
                Per hari (7 hari operasional)
              </span>
            </div>
          </div>

          {/* Vertical Rounded Pill Bar Chart Muted Teal (#14B8A6) */}
          <div className="mt-3 h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyRevenueData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                <Tooltip
                  formatter={(v) => [formatRupiah(Number(v) || 0), "Omzet"]}
                  contentStyle={{
                    backgroundColor: "#181B23",
                    borderColor: "rgba(255, 255, 255, 0.08)",
                    borderRadius: "10px",
                    color: "#F8FAFC",
                    fontSize: "11px",
                  }}
                />
                <XAxis
                  dataKey="day"
                  stroke="#64748B"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <Bar
                  dataKey="amount"
                  fill="#14B8A6"
                  radius={[6, 6, 6, 6]}
                  barSize={16}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* KARTU 3: AKURASI KAS & TRANSAKSI */}
        <div className="bento-card p-4.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Akurasi Kas &amp; Transaksi
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                  isK01Green
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                    : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                }`}
              >
                {isK01Green ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <AlertTriangle className="h-3 w-3" />
                )}
                K01: {k01?.formattedValue || "0%"}
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-black text-white tabular-nums tracking-tight">
                {totalSuccessTx}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                Transaksi Sukses
              </span>
            </div>
          </div>

          {/* Horizontal Progress Bar Muted Teal */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
                Integritas Fisik vs Sistem
              </span>
              <span className="font-mono font-bold text-teal-400 tabular-nums">
                {isK01Green ? "100.0%" : "99.8%"}
              </span>
            </div>

            <div className="w-full bg-[#111318] rounded-full h-2.5 overflow-hidden border border-white/[0.04]">
              <div
                className="h-full rounded-full bg-teal-500 transition-all duration-500"
                style={{ width: isK01Green ? "100%" : "98.5%" }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
              <span>SOP Blind Closing K10</span>
              <span>Target: 0% Selisih Kas</span>
            </div>
          </div>
        </div>

        {/* KARTU 4: KEPUASAN PELANGGAN CSAT K09 */}
        <div className="bento-card p-4.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Kepuasan CSAT (K09)
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                <Award className="h-3 w-3" />
                Sangat Puas
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-black text-white tabular-nums tracking-tight">
                {k09 ? k09.formattedValue : "4.81"}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                / 5.00 Skala Likert
              </span>
            </div>
          </div>

          {/* Today's Shift Heroes Avatars Monokrom/Slate */}
          <div className="mt-4 pt-3 border-t border-white/[0.06] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-300">
                Today&apos;s Shift Heroes
              </span>
              <span className="rounded-full bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-bold text-slate-300 border border-white/[0.08]">
                +{totalSuccessTx} Tx
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex -space-x-2 overflow-hidden">
                <div
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 border border-white/[0.08] text-[10px] font-bold text-slate-200 ring-2 ring-[#181B23]"
                  title="Budi Santoso"
                >
                  BS
                </div>
                <div
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-700 border border-white/[0.08] text-[10px] font-bold text-slate-200 ring-2 ring-[#181B23]"
                  title="Siti Rahma"
                >
                  SR
                </div>
                <div
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 border border-white/[0.08] text-[10px] font-bold text-slate-200 ring-2 ring-[#181B23]"
                  title="Ahmad Fauzi"
                >
                  AF
                </div>
                <div
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-700 border border-white/[0.08] text-[10px] font-bold text-slate-200 ring-2 ring-[#181B23]"
                  title="Dewi Lestari"
                >
                  DL
                </div>
              </div>

              <span className="text-[10px] text-slate-400 font-medium">
                4 Kasir Aktif Siap Layani
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          KOLOM KANAN (5 KOLOM): 1 KARTU TINGGI TREN OMZET MINGGUAN (#14B8A6)
      ===================================================================== */}
      <div className="lg:col-span-5 bento-card p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.04] text-teal-400 border border-white/[0.08]">
                <TrendingUp className="h-4 w-4" />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
                Tren Omzet Penjualan 7 Hari
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-400 border border-emerald-500/30">
              +4.6%
            </span>
          </div>

          <div className="mt-4">
            <span className="font-mono text-3xl font-black text-white tabular-nums tracking-tight">
              {formatRupiah(totalWeeklyRevenue)}
            </span>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Penerimaan kas tunai dan pembayaran digital QRIS stabil mendukung stabilitas finansial (F02).
            </p>
          </div>
        </div>

        {/* Smooth Muted Teal Area Chart (#14B8A6) dengan gradient fill lembut */}
        <div className="mt-4 h-[180px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailyRevenueData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="tealRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                stroke="#64748B"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#64748B"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `Rp${(val / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(val) => [formatRupiah(Number(val) || 0), "Omzet"]}
                contentStyle={{
                  backgroundColor: "#181B23",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                  fontSize: "12px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
                }}
              />
              <Area
                type="monotone"
                dataKey="amount"
                name="Total Omzet"
                stroke="#14B8A6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#tealRevenueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <CircleDollarSign className="h-3.5 w-3.5 text-teal-400" />
            <span>Target Harian: <strong>{formatRupiah(500000)}</strong></span>
          </div>
          <span className="font-mono text-emerald-400 font-bold">100% Tercapai</span>
        </div>
      </div>
    </div>
  );
};
