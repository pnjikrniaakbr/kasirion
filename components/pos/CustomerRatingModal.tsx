"use client";

/**
 * components/pos/CustomerRatingModal.tsx
 * Modal survei kepuasan pelanggan 1–5 bintang (K09 CSAT)
 * Bergaya Deep Slate-Charcoal (#181B23) & Matte Obsidian (#111318).
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, CheckCircle2, X } from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import { toast } from "sonner";
import { updateTransactionRating } from "@/lib/firestore-service";

interface CustomerRatingModalProps {
  isOpen: boolean;
  transactionId: string | null;
  totalAmount: number;
  paymentMethod: "TUNAI" | "QRIS";
  onClose: () => void;
  onRatingSubmitted: (rating: number) => void;
}

export const CustomerRatingModal: React.FC<CustomerRatingModalProps> = ({
  isOpen,
  transactionId,
  totalAmount,
  paymentMethod,
  onClose,
  onRatingSubmitted,
}) => {
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const tags = [
    "Pelayanan Cepat",
    "Kasir Ramah",
    "Struk Akurat",
    "Produk Sesuai",
    "Pembayaran Lancar",
  ];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = async () => {
    if (!transactionId) {
      onClose();
      return;
    }

    setIsSubmitting(true);
    try {
      await updateTransactionRating(transactionId, selectedRating);

      toast.success("Terima kasih atas penilaian Anda!", {
        description: `Rating ${selectedRating} bintang berhasil dicatat (K09 CSAT diperbarui).`,
      });

      onRatingSubmitted(selectedRating);
      onClose();
    } catch (err) {
      console.error("Gagal menyimpan rating:", err);
      toast.error("Gagal menyimpan rating kepuasan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentDisplayRating = hoverRating || selectedRating;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-md rounded-2xl bg-[#181B23] border border-white/[0.08] p-6 shadow-2xl text-slate-100"
          >
            {/* Tombol Tutup */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label="Tutup modal rating"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Icon Sukses & Ringkasan Transaksi */}
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.04] text-teal-400 border border-white/[0.08] mb-3">
                <CheckCircle2 className="h-7 w-7" />
              </div>

              <h3 className="text-lg font-black text-white">
                Transaksi Berhasil!
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Pembayaran {paymentMethod} sebesar{" "}
                <span className="font-mono font-bold text-white tabular-nums">
                  {formatRupiah(totalAmount)}
                </span>{" "}
                telah tercatat.
              </p>
            </div>

            {/* Input Bintang 1-5 */}
            <div className="mt-5 rounded-xl bg-[#111318] p-4 border border-white/[0.06] text-center">
              <p className="text-xs font-bold text-slate-300 mb-2">
                Bagaimana kepuasan pengalaman belanja Anda? (K09 CSAT)
              </p>

              <div className="flex items-center justify-center gap-2 py-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setSelectedRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-1 rounded-lg transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                    aria-label={`Beri rating ${star} bintang`}
                  >
                    <Star
                      className={`h-8 w-8 transition-colors ${
                        star <= currentDisplayRating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-700"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <span className="inline-block mt-1 text-xs font-bold text-amber-400 font-mono">
                {currentDisplayRating === 5 && "Sangat Puas (5.0 ★)"}
                {currentDisplayRating === 4 && "Puas (4.0 ★)"}
                {currentDisplayRating === 3 && "Cukup (3.0 ★)"}
                {currentDisplayRating === 2 && "Kurang Puas (2.0 ★)"}
                {currentDisplayRating === 1 && "Tidak Puas (1.0 ★)"}
              </span>
            </div>

            {/* Tag Umpan Balik Cepat */}
            <div className="mt-4">
              <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Poin Umpan Balik:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-teal-500/15 text-teal-300 border-teal-500/40"
                          : "bg-[#111318] text-slate-400 border-white/[0.06] hover:bg-white/[0.04]"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="flex-1 py-2.5 text-xs font-bold text-slate-400 hover:text-white rounded-xl border border-white/[0.06] hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                Lewati Survei
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 py-2.5 text-xs font-black text-slate-950 rounded-xl bg-teal-500 hover:bg-teal-400 shadow-sm transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "Menyimpan..." : "Kirim Penilaian"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
