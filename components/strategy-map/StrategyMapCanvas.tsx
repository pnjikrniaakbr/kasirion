"use client";

/**
 * components/strategy-map/StrategyMapCanvas.tsx
 * Strategy Map Balanced Scorecard interaktif (React Flow)
 * Tema Deep Slate-Charcoal (#181B23) dengan tinggi kanvas lega (h-[820px]),
 * 4 swimlane horizontal bands berlabel di sisi kiri, koordinat presisi simetris,
 * panah smoothstep berujung panah mengarah ke atas, serta interaksi hover kausalitas.
 */

import React, { useMemo, useState, useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MarkerType,
  BackgroundVariant,
  type Node,
  type Edge,
} from "@xyflow/react";
import { CustomKpiNode } from "./CustomKpiNode";
import type {
  KpiId,
  KpiResult,
  StrategicObjective,
  StrategicObjectiveId,
} from "@/types/bsc";

const nodeTypes = {
  kpiNode: CustomKpiNode,
};

interface StrategyMapCanvasProps {
  kpiResults: Record<KpiId, KpiResult>;
  objectives: Record<StrategicObjectiveId, StrategicObjective>;
}

// 11 Panah Kausalitas Antarsasaran Strategis BSC
const RAW_EDGES: Array<{
  id: string;
  source: string;
  target: string;
  color: string;
}> = [
  // Pembelajaran (L) -> Proses Internal (I) & Finansial (F)
  { id: "e-L01-I01", source: "L01", target: "I01", color: "#38BDF8" },
  { id: "e-L02-I01", source: "L02", target: "I01", color: "#38BDF8" },
  { id: "e-L03-F01", source: "L03", target: "F01", color: "#10B981" },
  { id: "e-L04-I01", source: "L04", target: "I01", color: "#38BDF8" },
  { id: "e-L04-I02", source: "L04", target: "I02", color: "#818CF8" },

  // Proses Internal (I) -> Pelanggan (C)
  { id: "e-I01-C01", source: "I01", target: "C01", color: "#38BDF8" },
  { id: "e-I01-C02", source: "I01", target: "C02", color: "#38BDF8" },
  { id: "e-I02-C01", source: "I02", target: "C01", color: "#818CF8" },

  // Pelanggan (C) -> Pelanggan (C) & Finansial (F)
  { id: "e-C01-C02", source: "C01", target: "C02", color: "#818CF8" },
  { id: "e-C01-F02", source: "C01", target: "F02", color: "#10B981" },
  { id: "e-C02-F02", source: "C02", target: "F02", color: "#10B981" },
];

