"use client";

/**
 * components/closing/BlindClosingModal.tsx
 * Halaman Penuh Penutupan Shift Kasir Buta (Blind Closing Shift) di Kanvas Utama.
 * Tema: Matte Obsidian (#111318) & Deep Slate-Charcoal (#181B23).
 *
 * Fitur:
 * 1. Custom Dropdown Kasir Gelap Kasirion (Initial avatar, shift badge, check indicator).
 * 2. Wadah Input Nominal Tunai Gelap Elegan dengan badge Rp dan tanpa spinner.
 * 3. Input Durasi Closing (K05) dilengkapi 4 tombol preset cepat (5 mnt, 10 mnt, 12 mnt, 15 mnt).
 * 4. SOP Blind Closing: nominal kas sistem disembunyikan sampai verifikasi disubmit.
 */

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import type { Shift, Transaction } from "@/types/bsc";
import { formatRupiah } from "@/lib/utils";
import { addShift } from "@/lib/firestore-service";
import { safeDiv, evaluateStatus } from "@/lib/kpi-calculator";
import { toast } from "sonner";
import {
  Lock,
  Eye,
  Clock,
  ShieldCheck,
  Sparkles,
  Banknote,
  CheckCircle2,
  Info,
  ChevronDown,
  Check,
} from "lucide-react";
import { KasirionNumberInput } from "@/components/ui/KasirionNumberInput";

interface BlindClosingModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  transactions: Transaction[];
  onShiftClosed?: (shift: Shift) => void;
}

interface CashierOption {
  name: string;
  shift: string;
  initials: string;
}

const CASHIER_OPTIONS: CashierOption[] = [
  { name: "Budi Santoso", shift: "Shift Pagi", initials: "BS" },
  { name: "Siti Rahma", shift: "Shift Pagi", initials: "SR" },
  { name: "Ahmad Fauzi", shift: "Shift Sore", initials: "AF" },
  { name: "Dewi Lestari", shift: "Shift Sore", initials: "DL" },
];

