"use client";

/**
 * components/dashboard/BentoSummary.tsx
 * Kartu ringkasan 4 perspektif Balanced Scorecard bergaya Midnight Obsidian & Luminous Glass.
 * Ikon berlatar gradient, skor persentase tebal text-white, progress bar animasi,
 * tally status indikator neon, dan animasi hover mengangkat.
 */

import React from "react";
import { motion } from "framer-motion";
import type { PerspectiveId, PerspectiveSummary } from "@/types/bsc";
import { DollarSign, Users, Cpu, GraduationCap } from "lucide-react";

interface BentoSummaryProps {
  summaries: Record<PerspectiveId, PerspectiveSummary>;
  selectedPerspective: PerspectiveId | "all";
  onSelectPerspective: (p: PerspectiveId | "all") => void;
}

const perspectiveMeta: Record<
  PerspectiveId,
  {
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    tagline: string;
  }
> = {
  financial: {
    icon: DollarSign,
    description: "Integritas kas & stabilitas omzet",
    tagline: "Hasil Akhir Keuangan",
  },
  customer: {
    icon: Users,
    description: "Kecepatan antrean & CSAT",
    tagline: "Kepuasan & Loyalitas",
  },
  internal_process: {
    icon: Cpu,
    description: "Kecepatan kasir, closing, & stok",
    tagline: "Efisiensi Operasional",
  },
  learning_growth: {
    icon: GraduationCap,
    description: "Pelatihan staf, SOP, & ergonomi",
    tagline: "Fondasi SDM & Sistem",
  },
};

export const BentoSummary: React.FC<BentoSummaryProps> = ({
  summaries,
  selectedPerspective,
  onSelectPerspective,
}) => {
  const perspectivesList: PerspectiveId[] = [
    "financial",
    "customer",
    "internal_process",
    "learning_growth",
  ];

  return (
    <div className="space-y-3.5">
      {/* Tab Filter Perspektif Cepat */}
      <div className="flex items-center justify-between flex-wrap gap-2.5">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#111318] border border-white/[0.06]">
          <button
            onClick={() => onSelectPerspective("all")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              selectedPerspective === "all"
                ? "bg-teal-500/15 text-teal-400 border border-teal-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Semua Perspektif (12 KPI)
          </button>
          {perspectivesList.map((pid) => (
            <button
              key={pid}
              onClick={() => onSelectPerspective(pid)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                selectedPerspective === pid
                  ? "bg-teal-500/15 text-teal-400 border border-teal-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {summaries[pid]?.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-medium text-slate-400">
          Klik kartu untuk memfilter daftar metrik
        </span>
      </div>

      {/* Grid 4 Kartu Bento Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {perspectivesList.map((pid) => {
          const item = summaries[pid];
          if (!item) return null;
          const meta = perspectiveMeta[pid];
          const Icon = meta.icon;
          const isSelected = selectedPerspective === pid;

          return (
            <motion.div
              key={pid}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() =>
                onSelectPerspective(isSelected ? "all" : pid)
              }
              className={`group relative rounded-2xl border bg-[#181B23] p-4.5 shadow-md transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-teal-400 ring-1 ring-teal-400/40"
                  : "border-white/[0.06] hover:border-white/[0.12]"
              }`}
            >
              {/* Header Kartu: Ikon & Skor Persentase */}
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-teal-400 border border-white/[0.08]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
                      {item.label}
                    </h4>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {meta.tagline}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-xl font-black text-white tabular-nums">
                  {item.scorePercentage}%
                </span>
              </div>

              {/* Progress Bar Muted Teal */}
              <div className="w-full bg-[#111318] rounded-full h-2 overflow-hidden border border-white/[0.04]">
                <div
                  className="h-full rounded-full bg-teal-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, item.scorePercentage)}%` }}
                />
              </div>

              <p className="mt-2 text-[11px] text-slate-400">
                {meta.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