export const StrategyMapCanvas: React.FC<StrategyMapCanvasProps> = ({
  kpiResults,
  objectives,
}) => {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // Kumpulan ID node yang terhubung langsung dengan node yang sedang di-hover
  const connectedNodeIds = useMemo(() => {
    if (!hoveredNodeId) return new Set<string>();
    const set = new Set<string>([hoveredNodeId]);
    RAW_EDGES.forEach((edge) => {
      if (edge.source === hoveredNodeId) set.add(edge.target);
      if (edge.target === hoveredNodeId) set.add(edge.source);
    });
    return set;
  }, [hoveredNodeId]);

  // Handler interaksi hover node
  const handleNodeMouseEnter = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setHoveredNodeId(node.id);
    },
    []
  );

  const handleNodeMouseLeave = useCallback(() => {
    setHoveredNodeId(null);
  }, []);

  // Susunan Node Simetris & Presisi (Jarak Vertikal 205px, Ruang Antar Baris 75px)
  const nodes: Node[] = useMemo(() => {
    return [
      // ======================================================================
      // BARIS 1: PERSPEKTIF FINANSIAL (Y = 35, lebar 260px)
      // ======================================================================
      {
        id: "F01",
        type: "kpiNode",
        position: { x: 410, y: 35 },
        data: {
          id: "F01",
          code: "F01",
          name: "Akurasi Penerimaan Kas",
          perspective: "financial",
          status: objectives.F01?.status || "GREEN",
          formattedValue: kpiResults.K01?.formattedValue,
          target: kpiResults.K01?.target,
          kpiResult: kpiResults.K01,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("F01"),
          isHighlighted: hoveredNodeId === "F01",
        },
      },
      {
        id: "F02",
        type: "kpiNode",
        position: { x: 770, y: 35 },
        data: {
          id: "F02",
          code: "F02",
          name: "Stabilitas Pendapatan",
          perspective: "financial",
          status: objectives.F02?.status || "GREEN",
          formattedValue: kpiResults.K01?.formattedValue,
          target: "Stabil / 0%",
          kpiResult: kpiResults.K01,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("F02"),
          isHighlighted: hoveredNodeId === "F02",
        },
      },

      // ======================================================================
      // BARIS 2: PERSPEKTIF PELANGGAN (Y = 240, lebar 260px)
      // ======================================================================
      {
        id: "C01",
        type: "kpiNode",
        position: { x: 410, y: 240 },
        data: {
          id: "C01",
          code: "C01",
          name: "Kecepatan Layanan & Antrean",
          perspective: "customer",
          status: objectives.C01?.status || "GREEN",
          formattedValue: kpiResults.K02?.formattedValue,
          target: kpiResults.K02?.target,
          kpiResult: kpiResults.K02,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("C01"),
          isHighlighted: hoveredNodeId === "C01",
        },
      },
      {
        id: "C02",
        type: "kpiNode",
        position: { x: 770, y: 240 },
        data: {
          id: "C02",
          code: "C02",
          name: "Kepuasan Pelanggan (CSAT)",
          perspective: "customer",
          status: objectives.C02?.status || "GREEN",
          formattedValue: kpiResults.K09?.formattedValue,
          target: kpiResults.K09?.target,
          kpiResult: kpiResults.K09,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("C02"),
          isHighlighted: hoveredNodeId === "C02",
        },
      },

      // ======================================================================
      // BARIS 3: PERSPEKTIF PROSES INTERNAL (Y = 445, lebar 260px)
      // ======================================================================
      {
        id: "I01",
        type: "kpiNode",
        position: { x: 410, y: 445 },
        data: {
          id: "I01",
          code: "I01",
          name: "Efisiensi Transaksi & Kasir",
          perspective: "internal_process",
          status: objectives.I01?.status || "GREEN",
          formattedValue: kpiResults.K03?.formattedValue,
          target: kpiResults.K03?.target,
          kpiResult: kpiResults.K03,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("I01"),
          isHighlighted: hoveredNodeId === "I01",
        },
      },
      {
        id: "I02",
        type: "kpiNode",
        position: { x: 770, y: 445 },
        data: {
          id: "I02",
          code: "I02",
          name: "Keandalan POS & Akurasi Stok",
          perspective: "internal_process",
          status: objectives.I02?.status || "GREEN",
          formattedValue: kpiResults.K06?.formattedValue,
          target: kpiResults.K06?.target,
          kpiResult: kpiResults.K06,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("I02"),
          isHighlighted: hoveredNodeId === "I02",
        },
      },

      // ======================================================================
      // BARIS 4: PERSPEKTIF PEMBELAJARAN & PERTUMBUHAN (Y = 650, lebar 240px)
      // ======================================================================
      {
        id: "L01",
        type: "kpiNode",
        position: { x: 180, y: 650 },
        data: {
          id: "L01",
          code: "L01",
          name: "Kompetensi Simulasi Kasir",
          perspective: "learning_growth",
          status: objectives.L01?.status || "GREEN",
          formattedValue: kpiResults.K07?.formattedValue,
          target: kpiResults.K07?.target,
          kpiResult: kpiResults.K07,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("L01"),
          isHighlighted: hoveredNodeId === "L01",
        },
      },
      {
        id: "L02",
        type: "kpiNode",
        position: { x: 460, y: 650 },
        data: {
          id: "L02",
          code: "L02",
          name: "Kecepatan Adaptasi Kasir",
          perspective: "learning_growth",
          status: objectives.L02?.status || "GREEN",
          formattedValue: kpiResults.K08?.formattedValue,
          target: kpiResults.K08?.target,
          kpiResult: kpiResults.K08,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("L02"),
          isHighlighted: hoveredNodeId === "L02",
        },
      },
      {
        id: "L03",
        type: "kpiNode",
        position: { x: 740, y: 650 },
        data: {
          id: "L03",
          code: "L03",
          name: "Disiplin SOP Blind Closing",
          perspective: "learning_growth",
          status: objectives.L03?.status || "GREEN",
          formattedValue: kpiResults.K10?.formattedValue,
          target: kpiResults.K10?.target,
          kpiResult: kpiResults.K10,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("L03"),
          isHighlighted: hoveredNodeId === "L03",
        },
      },
      {
        id: "L04",
        type: "kpiNode",
        position: { x: 1020, y: 650 },
        data: {
          id: "L04",
          code: "L04",
          name: "Ergonomi Antarmuka (SUS)",
          perspective: "learning_growth",
          status: objectives.L04?.status || "GREEN",
          formattedValue: kpiResults.K12?.formattedValue,
          target: kpiResults.K12?.target,
          kpiResult: kpiResults.K12,
          isDimmed: hoveredNodeId !== null && !connectedNodeIds.has("L04"),
          isHighlighted: hoveredNodeId === "L04",
        },
      },
    ];
  }, [kpiResults, objectives, hoveredNodeId, connectedNodeIds]);

  // Susunan Edge Smoothstep dengan panah abu-abu halus #334155, sorot #14B8A6 saat hover
  const edges: Edge[] = useMemo(() => {
    return RAW_EDGES.map((edge) => {
      const isConnected =
        hoveredNodeId !== null &&
        (edge.source === hoveredNodeId || edge.target === hoveredNodeId);
      const isUnrelated = hoveredNodeId !== null && !isConnected;

      const strokeColor = isConnected
        ? "#14B8A6"
        : isUnrelated
        ? "rgba(51, 65, 85, 0.2)"
        : "#334155";

      const strokeWidth = isConnected ? 2.5 : 1.5;

      return {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: "smoothstep",
        pathOptions: { borderRadius: 16 },
        animated: isConnected,
        style: {
          stroke: strokeColor,
          strokeWidth,
          transition: "stroke 0.2s ease, stroke-width 0.2s ease, opacity 0.2s ease",
          opacity: isUnrelated ? 0.25 : 1,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: strokeColor,
          width: 16,
          height: 16,
        },
      };
    });
  }, [hoveredNodeId]);

  return (
    <div className="relative w-full h-[820px] rounded-2xl border border-white/[0.06] bg-[#181B23] overflow-hidden shadow-2xl">
      {/* 4 Lapisan Horizontal Swimlane Bands dengan Label Sisi Kiri */}
      <div className="absolute inset-0 pointer-events-none flex flex-col z-0 select-none">
        {/* Swimlane 1: Finansial (Tinggi 205px) */}
        <div className="h-[205px] border-b border-dashed border-white/[0.06] px-6 py-4 flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-teal-400" />
            <span className="text-xs font-bold text-slate-200 tracking-wider uppercase">
              1. FINANSIAL
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            F01, F02 &bull; Hasil Akhir Integritas Kas &amp; Pertumbuhan
          </span>
        </div>

        {/* Swimlane 2: Pelanggan (Tinggi 205px) */}
        <div className="h-[205px] border-b border-dashed border-white/[0.06] px-6 py-4 flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-bold text-slate-200 tracking-wider uppercase">
              2. PELANGGAN
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            C01, C02 &bull; Kecepatan Antrean &amp; Kepuasan Pelanggan (CSAT)
          </span>
        </div>

        {/* Swimlane 3: Proses Internal (Tinggi 205px) */}
        <div className="h-[205px] border-b border-dashed border-white/[0.06] px-6 py-4 flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="text-xs font-bold text-slate-200 tracking-wider uppercase">
              3. PROSES INTERNAL
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            I01, I02 &bull; Kecepatan Kasir, Uptime POS, &amp; Akurasi Stok
          </span>
        </div>

        {/* Swimlane 4: Pembelajaran & Pertumbuhan (Tinggi 205px) */}
        <div className="h-[205px] px-6 py-4 flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            <span className="text-xs font-bold text-slate-200 tracking-wider uppercase">
              4. PEMBELAJARAN &amp; PERTUMBUHAN
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            L01–L04 &bull; Fondasi Pelatihan Sandbox, SOP Closing, &amp; Ergonomi
          </span>
        </div>
      </div>

      {/* Kanvas Interaktif React Flow */}
      <div className="relative w-full h-full z-10" style={{ backgroundColor: "transparent" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeMouseEnter={handleNodeMouseEnter}
          onNodeMouseLeave={handleNodeMouseLeave}
          defaultViewport={{ x: -20, y: 0, zoom: 0.95 }}
          minZoom={0.5}
          maxZoom={1.5}
          fitViewOptions={{ padding: 0.12 }}
          style={{ backgroundColor: "transparent" }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={24}
            size={1.5}
            color="#222634"
            style={{ backgroundColor: "transparent" }}
          />
          <Controls
            position="bottom-right"
            showInteractive={false}
            className="!bg-[#181B23]/95 !backdrop-blur-md !border !border-white/[0.08] !shadow-xl !rounded-xl !overflow-hidden"
          />
        </ReactFlow>
      </div>
    </div>
  );
};
