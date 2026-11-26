"use client";

/**
 * components/dashboard/AnalyticsCharts.tsx
 * Grafik analitik tren eksekutif Recharts bertema Midnight Obsidian & Luminous Glass
 * Tooltip gelap presisi, fill gradient bercahaya, dan garis grid slate-800.
 */

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";
import type { AppData, PerspectiveId, PerspectiveSummary } from "@/types/bsc";
import { formatRupiah } from "@/lib/utils";
import { TrendingUp, BarChart3, Activity } from "lucide-react";

interface AnalyticsChartsProps {
  appData: AppData;
  summaries: Record<PerspectiveId, PerspectiveSummary>;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({
  appData,
  summaries,
}) => {
  // Olah tren omzet transaksi per hari (7 hari terakhir)
  const revenueTrendData = useMemo(() => {
    const dailyMap: Record<
      string,
      { date: string; displayDate: string; tunai: number; qris: number; total: number }
    > = {};

    const sortedTx = [...appData.transactions].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    sortedTx.forEach((tx) => {
      const d = new Date(tx.createdAt);
      const key = `${d.getFullYear()}-${(d.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${d.getDate().toString().padStart(2, "0")}`;
      const displayDate = d.toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
      });

      if (!dailyMap[key]) {
        dailyMap[key] = { date: key, displayDate, tunai: 0, qris: 0, total: 0 };
      }

      if (tx.paymentStatus === "SUCCESS") {
        if (tx.paymentMethod === "TUNAI") {
          dailyMap[key].tunai += tx.totalAmount;
        } else {
          dailyMap[key].qris += tx.totalAmount;
        }
        dailyMap[key].total += tx.totalAmount;
      }
    });

    return Object.values(dailyMap).slice(-7);
  }, [appData.transactions]);

  // Data perbandingan performa 4 perspektif BSC
  const perspectiveChartData = useMemo(() => {
    return [
      {
        perspektif: "Finansial",
        skor: summaries.financial?.scorePercentage || 0,
        target: 100,
      },
      {
        perspektif: "Pelanggan",
        skor: summaries.customer?.scorePercentage || 0,
        target: 100,
      },
      {
        perspektif: "Proses Internal",
        skor: summaries.internal_process?.scorePercentage || 0,
        target: 100,
      },
      {
        perspektif: "Pembelajaran",
        skor: summaries.learning_growth?.scorePercentage || 0,
        target: 100,
      },
    ];
  }, [summaries]);

  // Data korelasi durasi transaksi kasir vs waktu tunggu antrean
  const serviceSpeedData = useMemo(() => {
    const dailySpeeds: Record<
      string,
      { displayDate: string; waitSum: number; durSum: number; count: number }
    > = {};

    appData.transactions.forEach((tx) => {
      const d = new Date(tx.createdAt);
      const key = d.toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
      });

      if (!dailySpeeds[key]) {
        dailySpeeds[key] = { displayDate: key, waitSum: 0, durSum: 0, count: 0 };
      }
      dailySpeeds[key].waitSum += tx.queueWaitSeconds || 0;
      dailySpeeds[key].durSum += tx.durationSeconds || 0;
      dailySpeeds[key].count += 1;
    });

    return Object.values(dailySpeeds)
      .slice(-7)
      .map((item) => ({
        hari: item.displayDate,
        antrean: Math.round(item.waitSum / (item.count || 1)),
        kasir: Math.round(item.durSum / (item.count || 1)),
      }));
  }, [appData.transactions]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Grafik 1: Tren Omzet Penjualan (Tunai vs QRIS) */}
      <div className="rounded-2xl border border-white/[0.06] bg-[#181B23] p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] text-teal-400 border border-white/[0.08]">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">
                Tren Omzet Penjualan 7 Hari
              </h3>
              <p className="text-xs font-medium text-slate-400">
                Penerimaan kas Tunai vs pembayaran non-tunai QRIS
              </p>
            </div>
          </div>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueTrendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222634" vertical={false} />
              <XAxis dataKey="displayDate" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#64748B"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `Rp${(val / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(val) => [formatRupiah(Number(val) || 0), ""]}
                contentStyle={{
                  backgroundColor: "#181B23",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                  fontSize: "12px",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6)",
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                iconType="circle"
              />
              <Bar dataKey="tunai" name="Kas Tunai" fill="#64748B" radius={[5, 5, 0, 0]} stackId="a" />
              <Bar dataKey="qris" name="QRIS Digital" fill="#14B8A6" radius={[5, 5, 0, 0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grafik 2: Performa Skor 4 Perspektif Balanced Scorecard */}
      <div className="rounded-2xl border border-white/[0.06] bg-[#181B23] p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] text-teal-400 border border-white/[0.08]">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">
                Pencapaian Skor 4 Perspektif BSC
              </h3>
              <p className="text-xs font-medium text-slate-400">
                Persentase ketercapaian target 100% per perspektif
              </p>
            </div>
          </div>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={perspectiveChartData}
              layout="vertical"
              margin={{ top: 10, right: 20, left: 35, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#222634" horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 100]}
                stroke="#64748B"
                fontSize={11}
                tickFormatter={(v) => `${v}%`}
              />
              <YAxis
                type="category"
                dataKey="perspektif"
                stroke="#94A3B8"
                fontSize={11}
                fontWeight={600}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(val) => [`${val}%`, "Skor Pencapaian"]}
                contentStyle={{
                  backgroundColor: "#181B23",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                  fontSize: "12px",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6)",
                }}
              />
              <Bar
                dataKey="skor"
                name="Skor Aktual (%)"
                fill="#14B8A6"
                radius={[0, 6, 6, 0]}
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grafik 3: Analisis Kecepatan Layanan Kasir vs Waktu Antrean */}
      <div className="rounded-2xl border border-white/[0.06] bg-[#181B23] p-5 shadow-lg lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] text-teal-400 border border-white/[0.08]">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">
                Analisis Kecepatan Kasir (K03) vs Waktu Tunggu Antrean (K02)
              </h3>
              <p className="text-xs font-medium text-slate-400">
                Korelasi durasi transaksi kasir terhadap waktu antrean pelanggan (detik)
              </p>
            </div>
          </div>
        </div>

        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={serviceSpeedData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAntrean" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64748B" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#64748B" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorKasir" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#222634" vertical={false} />
              <XAxis dataKey="hari" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#64748B"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `${val}s`}
              />
              <Tooltip
                formatter={(val) => [`${val} detik`, ""]}
                contentStyle={{
                  backgroundColor: "#181B23",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                  fontSize: "12px",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6)",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} iconType="circle" />
              <Area
                type="monotone"
                dataKey="kasir"
                name="Durasi Pemrosesan Kasir (K03)"
                stroke="#14B8A6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorKasir)"
              />
              <Area
                type="monotone"
                dataKey="antrean"
                name="Waktu Tunggu Antrean (K02)"
                stroke="#64748B"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#colorAntrean)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
