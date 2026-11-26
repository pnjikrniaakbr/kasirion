"use client";

/**
 * components/dashboard/KpiScorecardGrid.tsx
 * Bento Grid penyusun 12 Kartu KPI Balanced Scorecard (K01–K12).
 * Mendukung filter perspektif, filter pencarian instan, dan animasi staggered framer-motion.
 */

import React, { useMemo } from "react";
import { useDragToScroll } from "@/lib/useDragToScroll";
import { KpiCard } from "./KpiCard";
import type { KpiId, KpiResult, PerspectiveId } from "@/types/bsc";
import { motion, AnimatePresence } from "framer-motion";
import { Gauge, Sparkles } from "lucide-react";

interface KpiScorecardGridProps {
  kpiResults: Record<KpiId, KpiResult>;
  selectedPerspective?: PerspectiveId | "all";
  onSelectPerspective?: (p: PerspectiveId | "all") => void;
  searchQuery?: string;
}

export const KpiScorecardGrid: React.FC<KpiScorecardGridProps> = ({
  kpiResults,
  selectedPerspective = "all",
  onSelectPerspective,
  searchQuery = "",
}) => {
  const {
    containerRef,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onMouseLeave,
    onClickCapture,
    onWheel,
  } = useDragToScroll<HTMLDivElement>();

  const kpiOrder: KpiId[] = [
    "K01",
    "K02",
    "K03",
    "K04",
    "K05",
    "K06",
    "K07",
    "K08",
    "K09",
    "K10",
    "K11",
    "K12",
  ];

  const filteredKpis = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return kpiOrder
      .map((id) => kpiResults[id])
      .filter((kpi) => {
        if (!kpi) return false;
        // Filter perspektif
        if (selectedPerspective !== "all" && kpi.perspective !== selectedPerspective) {
          return false;
        }
        // Filter pencarian
        if (q) {
          const matchCode = kpi.code.toLowerCase().includes(q);
          const matchName = kpi.name.toLowerCase().includes(q);
          const matchObj = kpi.strategicObjective.toLowerCase().includes(q);
          return matchCode || matchName || matchObj;
        }
        return true;
      });
  }, [kpiResults, selectedPerspective, searchQuery]);

  const perspectives: Array<{ id: PerspectiveId | "all"; label: string }> = [
    { id: "all", label: "Semua (12 KPI)" },
    { id: "financial", label: "Finansial (K01, K05)" },
    { id: "customer", label: "Pelanggan (K02, K04, K09)" },
    { id: "internal_process", label: "Proses Internal (K03, K06, K11)" },
    { id: "learning_growth", label: "Pembelajaran (K07, K08, K10, K12)" },
  ];

  return (
    <div className="space-y-4">
      {/* Header & Filter Pill Tab jika handler disediakan */}
      {onSelectPerspective && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#181B23] border border-white/[0.08] flex items-center justify-center shrink-0 shadow-xs">
              <Gauge className="w-7 h-7 text-teal-400" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 block">
                Balanced Scorecard Framework
              </span>
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
                RINCIAN 12 INDIKATOR KINERJA KUNCI (K01–K12)
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Spesifikasi matematis, target standar, dan status pencapaian
              </p>
            </div>
          </div>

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
            {perspectives.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPerspective(p.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                  selectedPerspective === p.id
                    ? "bg-teal-500/15 text-teal-400 border border-teal-500/30"
                    : "bg-[#181B23] text-slate-400 hover:text-slate-200 border border-white/[0.06]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Grid Kartu 12 KPI */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredKpis.map((kpi, idx) => (
            <KpiCard key={kpi.id} kpi={kpi} index={idx} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredKpis.length === 0 && (
        <div className="rounded-2xl border border-dashed border-white/[0.08] bg-[#181B23]/50 p-12 text-center text-slate-400">
          <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-30 text-teal-400" />
          <p className="text-xs font-bold text-white">Tidak ada KPI yang sesuai dengan kriteria filter.</p>
          <p className="text-[11px] text-slate-400 mt-1">Coba sesuaikan kata kunci pencarian atau pilih perspektif lain.</p>
        </div>
      )}
    </div>
  );
};
