"use client";

/**
 * components/pos/PosTerminal.tsx
 * Layar operasional kasir POS bergaya Deep Slate-Charcoal (#181B23) & Matte Obsidian (#111318).
 * Menampilkan ilustrasi SVG produk kustom dari VisualAssets, panel keranjang belanja
 * ringkas dan rapat (sticky top-20 h-fit), live stopwatch durasi kasir (K03),
 * serta simulasi transaksi Tunai/QRIS.
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useDragToScroll } from "@/lib/useDragToScroll";
import { motion, AnimatePresence } from "framer-motion";
import type { Product, TransactionItem, PaymentMethod } from "@/types/bsc";
import { formatRupiah, formatDuration } from "@/lib/utils";
import { addTransaction, updateProduct } from "@/lib/firestore-service";
import { CustomerRatingModal } from "./CustomerRatingModal";
import { getProductIllustration, getProductVisualMeta } from "@/components/ui/VisualAssets";
import { toast } from "sonner";
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Clock,
  CreditCard,
  Banknote,
  AlertOctagon,
  CheckCircle,
  Package,
  Lock,
} from "lucide-react";
import { KasirionNumberInput } from "@/components/ui/KasirionNumberInput";

interface PosTerminalProps {
  products: Product[];
  onOpenBlindClosing?: () => void;
  onTransactionCompleted?: () => void;
  searchFilter?: string;
}

export const PosTerminal: React.FC<PosTerminalProps> = ({
  products,
  onOpenBlindClosing,
  onTransactionCompleted,
  searchFilter = "",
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

  // State Keranjang Belanja
  const [cart, setCart] = useState<TransactionItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [localSearch, setLocalSearch] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("QRIS");
  const [cashTendered, setCashTendered] = useState<number>(0);

  // State Live Stopwatch Durasi Transaksi (K03)
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Modal Rating Pasca-Transaksi (K09)
  const [ratingModalOpen, setRatingModalOpen] = useState<boolean>(false);
  const [lastTxId, setLastTxId] = useState<string | null>(null);
  const [lastTxAmount, setLastTxAmount] = useState<number>(0);

  // Jalankan stopwatch otomatis saat item pertama masuk keranjang
  useEffect(() => {
    if (cart.length > 0 && !isTimerRunning) {
      setIsTimerRunning(true);
      setElapsedSeconds(0);
    } else if (cart.length === 0) {
      setIsTimerRunning(false);
      setElapsedSeconds(0);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [cart.length, isTimerRunning]);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning]);

  // Kategori Unik Produk
  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => set.add(p.category));
    return ["Semua", ...Array.from(set)];
  }, [products]);

  // Efektif Search Query gabungan Topbar & input lokal
  const effectiveSearch = searchFilter || localSearch;

  // Filter Produk Berdasarkan Kategori & Pencarian
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat =
        selectedCategory === "Semua" || p.category === selectedCategory;
      const matchSearch =
        p.name.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
        p.id.toLowerCase().includes(effectiveSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, effectiveSearch]);

  // Tambah Produk ke Keranjang
  const addToCart = (product: Product) => {
    if (product.systemStock <= 0) {
      toast.error("Stok Habis!", {
        description: `Produk ${product.name} tidak memiliki persediaan di sistem.`,
      });
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        if (existing.qty >= product.systemStock) {
          toast.warning("Mencapai Batas Stok", {
            description: `Hanya tersisa ${product.systemStock} item di sistem.`,
          });
          return prev;
        }
        return prev.map((item) =>
          item.productId === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          qty: 1,
          price: product.price,
        },
      ];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.productId === productId) {
            const nextQty = item.qty + delta;
            return nextQty > 0 ? { ...item, qty: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as TransactionItem[];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setElapsedSeconds(0);
    setIsTimerRunning(false);
  };

  // Kalkulasi Total Belanja
  const totalAmount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  }, [cart]);

  // Proses Checkout Pembayaran Berhasil
  const handleProcessCheckout = async () => {
    if (cart.length === 0) {
      toast.error("Keranjang Kosong", { description: "Pilih produk terlebih dahulu." });
      return;
    }

    if (paymentMethod === "TUNAI" && cashTendered < totalAmount) {
      toast.error("Uang Tunai Kurang", {
        description: `Dibutuhkan minimal ${formatRupiah(totalAmount)}.`,
      });
      return;
    }

    const duration = Math.max(1, elapsedSeconds);
    const queueWait = Math.floor(40 + Math.random() * 45); // 40-85 detik K02
    const attemptId = `ATT-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    try {
      const tx = await addTransaction({
        attemptId,
        items: cart,
        totalAmount,
        paymentMethod,
        paymentStatus: "SUCCESS",
        queueWaitSeconds: queueWait,
        durationSeconds: duration,
        customerRating: null,
        createdAt: new Date().toISOString(),
      });

      for (const item of cart) {
        const prod = products.find((p) => p.id === item.productId);
        if (prod) {
          const nextStock = Math.max(0, prod.systemStock - item.qty);
          await updateProduct(prod.id, { systemStock: nextStock });
        }
      }

      toast.success("Transaksi Sukses!", {
        description: `Total ${formatRupiah(totalAmount)} (${paymentMethod}) tercatat dalam ${duration} detik.`,
      });

      setLastTxId(tx.id);
      setLastTxAmount(totalAmount);
      setRatingModalOpen(true);

      clearCart();
      setCashTendered(0);

      if (onTransactionCompleted) onTransactionCompleted();
    } catch (err) {
      console.error("Gagal checkout:", err);
      toast.error("Gagal memproses transaksi.");
    }
  };

  // Simulasi Gagal Bayar QRIS (K04)
  const handleSimulatePaymentFailure = async () => {
    if (cart.length === 0) {
      toast.error("Pilih Produk Dulu", {
        description: "Tambahkan item ke keranjang untuk mensimulasikan kegagalan bayar.",
      });
      return;
    }

    const duration = Math.max(1, elapsedSeconds);
    const queueWait = Math.floor(50 + Math.random() * 40);
    const attemptId = `ATT-FAIL-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    try {
      await addTransaction({
        attemptId,
        items: cart,
        totalAmount,
        paymentMethod: "QRIS",
        paymentStatus: "FAILED",
        queueWaitSeconds: queueWait,
        durationSeconds: duration,
        customerRating: null,
        createdAt: new Date().toISOString(),
      });

      toast.error("Simulasi Gagal Bayar QRIS (K04)", {
        description: "QRIS timeout tercatat ke database. Tingkat keberhasilan K04 menurun.",
      });

      if (onTransactionCompleted) onTransactionCompleted();
    } catch (err) {
      console.error("Gagal simulasi:", err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* =====================================================================
          KOLOM KIRI: KATALOG MENU PRODUK DENGAN ILUSTRASI SVG (8 Kolom)
      ===================================================================== */}
      <div className="lg:col-span-7 xl:col-span-8 space-y-4">
        {/* Header Bar: Filter Kategori & Pencarian */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl bg-[#181B23] p-3.5 border border-white/[0.06] shadow-md">
          {/* Tab Kategori */}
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
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-teal-500/15 text-teal-400 border border-teal-500/30"
                    : "bg-[#111318] text-slate-400 hover:text-slate-200 border border-white/[0.04]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Kotak Pencarian Lokal */}
          <div className="relative min-w-[210px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Cari menu di sini..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-white/[0.06] bg-[#111318] text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 font-medium"
            />
          </div>
        </div>

        {/* Grid Kartu Menu Produk dengan Showcase Studio Berdimensi & Ilustrasi SVG Unik */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredProducts.map((product) => {
            const isOutOfStock = product.systemStock <= 0;
            const visualMeta = getProductVisualMeta(product);
            const Illustration = visualMeta.component;

            return (
              <motion.div
                key={product.id}
                whileTap={{ scale: isOutOfStock ? 1 : 0.96 }}
                onClick={() => !isOutOfStock && addToCart(product)}
                className={`group relative rounded-2xl border bg-[#181B23] p-3.5 shadow-sm transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer ${
                  isOutOfStock
                    ? "opacity-45 border-white/[0.04] cursor-not-allowed bg-[#14161D]"
                    : "border-white/[0.06] hover:border-teal-500/40 hover:bg-[#1C202B]"
                }`}
              >
                <div>
                  {/* Baris Header Terpisah: Kategori & Stok (Paling Atas Kartu) */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06]">
                      {product.category}
                    </span>

                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded-full font-bold border tabular-nums ${
                        product.systemStock > 10
                          ? "bg-white/[0.04] text-slate-300 border-white/[0.08]"
                          : product.systemStock > 0
                          ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                          : "bg-rose-500/20 text-rose-400 border-rose-500/40"
                      }`}
                    >
                      Stok: {product.systemStock}
                    </span>
                  </div>

                  {/* Kotak Ilustrasi Produk di Bawah Baris Badge dengan Ukuran Proporsional w-16 h-16 */}
                  <div
                    className="relative h-28 w-full rounded-xl bg-gradient-to-b from-[#1F2430] to-[#14171F] border border-white/[0.05] flex items-center justify-center p-4 overflow-hidden mb-3"
                    style={{
                      backgroundImage: `radial-gradient(circle at 50% 55%, ${visualMeta.radialGlowColor} 0%, transparent 68%), linear-gradient(to bottom, #1F2430, #14171F)`,
                    }}
                  >
                    {/* Ilustrasi Vektor Editorial Multi-Layer dengan Efek Hover Mikro */}
                    <div className="group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                      <Illustration className="w-16 h-16 drop-shadow-md" />
                    </div>
                  </div>

                  {/* Nama Produk */}
                  <h4 className="text-xs font-extrabold text-slate-100 group-hover:text-teal-400 transition-colors line-clamp-2 leading-snug min-h-[2rem]">
                    {product.name}
                  </h4>
                </div>

                {/* Harga & Tombol Tambah */}
                <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-white tabular-nums">
                    {formatRupiah(product.price)}
                  </span>
                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isOutOfStock) addToCart(product);
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/15 text-teal-400 border border-teal-500/30 group-hover:bg-teal-500 group-hover:text-slate-950 transition-all cursor-pointer disabled:opacity-30"
                    aria-label={`Tambah ${product.name} ke keranjang`}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/[0.08] bg-[#181B23]/50 p-12 text-center text-slate-400">
            <Package className="h-8 w-8 mx-auto mb-2 opacity-30 text-teal-400" />
            <p className="text-xs font-semibold">Tidak ada produk yang cocok dengan pencarian.</p>
          </div>
        )}
      </div>

      {/* =====================================================================
          KOLOM KANAN: PANEL KERANJANG PROPORSI TEPAT (sticky top-20 h-fit)
      ===================================================================== */}
      <div className="lg:col-span-5 xl:col-span-4 sticky top-20 h-fit">
        <div className="rounded-2xl border border-white/[0.08] bg-[#181B23] shadow-xl overflow-hidden flex flex-col">
          {/* Header Keranjang & Live Stopwatch Durasi (K03) */}
          <div className="p-4 border-b border-white/[0.06] bg-[#14171F] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4 text-teal-400" />
              <h3 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">
                Pesanan Aktif ({cart.reduce((s, i) => s + i.qty, 0)})
              </h3>
            </div>

            {/* Live Stopwatch K03 */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold border transition-all ${
                isTimerRunning
                  ? elapsedSeconds <= 45
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                    : elapsedSeconds <= 60
                    ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                    : "bg-rose-500/15 text-rose-400 border-rose-500/30"
                  : "bg-[#111318] text-slate-400 border-white/[0.06]"
              }`}
              title="Stopwatch Durasi Transaksi Kasir (K03, Target: <= 45 detik)"
            >
              <Clock className="h-3.5 w-3.5" />
              <span className="tabular-nums">{formatDuration(elapsedSeconds)}</span>
              <span className="text-[9px] font-sans font-bold text-slate-400">
                (K03)
              </span>
            </div>
          </div>

          {/* Daftar Item Keranjang (Proporsional max-h-[260px]) */}
          <div className="p-3.5 space-y-2 flex-1 overflow-y-auto max-h-[260px]">
            {cart.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#111318] border border-white/[0.04]"
              >
                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-bold text-slate-100 truncate">
                    {item.name}
                  </h5>
                  <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">
                    {formatRupiah(item.price)}
                  </span>
                </div>

                {/* Kontrol Qty */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => updateQty(item.productId, -1)}
                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="font-mono text-xs font-black w-6 text-center text-white tabular-nums">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.productId, 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-1 text-slate-400 hover:text-rose-400 transition-colors ml-1 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {cart.length === 0 && (
              <div className="py-7 text-center text-slate-400">
                <ShoppingCart className="h-7 w-7 mx-auto mb-1.5 opacity-30 text-teal-400" />
                <p className="text-xs font-bold text-slate-300">Keranjang belanja kosong</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Klik menu produk untuk menambahkan pesanan.
                </p>
              </div>
            )}
          </div>

          {/* Ringkasan Pembayaran & Tombol Aksi */}
          <div className="p-4 border-t border-white/[0.06] bg-[#14171F] space-y-3">
            {/* Total Belanja */}
            <div className="flex items-baseline justify-between pb-1 border-b border-white/[0.04]">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Total Tagihan:
              </span>
              <span className="font-mono text-2xl font-black text-white tabular-nums">
                {formatRupiah(totalAmount)}
              </span>
            </div>

            {/* Pilihan Metode Bayar (Tunai vs QRIS) */}
            <div>
              <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Metode Pembayaran:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("QRIS")}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    paymentMethod === "QRIS"
                      ? "bg-teal-500/15 text-teal-300 border-teal-500/40"
                      : "bg-[#111318] text-slate-400 border-white/[0.06] hover:bg-white/[0.04]"
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  <span>QRIS Digital</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("TUNAI")}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    paymentMethod === "TUNAI"
                      ? "bg-teal-500/15 text-teal-300 border-teal-500/40"
                      : "bg-[#111318] text-slate-400 border-white/[0.06] hover:bg-white/[0.04]"
                  }`}
                >
                  <Banknote className="h-4 w-4" />
                  <span>Tunai Kas</span>
                </button>
              </div>
            </div>

            {/* Input Nominal Uang Tunai jika Metode TUNAI */}
            {paymentMethod === "TUNAI" && (
              <div className="space-y-1.5 rounded-xl bg-[#111318] p-2.5 border border-white/[0.06]">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="text-slate-400 font-bold shrink-0">Uang Diterima:</span>
                  <KasirionNumberInput
                    value={cashTendered}
                    onChange={setCashTendered}
                    min={0}
                    step={5000}
                    placeholder="0"
                    prefix={
                      <span className="font-mono text-[10px] text-teal-400 font-bold shrink-0 mr-1 select-none">
                        Rp
                      </span>
                    }
                    className="text-right font-mono text-xs font-bold py-1 px-1"
                    containerClassName="w-40"
                    ariaLabel="Nominal uang tunai diterima"
                  />
                </div>
                {cashTendered >= totalAmount && totalAmount > 0 && (
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-white/[0.04] text-emerald-400 font-semibold">
                    <span>Kembalian:</span>
                    <span className="font-mono font-black tabular-nums">
                      {formatRupiah(cashTendered - totalAmount)}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Tombol Utama Selesaikan Pembayaran */}
            <button
              type="button"
              onClick={handleProcessCheckout}
              disabled={cart.length === 0}
              className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 shadow-sm"
            >
              <CheckCircle className="h-4 w-4" />
              <span>SELESAIKAN PEMBAYARAN ({paymentMethod})</span>
            </button>

            {/* Tombol Simulasi Gagal Bayar QRIS (K04) */}
            <button
              type="button"
              onClick={handleSimulatePaymentFailure}
              disabled={cart.length === 0}
              className="w-full py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold text-xs border border-rose-500/20 transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-30"
              title="Simulasikan gangguan jaringan QRIS untuk menguji penurunan K04"
            >
              <AlertOctagon className="h-3.5 w-3.5" />
              <span>Simulasi Gagal Bayar QRIS (Uji K04)</span>
            </button>

            {/* Tombol Tutup Shift Kasir (Blind Closing SOP) */}
            {onOpenBlindClosing && (
              <button
                type="button"
                onClick={onOpenBlindClosing}
                className="w-full py-3 px-4 rounded-xl bg-[#1F2430] hover:bg-[#262D3D] border border-white/[0.15] hover:border-amber-400/50 text-slate-100 font-semibold text-xs tracking-wide transition-all duration-200 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                title="Buka halaman Tutup Kasir (Blind Closing SOP)"
              >
                <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Tutup Shift Kasir (Blind Closing SOP)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modal Rating CSAT (K09) */}
      <CustomerRatingModal
        isOpen={ratingModalOpen}
        transactionId={lastTxId}
        totalAmount={lastTxAmount}
        paymentMethod={paymentMethod}
        onClose={() => setRatingModalOpen(false)}
        onRatingSubmitted={() => {
          if (onTransactionCompleted) onTransactionCompleted();
        }}
      />
    </div>
  );
};
