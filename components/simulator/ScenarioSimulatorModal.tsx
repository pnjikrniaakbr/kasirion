"use client";

/**
 * components/simulator/ScenarioSimulatorModal.tsx
 * Halaman Penuh Simulator Skenario Bisnis Eksekutif di Kanvas Utama.
 * Tema: Matte Obsidian (#111318) & Deep Slate-Charcoal (#181B23).
 *
 * Mendukung simulasi dampak langsung terhadap Traffic Light Strategy Map:
 * 1. Downtime POS (K06)
 * 2. Stock Opname Selisih (K11)
 * 3. Evaluasi Pelatihan & Usabilitas Staf (K07, K08, K12)
 * 4. Reset & Isi Ulang Data Demo Standar (12 KPI Tercapai)
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Product, StaffMetric } from "@/types/bsc";
import {
  addIncident,
  updateProduct,
  saveStaffMetric,
} from "@/lib/firestore-service";
import { reseedDemoData } from "@/lib/demo-seeder";
import { toast } from "sonner";
import {
  Sliders,
  AlertTriangle,
  Boxes,
  GraduationCap,
  RotateCcw,
  Play,
  CheckCircle,
  HelpCircle,
} from "lucide-react";
import { KasirionNumberInput } from "@/components/ui/KasirionNumberInput";

interface ScenarioSimulatorModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  products: Product[];
  staffMetrics: StaffMetric[];
  onDataMutated?: () => void;
}

export const ScenarioSimulatorModal: React.FC<ScenarioSimulatorModalProps> = ({
  products,
  staffMetrics,
  onDataMutated,
}) => {
  const [activeTab, setActiveTab] = useState<"downtime" | "stock" | "staff" | "reset">(
    "downtime"
  );

  // State Simulasi Downtime (K06)
  const [downtimeMinutes, setDowntimeMinutes] = useState<number>(90);
  const [incidentDesc, setIncidentDesc] = useState<string>(
    "Koneksi gateway pembayaran QRIS & sinkronisasi cloud terputus"
  );
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // State Simulasi Staff (K07, K08, K12)
  const [selectedStaffName, setSelectedStaffName] = useState<string>("Budi Santoso");
  const [simSandboxPass, setSimSandboxPass] = useState<number>(75);
  const [simOnboardingDays, setSimOnboardingDays] = useState<number>(5);
  const [simUsabilityScore, setSimUsabilityScore] = useState<number>(65);

  // 1. Eksekusi Simulasi Insiden Downtime POS (K06)
  const handleTriggerDowntimeIncident = async () => {
    setIsSimulating(true);
    try {
      await addIncident({
        description: incidentDesc,
        downtimeMinutes,
        totalOperationalMinutes: 5040,
        recordedAt: new Date().toISOString(),
      });

      toast.warning("Insiden Downtime Dicatat!", {
        description: `Downtime ${downtimeMinutes} menit berhasil dimasukkan. K06 Uptime & node I02 akan terpengaruh.`,
      });

      if (onDataMutated) onDataMutated();
    } catch (err) {
      console.error("Gagal catat insiden:", err);
      toast.error("Gagal menambahkan insiden downtime.");
    } finally {
      setIsSimulating(false);
    }
  };

  // 2. Eksekusi Simulasi Stock Opname Selisih (K11)
  const handleSimulateStockDiscrepancy = async (scenario: "match" | "minor" | "major") => {
    setIsSimulating(true);
    try {
      if (scenario === "match") {
        for (const p of products) {
          await updateProduct(p.id, { physicalStock: p.systemStock });
        }
        toast.success("Stock Opname: 100% Akurat", {
          description: "Seluruh 15 SKU memiliki stok fisik persis sama dengan stok sistem (K11 HIJAU).",
        });
      } else if (scenario === "minor") {
        if (products.length > 0) {
          const target = products[0];
          await updateProduct(target.id, { physicalStock: Math.max(0, target.systemStock - 3) });
        }
        toast.warning("Stock Opname: Selisih 1 SKU", {
          description: "Ditemukan selisih 3 unit pada SKU pertama. Akurasi K11 turun ke status KUNING.",
        });
      } else {
        for (let i = 0; i < Math.min(3, products.length); i++) {
          const target = products[i];
          await updateProduct(target.id, { physicalStock: Math.max(0, target.systemStock - 5) });
        }
        toast.error("Stock Opname: Selisih 3 SKU", {
          description: "Ditemukan selisih fisik pada 3 produk. Akurasi K11 jatuh ke status MERAH.",
        });
      }

      if (onDataMutated) onDataMutated();
    } catch (err) {
      console.error("Gagal simulasi stok:", err);
      toast.error("Gagal memperbarui data stock opname.");
    } finally {
      setIsSimulating(false);
    }
  };

  // 3. Eksekusi Pembaruan Evaluasi Staf (K07, K08, K12)
  const handleUpdateStaffMetrics = async () => {
    setIsSimulating(true);
    try {
      const existing = staffMetrics.find((s) => s.cashierName === selectedStaffName);
      const targetId = existing?.id || `STF-${Date.now()}`;

      await saveStaffMetric({
        id: targetId,
        cashierName: selectedStaffName,
        sandboxPassRate: simSandboxPass,
        onboardingDays: simOnboardingDays,
        usabilityScore: simUsabilityScore,
        evaluatedAt: new Date().toISOString(),
      });

      toast.success("Evaluasi Staf Diperbarui!", {
        description: `Metrik ${selectedStaffName} diperbarui: Sandbox ${simSandboxPass}%, Adaptasi ${simOnboardingDays} hari, SUS ${simUsabilityScore}.`,
      });

      if (onDataMutated) onDataMutated();
    } catch (err) {
      console.error("Gagal evaluasi staf:", err);
      toast.error("Gagal memperbarui metrik staf.");
    } finally {
      setIsSimulating(false);
    }
  };

  // 4. Eksekusi Reset ke Data Demo Standar (Seluruh 12 KPI Tercapai)
  const handleResetToStandard = async () => {
    setIsSimulating(true);
    try {
      await reseedDemoData();
      toast.success("Data Demonstrasi Berhasil Dipulihkan!", {
        description: "Seluruh 12 KPI berstatus Tercapai (100% Hijau, Optimal).",
      });
      if (onDataMutated) onDataMutated();
    } catch (err) {
      console.error("Gagal reset data:", err);
      toast.error("Gagal mereset data demonstrasi.");
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header Halaman Kanvas Uji Skenario */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/20 shadow-inner">
            <Sliders className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Uji Skenario Bisnis
            </h2>
            <p className="text-xs font-medium text-slate-400 mt-0.5">
              Simulasi interaktif dampak operasional terhadap Traffic Light Strategy Map &amp; 12 Indikator KPI
            </p>
          </div>
        </div>
      </motion.div>

      {/* Navigasi Kartu Pemilihan Skenario (Rata Tengah Simetris) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          type="button"
          onClick={() => setActiveTab("downtime")}
          className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl text-center transition-all cursor-pointer border ${
            activeTab === "downtime"
              ? "bg-[#181B23] text-white border-teal-500/50 shadow-md ring-1 ring-teal-500/30"
              : "bg-[#181B23]/60 text-slate-400 border-white/[0.06] hover:bg-[#181B23] hover:text-white"
          }`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
            <AlertTriangle className="h-4.5 w-4.5" />
          </div>
          <div className="text-center">
            <span className="block text-xs font-bold text-white leading-tight">
              Downtime POS
            </span>
            <span className="block text-[11px] text-slate-400 mt-0.5">
              K06 System Uptime
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("stock")}
          className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl text-center transition-all cursor-pointer border ${
            activeTab === "stock"
              ? "bg-[#181B23] text-white border-teal-500/50 shadow-md ring-1 ring-teal-500/30"
              : "bg-[#181B23]/60 text-slate-400 border-white/[0.06] hover:bg-[#181B23] hover:text-white"
          }`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 shrink-0">
            <Boxes className="h-4.5 w-4.5" />
          </div>
          <div className="text-center">
            <span className="block text-xs font-bold text-white leading-tight">
              Stock Opname
            </span>
            <span className="block text-[11px] text-slate-400 mt-0.5">
              K11 Akurasi Persediaan
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("staff")}
          className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl text-center transition-all cursor-pointer border ${
            activeTab === "staff"
              ? "bg-[#181B23] text-white border-teal-500/50 shadow-md ring-1 ring-teal-500/30"
              : "bg-[#181B23]/60 text-slate-400 border-white/[0.06] hover:bg-[#181B23] hover:text-white"
          }`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 shrink-0">
            <GraduationCap className="h-4.5 w-4.5" />
          </div>
          <div className="text-center">
            <span className="block text-xs font-bold text-white leading-tight">
              Staf Pelatihan
            </span>
            <span className="block text-[11px] text-slate-400 mt-0.5">
              K07, K08, &amp; K12 SUS
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reset")}
          className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl text-center transition-all cursor-pointer border ${
            activeTab === "reset"
              ? "bg-[#181B23] text-white border-teal-500/50 shadow-md ring-1 ring-teal-500/30"
              : "bg-[#181B23]/60 text-slate-400 border-white/[0.06] hover:bg-[#181B23] hover:text-white"
          }`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
            <RotateCcw className="h-4.5 w-4.5" />
          </div>
          <div className="text-center">
            <span className="block text-xs font-bold text-white leading-tight">
              Reset Data Demo
            </span>
            <span className="block text-[11px] text-emerald-400 font-medium mt-0.5">
              Benchmark 12 KPI Tercapai
            </span>
          </div>
        </button>
      </div>

      {/* Konten Skenario Terpilih */}
      <div className="rounded-3xl bg-[#181B23] border border-white/[0.08] p-6 sm:p-8 shadow-lg">
        {/* SKENARIO 1: DOWNTIME POS (K06) */}
        {activeTab === "downtime" && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h3 className="text-base font-extrabold text-white">
                Simulasi Gangguan Layanan POS (K06 Uptime)
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Uji sensitivitas indikator <strong>K06 System Uptime</strong> terhadap ketersediaan transaksi. Target: &ge; 99% (Hijau), 97-98.9% (Kuning), &lt; 97% (Merah).
              </p>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-300">
                Pilih Durasi Gangguan Cepat:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "15 mnt (Hijau)", mins: 15 },
                  { label: "85 mnt (Kuning)", mins: 85 },
                  { label: "180 mnt (Merah)", mins: 180 },
                ].map((item) => (
                  <button
                    key={item.mins}
                    type="button"
                    onClick={() => setDowntimeMinutes(item.mins)}
                    className={`py-2.5 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center ${
                      downtimeMinutes === item.mins
                        ? "bg-teal-500/15 text-teal-300 border-teal-500/40 shadow-xs"
                        : "bg-[#111318] text-slate-400 border-white/[0.06] hover:bg-white/[0.04] hover:text-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-2">
                <KasirionNumberInput
                  value={downtimeMinutes}
                  onChange={setDowntimeMinutes}
                  min={1}
                  step={1}
                  placeholder="Durasi kustom"
                  suffix={
                    <span className="text-xs text-slate-400 font-medium shrink-0 ml-1 select-none">
                      menit
                    </span>
                  }
                  className="text-xs font-mono font-bold"
                  ariaLabel="Durasi gangguan kustom"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300">
                Deskripsi Insiden Gangguan:
              </label>
              <input
                type="text"
                value={incidentDesc}
                onChange={(e) => setIncidentDesc(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-white/[0.08] bg-[#111318] text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <button
              type="button"
              onClick={handleTriggerDowntimeIncident}
              disabled={isSimulating}
              className="py-3.5 px-6 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              <span>Kirim Insiden Downtime ke Database</span>
            </button>
          </div>
        )}

        {/* SKENARIO 2: STOCK OPNAME (K11) */}
        {activeTab === "stock" && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h3 className="text-base font-extrabold text-white">
                Simulasi Audit Stock Opname (K11 Akurasi Persediaan)
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Uji metrik <strong>K11 Akurasi Stok Persediaan</strong> (Target: &ge; 98% Hijau, 95-97.9% Kuning, &lt; 95% Merah) dengan mensimulasikan selisih fisik barang terhadap catatan sistem.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                type="button"
                onClick={() => handleSimulateStockDiscrepancy("match")}
                disabled={isSimulating}
                className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 hover:bg-emerald-950/40 text-left transition-all cursor-pointer space-y-1.5"
              >
                <span className="block text-xs font-bold text-emerald-300">
                  100% Cocok (Hijau)
                </span>
                <span className="text-[11px] text-emerald-400/80 block leading-relaxed">
                  Seluruh 15 SKU memiliki fisik persis sama dengan sistem.
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSimulateStockDiscrepancy("minor")}
                disabled={isSimulating}
                className="p-4 rounded-2xl border border-amber-500/30 bg-amber-950/20 hover:bg-amber-950/40 text-left transition-all cursor-pointer space-y-1.5"
              >
                <span className="block text-xs font-bold text-amber-300">
                  Selisih 1 SKU (Kuning)
                </span>
                <span className="text-[11px] text-amber-400/80 block leading-relaxed">
                  Ditemukan selisih 3 unit pada SKU pertama (Akurasi 93.3%).
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSimulateStockDiscrepancy("major")}
                disabled={isSimulating}
                className="p-4 rounded-2xl border border-rose-500/30 bg-rose-950/20 hover:bg-rose-950/40 text-left transition-all cursor-pointer space-y-1.5"
              >
                <span className="block text-xs font-bold text-rose-300">
                  Selisih 3 SKU (Merah)
                </span>
                <span className="text-[11px] text-rose-400/80 block leading-relaxed">
                  Ditemukan selisih fisik pada 3 produk (Akurasi 80.0%).
                </span>
              </button>
            </div>
          </div>
        )}

        {/* SKENARIO 3: STAF TRAINING & USABILITY (K07, K08, K12) */}
        {activeTab === "staff" && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h3 className="text-base font-extrabold text-white">
                Simulasi Perspektif Pembelajaran &amp; Pertumbuhan
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Atur nilai simulasi kelulusan sandbox kasir (K07), lama adaptasi kerja (K08), dan evaluasi usabilitas SUS (K12).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="block font-bold text-slate-300">
                  Pilih Staf Kasir:
                </label>
                <select
                  value={selectedStaffName}
                  onChange={(e) => setSelectedStaffName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/[0.08] bg-[#111318] text-white font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="Budi Santoso">Budi Santoso</option>
                  <option value="Siti Rahma">Siti Rahma</option>
                  <option value="Ahmad Fauzi">Ahmad Fauzi</option>
                  <option value="Dewi Lestari">Dewi Lestari</option>
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-[#111318] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-slate-300">Sandbox Pass (K07):</span>
                  <span className="font-mono text-teal-400">{simSandboxPass}%</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={simSandboxPass}
                  onChange={(e) => setSimSandboxPass(Number(e.target.value))}
                  className="w-full cursor-pointer accent-teal-500"
                />
                <span className="text-[10px] text-slate-400 block">
                  Target: &ge; 90% (Hijau)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#111318] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-slate-300">Lama Adaptasi (K08):</span>
                  <span className="font-mono text-teal-400">{simOnboardingDays} hari</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={simOnboardingDays}
                  onChange={(e) => setSimOnboardingDays(Number(e.target.value))}
                  className="w-full cursor-pointer accent-teal-500"
                />
                <span className="text-[10px] text-slate-400 block">
                  Target: &le; 3 hari (Hijau)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#111318] border border-white/[0.06] space-y-2 sm:col-span-2">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-slate-300">Skor Usabilitas SUS (K12):</span>
                  <span className="font-mono text-teal-400">{simUsabilityScore}</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={simUsabilityScore}
                  onChange={(e) => setSimUsabilityScore(Number(e.target.value))}
                  className="w-full cursor-pointer accent-teal-500"
                />
                <span className="text-[10px] text-slate-400 block">
                  Target: &ge; 80 (Hijau), 68-79.9 (Kuning), &lt; 68 (Merah)
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleUpdateStaffMetrics}
              disabled={isSimulating}
              className="py-3.5 px-6 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              <span>Simpan Perubahan Skor Staf</span>
            </button>
          </div>
        )}

        {/* SKENARIO 4: RESET DATA DEMO */}
        {activeTab === "reset" && (
          <div className="space-y-6 max-w-xl text-center mx-auto py-4">
            <div className="w-16 h-16 rounded-3xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center mx-auto shadow-inner">
              <RotateCcw className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-white">
                Pulihkan Data Demonstrasi 7 Hari Kasirion
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Kembalikan seluruh 5 koleksi ke kondisi benchmark optimal:{" "}
                <strong className="text-emerald-400">Seluruh 12 KPI berstatus Tercapai (100% Hijau, nol Waspada, nol Kritis)</strong> agar siap dipresentasikan di depan tim penguji.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111318] border border-white/[0.06] text-xs text-slate-400 text-left space-y-1.5">
              <div className="flex items-center gap-2 text-slate-300 font-bold">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Kondisi Benchmark yang Dipulihkan:</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-[11px]">
                <li>K01 Selisih Kas: 0% seimbang sempurna (Tercapai)</li>
                <li>K03 Median Durasi Transaksi: &le; 45 detik (Tercapai)</li>
                <li>10 KPI lainnya berstatus Hijau Optimal (Tercapai)</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleResetToStandard}
              disabled={isSimulating}
              className="w-full py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <CheckCircle className="h-4 w-4" />
              <span>Reset &amp; Isi Ulang Data Demo Standar (100% Tercapai)</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};
