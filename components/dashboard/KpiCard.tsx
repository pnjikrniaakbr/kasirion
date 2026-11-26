"use client";

/**
 * components/dashboard/KpiCard.tsx
 * Kartu metrik KPI individual bergaya Deep Slate-Charcoal (#181B23).
 * Menggunakan border halus border-white/[0.06], pill badge Traffic Light (Emerald, Amber, Rose),
 * nilai angka tebal tabular-nums, animasi framer-motion, dan toggle rumus matematis.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { KpiResult, KpiStatus } from "@/types/bsc";
import { Info, ChevronDown, CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react";

interface KpiCardProps {
  kpi: KpiResult;
  index?: number;
}

const statusConfig: Record<
  KpiStatus,
  {
    badgeBg: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  GREEN: {
    badgeBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    label: "Tercapai",
    icon: CheckCircle2,
  },
  YELLOW: {
    badgeBg: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    label: "Waspada",
    icon: AlertTriangle,
  },
  RED: {
    badgeBg: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    label: "Kritis",
    icon: AlertCircle,
  },
};

export const KpiCard: React.FC<KpiCardProps> = ({ kpi, index = 0 }) => {
  const [showFormula, setShowFormula] = useState(false);
  const cfg = statusConfig[kpi.status];
  const StatusIcon = cfg.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, delay: index * 0.03, ease: "easeOut" }}
      className="group relative rounded-2xl border border-white/[0.06] bg-[#181B23] p-5 shadow-lg transition-all duration-200 hover:border-white/[0.12] flex flex-col justify-between"
    >
      <div>
        {/* Header: Kode KPI, Perspektif, dan Status Badge */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black px-2 py-0.5 rounded-lg bg-white/[0.08] text-white tracking-wider border border-white/[0.06]">
              {kpi.code}
            </span>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {kpi.perspectiveLabel}
            </span>
          </div>

          {/* Traffic Light Status Badge */}
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${cfg.badgeBg}`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            <span>{cfg.label}</span>
          </div>
        </div>

        {/* Judul KPI & Sasaran Strategis */}
        <div className="mb-3.5">
          <h4 className="text-sm font-extrabold text-slate-100 line-clamp-1 leading-snug group-hover:text-teal-400 transition-colors">
            {kpi.name}
          </h4>
          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5 font-medium">
            {kpi.strategicObjective}
          </p>
        </div>

        {/* Nilai Aktual vs Target */}
        <div className="flex items-baseline justify-between rounded-xl bg-[#111318] p-3.5 border border-white/[0.04]">
          <div>
            <span className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
              Skor Aktual
            </span>
            <span className="font-mono text-2xl font-black text-white tracking-tight tabular-nums">
              {kpi.formattedValue}
            </span>
          </div>

          <div className="text-right">
            <span className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
              Target Standar
            </span>
            <span className="inline-block font-mono text-xs font-bold text-slate-300 bg-[#181B23] px-2.5 py-1 rounded-md border border-white/[0.06] tabular-nums">
              {kpi.target}
            </span>
          </div>
        </div>
      </div>

      {/* Bagian Bawah: Toggle Tombol Rumus & Panel Rincian */}
      <div>
        <div className="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowFormula(!showFormula)}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-teal-400 transition-colors cursor-pointer"
          >
            <Info className="h-3.5 w-3.5" />
            <span>{showFormula ? "Tutup Rumus" : "Lihat Rumus & Logika"}</span>
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-200 ${
                showFormula ? "rotate-180" : ""
              }`}
            />
          </button>

          <span className="text-[10px] font-mono font-bold text-slate-400">
            Satuan: {kpi.unit}
          </span>
        </div>

        {/* Panel Rumus Expandable */}
        <AnimatePresence>
          {showFormula && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-2.5 rounded-xl bg-[#111318] p-3 text-slate-100 text-xs space-y-2 font-mono border border-white/[0.06]">
                <div className="flex items-start gap-1.5 text-slate-300">
                  <span className="text-teal-400 font-bold">Rumus:</span>
                  <span className="text-white text-[11px] break-all leading-relaxed">
                    {kpi.formula}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans pt-1.5 border-t border-white/[0.06] leading-normal">
                  {kpi.description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