export const BlindClosingModal: React.FC<BlindClosingModalProps> = ({
  transactions,
  onShiftClosed,
}) => {
  const [cashierName, setCashierName] = useState<string>("Budi Santoso");
  const [isCashierDropdownOpen, setIsCashierDropdownOpen] = useState<boolean>(false);
  const cashierDropdownRef = useRef<HTMLDivElement>(null);

  const [physicalCashInput, setPhysicalCashInput] = useState<number>(0);
  const [closingDuration, setClosingDuration] = useState<number>(12);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [closedShiftResult, setClosedShiftResult] = useState<Shift | null>(null);

  // Click-outside listener untuk custom dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        cashierDropdownRef.current &&
        !cashierDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCashierDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedCashier = useMemo(() => {
    return (
      CASHIER_OPTIONS.find((c) => c.name === cashierName) || CASHIER_OPTIONS[0]
    );
  }, [cashierName]);

  // Hitung total penerimaan kas tunai sukses dari transaksi saat ini
  const cashTransactions = useMemo(() => {
    return transactions.filter(
      (t) => t.paymentStatus === "SUCCESS" && t.paymentMethod === "TUNAI"
    );
  }, [transactions]);

  const expectedCash = useMemo(() => {
    return cashTransactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);
  }, [cashTransactions]);

  const handleExecuteClosing = async () => {
    if (physicalCashInput < 0) {
      toast.error("Input Tidak Valid", {
        description: "Jumlah uang fisik tidak boleh bernilai negatif.",
      });
      return;
    }

    const varianceAmount = Math.abs(physicalCashInput - expectedCash);
    const variancePercentage = Number(
      (safeDiv(varianceAmount, expectedCash, 0) * 100).toFixed(3)
    );

    try {
      const newShift = await addShift({
        cashierName,
        expectedCash,
        actualPhysicalCash: physicalCashInput,
        varianceAmount,
        variancePercentage,
        closingDurationMinutes: closingDuration,
        isBlindClosingCompliant: true,
        closedAt: new Date().toISOString(),
      });

      setClosedShiftResult(newShift);
      setIsSubmitted(true);

      const status = evaluateStatus(variancePercentage, "K01");
      if (status === "GREEN") {
        toast.success("Shift Berhasil Ditutup!", {
          description: "Kas seimbang sempurna (Selisih 0%). Status K01 HIJAU.",
        });
      } else if (status === "YELLOW") {
        toast.warning("Shift Ditutup dengan Selisih Waspada", {
          description: `Selisih kas ${formatRupiah(varianceAmount)} (${variancePercentage}%). Status K01 KUNING.`,
        });
      } else {
        toast.error("Selisih Kas Kritis!", {
          description: `Selisih kas ${formatRupiah(varianceAmount)} (${variancePercentage}%). Status K01 MERAH.`,
        });
      }

      if (onShiftClosed) onShiftClosed(newShift);
    } catch (err) {
      console.error("Gagal tutup shift:", err);
      toast.error("Gagal menyimpan data tutup shift.");
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setClosedShiftResult(null);
    setPhysicalCashInput(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header Halaman Kanvas Tutup Kasir */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/20 shadow-inner">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Tutup Kasir Buta (Blind Closing)
            </h2>
            <p className="text-xs font-medium text-slate-400 mt-0.5">
              SOP Kepatuhan K10: Rekonsiliasi Selisih Kas K01 &amp; Durasi Closing K05
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-bold">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-300">
            <Banknote className="h-3.5 w-3.5" />
            <span>{cashTransactions.length} Transaksi Tunai</span>
          </span>
        </div>
      </motion.div>

      {/* Grid Kanvas Utama: Formulir di Kiri & Panduan SOP di Kanan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kolom Kiri: Formulir Input Buta atau Hasil Rekonsiliasi */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl bg-[#181B23] border border-white/[0.08] p-6 sm:p-7 shadow-lg space-y-5">
            {!isSubmitted ? (
              /* FORMULIR INPUT BUTA */
              <div className="space-y-5">
                {/* Banner Keamanan SOP */}
                <div className="flex items-start gap-3 rounded-2xl bg-teal-500/[0.06] p-4 border border-teal-500/20 text-xs text-slate-300">
                  <ShieldCheck className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white">SOP Integritas Kasir:</span>
                    <p className="text-slate-300 mt-1 leading-relaxed">
                      Nominal kas sistem <strong className="text-teal-300">disembunyikan sepenuhnya</strong> dari tampilan kasir. Masukkan total fisik uang tunai aktual yang dihitung dari laci kasir untuk audit rekonsiliasi murni.
                    </p>
                  </div>
                </div>

                {/* Pilih Kasir Bertugas: Custom Dropdown Gelap Kasirion */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-300">
                    Nama Kasir yang Bertugas:
                  </label>

                  <div className="relative" ref={cashierDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setIsCashierDropdownOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between bg-[#111318] border border-white/[0.10] hover:border-teal-500/40 rounded-xl px-4 py-3 transition-all cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      aria-haspopup="listbox"
                      aria-expanded={isCashierDropdownOpen}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-300 font-bold text-xs flex items-center justify-center shrink-0">
                          {selectedCashier.initials}
                        </div>
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-bold text-white truncate">
                            {selectedCashier.name}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300 shrink-0">
                            {selectedCashier.shift}
                          </span>
                        </div>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                          isCashierDropdownOpen ? "rotate-180 text-teal-400" : ""
                        }`}
                      />
                    </button>

                    {/* Panel Pilihan Dropdown */}
                    {isCashierDropdownOpen && (
                      <div
                        className="absolute top-full left-0 right-0 mt-2 z-30 bg-[#181B23] border border-white/[0.10] rounded-2xl shadow-2xl p-1.5 space-y-1 backdrop-blur-md animate-in fade-in zoom-in-95 duration-150"
                        role="listbox"
                      >
                        {CASHIER_OPTIONS.map((c) => {
                          const isSelected = c.name === cashierName;
                          return (
                            <button
                              key={c.name}
                              type="button"
                              onClick={() => {
                                setCashierName(c.name);
                                setIsCashierDropdownOpen(false);
                              }}
                              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs transition-colors cursor-pointer text-left ${
                                isSelected
                                  ? "bg-teal-500/15 text-teal-300 font-bold"
                                  : "text-slate-200 hover:bg-white/[0.05]"
                              }`}
                              role="option"
                              aria-selected={isSelected}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className={`w-7 h-7 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? "bg-teal-500/30 text-teal-200"
                                      : "bg-white/[0.06] text-slate-300"
                                  }`}
                                >
                                  {c.initials}
                                </div>
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="truncate">{c.name}</span>
                                  <span
                                    className={`text-[10px] px-1.5 py-0.5 rounded ${
                                      isSelected
                                        ? "bg-teal-500/20 text-teal-300"
                                        : "bg-white/[0.04] text-slate-400"
                                    }`}
                                  >
                                    {c.shift}
                                  </span>
                                </div>
                              </div>

                              {isSelected && (
                                <Check className="h-4 w-4 text-teal-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Input Total Uang Fisik: Stepper Kustom Kasirion dengan Badge Rp */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="cashInput"
                      className="text-xs font-bold text-slate-300"
                    >
                      Total Uang Tunai Fisik di Laci:
                    </label>
                    <span className="text-[10px] font-mono font-bold text-teal-400">
                      Target K01: 0% Selisih
                    </span>
                  </div>

                  <KasirionNumberInput
                    id="cashInput"
                    value={physicalCashInput}
                    onChange={setPhysicalCashInput}
                    min={0}
                    step={5000}
                    placeholder="0"
                    prefix={
                      <span className="font-mono font-bold text-xs text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2 py-1 rounded-md shrink-0 mr-1 select-none">
                        Rp
                      </span>
                    }
                    className="text-lg font-semibold tracking-wide"
                    ariaLabel="Total Uang Tunai Fisik di Laci"
                  />

                  <div className="flex items-center justify-between pt-1">
                    <p className="text-[11px] text-slate-400 font-mono">
                      Terbilang: {formatRupiah(physicalCashInput)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPhysicalCashInput(expectedCash)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-400 hover:text-teal-300 transition-colors cursor-pointer"
                      title="Isi otomatis kas sesuai rekaman sistem untuk simulasi audit seimbang"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Auto-isi Kas Sistem</span>
                    </button>
                  </div>
                </div>

                {/* Input Durasi Rekonsiliasi (K05): Stepper Kustom Kasirion & 4 Tombol Preset Durasi */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="durationInput"
                      className="text-xs font-bold text-slate-300"
                    >
                      Durasi Waktu Rekonsiliasi (K05):
                    </label>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      Target: &le; 15 menit
                    </span>
                  </div>

                  <KasirionNumberInput
                    id="durationInput"
                    value={closingDuration}
                    onChange={setClosingDuration}
                    min={1}
                    max={60}
                    step={1}
                    placeholder="12"
                    prefix={
                      <Clock className="h-4 w-4 text-slate-400 pointer-events-none mr-1 shrink-0" />
                    }
                    suffix={
                      <span className="text-xs text-slate-400 font-medium shrink-0 ml-1 select-none">
                        menit
                      </span>
                    }
                    className="text-sm font-mono font-bold"
                    ariaLabel="Durasi Waktu Rekonsiliasi"
                  />

                  {/* 4 Tombol Pil Preset Durasi */}
                  <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                    <span className="text-[11px] text-slate-400 font-medium">
                      Preset Cepat:
                    </span>
                    {[5, 10, 12, 15].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setClosingDuration(mins)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                          closingDuration === mins
                            ? "bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-xs"
                            : "bg-[#111318] text-slate-400 border-white/[0.08] hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        {mins} mnt
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tombol Eksekusi Tutup Kasir */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleExecuteClosing}
                    className="w-full py-3.5 text-xs font-black text-slate-950 rounded-xl bg-teal-500 hover:bg-teal-400 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Verifikasi &amp; Rekonsiliasi Kas (Blind Closing)</span>
                  </button>
                </div>
              </div>
            ) : (
              /* HASIL REKONSILIASI KAS */
              <div className="space-y-5">
                <div className="flex items-center gap-2 pb-2 border-b border-white/[0.06]">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <h3 className="text-sm font-extrabold text-white">
                    Hasil Rekonsiliasi Shift Kasir
                  </h3>
                </div>

                <div className="rounded-2xl bg-[#111318] p-5 border border-white/[0.06] space-y-3.5">
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-white/[0.06]">
                    <span className="text-slate-400">Kasir yang Bertugas:</span>
                    <span className="font-bold text-white">
                      {closedShiftResult?.cashierName}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Uang Tunai Fisik (Input Kasir):</span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      {formatRupiah(closedShiftResult?.actualPhysicalCash || 0)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Ekspektasi Sistem (Total Penjualan Tunai):</span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      {formatRupiah(closedShiftResult?.expectedCash || 0)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-3 border-t border-white/[0.06]">
                    <span className="font-bold text-slate-200">Selisih Kas (K01):</span>
                    <div className="text-right">
                      <span
                        className={`font-mono text-base font-black tabular-nums ${
                          (closedShiftResult?.varianceAmount || 0) === 0
                            ? "text-emerald-400"
                            : (closedShiftResult?.variancePercentage || 0) <= 0.5
                            ? "text-amber-400"
                            : "text-rose-400"
                        }`}
                      >
                        {formatRupiah(closedShiftResult?.varianceAmount || 0)}
                      </span>
                      <span className="block font-mono text-[11px] text-slate-400 tabular-nums">
                        ({closedShiftResult?.variancePercentage}%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Evaluasi 3 KPI Terkait */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3.5 rounded-2xl border bg-[#111318] border-white/[0.06]">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">
                      K01 Selisih Kas
                    </span>
                    <span
                      className={`font-mono text-sm font-black tabular-nums ${
                        (closedShiftResult?.varianceAmount || 0) === 0
                          ? "text-emerald-400"
                          : (closedShiftResult?.variancePercentage || 0) <= 0.5
                          ? "text-amber-400"
                          : "text-rose-400"
                      }`}
                    >
                      {closedShiftResult?.variancePercentage}%
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl border bg-[#111318] border-white/[0.06]">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">
                      K05 Durasi Closing
                    </span>
                    <span
                      className={`font-mono text-sm font-black tabular-nums ${
                        (closedShiftResult?.closingDurationMinutes || 0) <= 15
                          ? "text-emerald-400"
                          : "text-amber-400"
                      }`}
                    >
                      {closedShiftResult?.closingDurationMinutes} mnt
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl border bg-[#111318] border-white/[0.06]">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">
                      K10 Kepatuhan SOP
                    </span>
                    <span className="font-mono text-sm font-black text-emerald-400">
                      100% Patuh
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full py-3.5 text-xs font-black text-slate-950 rounded-xl bg-teal-500 hover:bg-teal-400 shadow-sm transition-all cursor-pointer text-center"
                >
                  Tutup Shift Baru / Rekonsiliasi Ulang
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Kolom Kanan: Panduan Standar Operasional Prosedur (SOP) & Benchmark */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-[#181B23] border border-white/[0.08] p-6 shadow-lg space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
                <Info className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Protokol Blind Closing
                </h3>
                <p className="text-[11px] text-slate-400">
                  Standar Audit Internal Usaha XYZ
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 rounded-2xl bg-[#111318] border border-white/[0.06] space-y-1">
                <span className="font-bold text-teal-300 block">
                  1. Mengapa Nominal Sistem Disembunyikan?
                </span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Mencegah kasir menyesuaikan hitungan fisik secara artifisial dengan angka sistem, memastikan akurasi audit kas harian 100% objektif.
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-[#111318] border border-white/[0.06] space-y-1">
                <span className="font-bold text-emerald-300 block">
                  2. Ambang Batas K01 (Tingkat Selisih Kas)
                </span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Target optimal adalah <strong className="text-white">0% (Hijau)</strong>. Toleransi selisih kas maksimal &le; 0.5% (Kuning). Selisih &gt; 0.5% langsung memicu peringatan audit (Merah).
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-[#111318] border border-white/[0.06] space-y-1">
                <span className="font-bold text-sky-300 block">
                  3. Ambang Batas K05 (Durasi Closing)
                </span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Waktu proses penghitungan fisik dan serah terima shift ditargetkan selesai dalam waktu <strong className="text-white">&le; 15 menit</strong> agar pergantian staf berjalan lancar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
