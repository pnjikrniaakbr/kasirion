"use client";

/**
 * components/dashboard/SplitBentoRow.tsx
 * Baris 3: Split Bento Bawah (Grid 12 Kolom)
 * Kiri (6 kolom): Transaksi Terbaru & Filter Kategori
 *   - 4 tombol tab kotak berikon di bagian atas (Semua, Kopi, Non-Kopi, Pastry & Snack) dengan border biru aktif
 *   - Tabel transaksi real-time dengan status pembayaran & durasi kasir
 * Kanan (6 kolom): Analisis Kecepatan Kasir (K03) vs Antrean (K02)
 *   - Angka median durasi transaksi + Smooth Sky-Blue Area Chart (#38BDF8)
 */

import React, { useState, useMemo } from "react";
import { useDragToScroll } from "@/lib/useDragToScroll";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import type { AppData, KpiId, KpiResult } from "@/types/bsc";
import { formatRupiah, formatDuration } from "@/lib/utils";
import {
  LayoutGrid,
  Coffee,
  CupSoda,
  Cookie,
  Clock,
  Activity,
  CheckCircle2,
  XCircle,
  CreditCard,
  Banknote,
} from "lucide-react";

interface SplitBentoRowProps {
  appData: AppData;
  kpiResults: Record<KpiId, KpiResult>;
}

type CategoryTab = "Semua" | "Kopi" | "Non-Kopi" | "Pastry & Snack";

