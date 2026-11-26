"use client";

/**
 * components/strategy-map/CustomKpiNode.tsx
 * Custom Node React Flow untuk Strategy Map Balanced Scorecard.
 * Bergaya Deep Slate-Charcoal (#181B23) bersih dengan border netral halus border-white/[0.08].
 * Status hanya ditampilkan melalui pill badge kecil di pojok kanan atas.
 * Titik handle disembunyikan agar panah menempel mulus ke tepi kartu.
 */

import React from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { StrategyNodeData, KpiStatus } from "@/types/bsc";

interface ExtendedStrategyNodeData extends StrategyNodeData {
  isDimmed?: boolean;
  isHighlighted?: boolean;
  cardWidth?: number;
}

const statusConfig: Record<
  KpiStatus,
  {
    badgeBg: string;
    dotBg: string;
    label: string;
  }
> = {
  GREEN: {
    badgeBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    dotBg: "bg-emerald-400",
    label: "Tercapai",
  },
  YELLOW: {
    badgeBg: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    dotBg: "bg-amber-400",
    label: "Waspada",
  },
  RED: {
    badgeBg: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    dotBg: "bg-rose-400",
    label: "Kritis",
  },
};

export const CustomKpiNode: React.FC<NodeProps> = ({ data, selected }) => {
  const nodeData = data as unknown as ExtendedStrategyNodeData;
  const status = nodeData.status || "GREEN";
  const cfg = statusConfig[status];
  const isDimmed = nodeData.isDimmed ?? false;
  const isHighlighted = nodeData.isHighlighted ?? false;
  const widthClass = nodeData.perspective === "learning_growth" ? "w-[240px]" : "w-[260px]";

  return (
    <div
      className={`relative ${widthClass} rounded-2xl border bg-[#181B23] transition-all duration-200 overflow-hidden ${
        isDimmed ? "opacity-35" : "opacity-100"
      } ${
        isHighlighted || selected
          ? "border-teal-400 ring-1 ring-teal-400/40 shadow-lg scale-[1.02]"
          : "border-white/[0.08] hover:border-white/[0.16] hover:shadow-xl"
      }`}
      style={{
        boxShadow: isHighlighted
          ? undefined
          : "0 8px 24px -4px rgba(0,0,0,0.45)",
      }}
    >
      {/* Handle Target (Bawah) - Disembunyikan agar panah mulus menempel */}
      <Handle
        type="target"
        position={Position.Bottom}
        className="!opacity-0 !w-2 !h-2 !border-0 pointer-events-none"
      />

      <div className="p-3.5 space-y-2">
        {/* Header: Kode Sasaran & Pill Status */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-white/[0.06] text-white tracking-wider border border-white/[0.06]">
              {nodeData.code}
            </span>
            {nodeData.kpiResult && (
              <span className="font-mono text-[10px] font-semibold text-slate-400">
                {nodeData.kpiResult.code}
              </span>
            )}
          </div>

          {/* Pill Badge Traffic Light Halus */}
          <div
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${cfg.badgeBg}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotBg}`} />
            <span>{cfg.label}</span>
          </div>
        </div>

        {/* Nama Sasaran Strategis */}
        <div>
          <h4 className="text-xs font-bold text-slate-100 line-clamp-1 leading-snug">
            {nodeData.name}
          </h4>
          <p className="text-[10px] font-medium text-slate-400 line-clamp-1 mt-0.5">
            {nodeData.kpiResult ? nodeData.kpiResult.name : "Sasaran Strategis"}
          </p>
        </div>

        {/* Skor Aktual vs Target */}
        <div className="flex items-center justify-between rounded-xl bg-[#111318] px-3 py-1.5 border border-white/[0.04]">
          <div className="flex flex-col">
            <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
              Aktual
            </span>
            <span className="font-mono text-xs font-black text-white tabular-nums">
              {nodeData.formattedValue || "-"}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
              Target
            </span>
            <span className="font-mono text-[10px] font-bold text-slate-300 tabular-nums">
              {nodeData.target || "-"}
            </span>
          </div>
        </div>
      </div>

      {/* Handle Source (Atas) - Disembunyikan agar panah mulus menempel */}
      <Handle
        type="source"
        position={Position.Top}
        className="!opacity-0 !w-2 !h-2 !border-0 pointer-events-none"
      />
    </div>
  );
};