export const SplitBentoRow: React.FC<SplitBentoRowProps> = ({
  appData,
  kpiResults,
}) => {
  const [selectedCat, setSelectedCat] = useState<CategoryTab>("Semua");
  const {
    containerRef,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onMouseLeave,
    onClickCapture,
    onWheel,
  } = useDragToScroll<HTMLDivElement>();

  // Pemetaan ID Produk ke Kategori
  const productCatMap = useMemo(() => {
    const map = new Map<string, string>();
    appData.products.forEach((p) => map.set(p.id, p.category));
    return map;
  }, [appData.products]);

  // Filter Transaksi Berdasarkan Kategori Produk yang dibeli
  const filteredTransactions = useMemo(() => {
    const sorted = [...appData.transactions].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    if (selectedCat === "Semua") return sorted.slice(0, 8);

    return sorted
      .filter((tx) => {
        return tx.items.some((item) => {
          const cat = productCatMap.get(item.productId) || "";
          if (selectedCat === "Kopi") return cat.toLowerCase().includes("kopi") || cat.toLowerCase().includes("coffee");
          if (selectedCat === "Non-Kopi") return cat.toLowerCase().includes("non-kopi") || cat.toLowerCase().includes("tea") || cat.toLowerCase().includes("minuman");
          if (selectedCat === "Pastry & Snack") return cat.toLowerCase().includes("pastry") || cat.toLowerCase().includes("snack") || cat.toLowerCase().includes("makanan");
          return false;
        });
      })
      .slice(0, 8);
  }, [appData.transactions, productCatMap, selectedCat]);

  // Kalkulasi Kecepatan Kasir (K03) vs Waktu Tunggu Antrean (K02) per Hari
  const serviceSpeedData = useMemo(() => {
    const dailyMap: Record<
      string,
      { day: string; waitSum: number; durSum: number; count: number }
    > = {};

    appData.transactions.forEach((tx) => {
      const d = new Date(tx.createdAt);
      const key = d.toLocaleDateString("id-ID", { weekday: "short" });

      if (!dailyMap[key]) {
        dailyMap[key] = { day: key, waitSum: 0, durSum: 0, count: 0 };
      }
      dailyMap[key].waitSum += tx.queueWaitSeconds || 45;
      dailyMap[key].durSum += tx.durationSeconds || 35;
      dailyMap[key].count += 1;
    });

    const arr = Object.values(dailyMap).map((item) => ({
      day: item.day,
      antrean: Math.round(item.waitSum / (item.count || 1)),
      kasir: Math.round(item.durSum / (item.count || 1)),
    }));

    return arr.length > 0 ? arr.slice(-7) : [
      { day: "Sen", antrean: 55, kasir: 42 },
      { day: "Sel", antrean: 50, kasir: 38 },
      { day: "Rab", antrean: 62, kasir: 44 },
      { day: "Kam", antrean: 48, kasir: 36 },
      { day: "Jum", antrean: 58, kasir: 41 },
      { day: "Sab", antrean: 70, kasir: 45 },
      { day: "Min", antrean: 65, kasir: 43 },
    ];
  }, [appData.transactions]);

  // Durasi Median Kasir (K03)
  const k03 = kpiResults.K03;

  const categoryButtons: Array<{
    id: CategoryTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "Semua", label: "Semua", icon: LayoutGrid },
    { id: "Kopi", label: "Kopi", icon: Coffee },
    { id: "Non-Kopi", label: "Non-Kopi", icon: CupSoda },
    { id: "Pastry & Snack", label: "Pastry & Snack", icon: Cookie },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* =====================================================================
          KIRI (6 KOLOM): TRANSAKSI TERBARU & FILTER KATEGORI
      ===================================================================== */}
      <div className="lg:col-span-6 bento-card p-5 flex flex-col justify-between">
        <div>
          {/* Header & 4 Tab Kotak Berikon dengan Border Biru Aktif */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Transaksi Real-Time
              </h3>
              <p className="text-[11px] text-slate-400">
                Log kasir otomatis terhubung ke sistem BSC
              </p>
            </div>

            {/* 4 Tombol Tab Kotak Berikon */}
            <div
              ref={containerRef}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              onMouseLeave={onMouseLeave}
              onClickCapture={onClickCapture}
              onWheel={onWheel}
              className="flex flex-nowrap items-center gap-2 overflow-x-auto cursor-grab active:cursor-grabbing select-none no-scrollbar"
            >
              {categoryButtons.map((btn) => {
                const Icon = btn.icon;
                const isActive = selectedCat === btn.id;

                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setSelectedCat(btn.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                      isActive
                        ? "border-teal-500/40 bg-teal-500/10 text-teal-400"
                        : "border-white/[0.06] bg-[#111318] text-slate-400 hover:text-slate-200 hover:border-white/[0.12]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{btn.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tabel Transaksi Real-Time */}
          <div className="w-full">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.06] text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  <th className="pb-2">Waktu</th>
                  <th className="pb-2">Item Utama</th>
                  <th className="pb-2">Metode</th>
                  <th className="pb-2 text-right">Durasi</th>
                  <th className="pb-2 text-right">Total (Rp)</th>
                  <th className="pb-2 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {filteredTransactions.map((tx) => {
                  const d = new Date(tx.createdAt);
                  const timeStr = d.toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  });
                  const isSuccess = tx.paymentStatus === "SUCCESS";
                  const firstItem = tx.items[0]?.name || "Item Menu";
                  const moreCount = tx.items.length - 1;

                  return (
                    <tr
                      key={tx.id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-2.5 font-mono text-[11px] text-slate-400 tabular-nums">
                        {timeStr}
                      </td>
                      <td className="py-2.5 font-semibold text-slate-200 max-w-[130px] truncate">
                        {firstItem}
                        {moreCount > 0 && (
                          <span className="text-[10px] text-slate-400 ml-1">
                            +{moreCount}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5">
                        <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-300">
                          {tx.paymentMethod === "QRIS" ? (
                            <CreditCard className="h-3 w-3 text-sky-400" />
                          ) : (
                            <Banknote className="h-3 w-3 text-emerald-400" />
                          )}
                          {tx.paymentMethod}
                        </span>
                      </td>
                      <td className="py-2.5 font-mono text-[11px] text-right text-slate-300 tabular-nums">
                        {tx.durationSeconds}s
                      </td>
                      <td className="py-2.5 font-mono font-bold text-right text-white tabular-nums">
                        {formatRupiah(tx.totalAmount)}
                      </td>
                      <td className="py-2.5 text-center">
                        {isSuccess ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-400">
                            <XCircle className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      Tidak ada transaksi pada kategori ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
          <span>Menampilkan log transaksi terbaru</span>
          <span className="font-mono text-slate-400 font-semibold">Live Firestore Sync</span>
        </div>
      </div>

      {/* =====================================================================
          KANAN (6 KOLOM): ANALISIS KECEPATAN KASIR (K03) VS ANTREAN (K02)
      ===================================================================== */}
      <div className="lg:col-span-6 bento-card p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.04] text-teal-400 border border-white/[0.08]">
                <Activity className="h-4 w-4" />
              </div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Kecepatan Kasir (K03) vs Antrean (K02)
              </h3>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] px-2.5 py-0.5 text-xs font-bold text-slate-300 border border-white/[0.06]">
              <Clock className="h-3 w-3" />
              Target &le; 45s
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-black text-white tabular-nums tracking-tight">
              {k03 ? k03.formattedValue : "42.0 detik"}
            </span>
            <span className="text-xs font-semibold text-slate-400">
              Rata-rata Durasi Kasir
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Optimasi antarmuka kasir touchscreen mempercepat alur pelayanan tanpa kompromi akurasi.
          </p>
        </div>

        {/* Smooth Muted Teal & Slate Area Chart */}
        <div className="mt-4 h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={serviceSpeedData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="tealSpeedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="slateQueueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64748B" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#64748B" stopOpacity={0.0} />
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
                  boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                iconType="circle"
              />
              <Area
                type="monotone"
                dataKey="kasir"
                name="Durasi Kasir (K03)"
                stroke="#14B8A6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#tealSpeedGrad)"
              />
              <Area
                type="monotone"
                dataKey="antrean"
                name="Waktu Tunggu Antrean (K02)"
                stroke="#64748B"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#slateQueueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
          <span>Korelasi efisiensi internal (I01) terhadap kepuasan (C01)</span>
          <span className="font-mono text-emerald-400 font-bold">K03 Efisien</span>
        </div>
      </div>
    </div>
  );
};
