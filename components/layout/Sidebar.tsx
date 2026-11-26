"use client";

/**
 * components/layout/Sidebar.tsx
 * Floating Capsule Sidebar Deep Slate-Charcoal (#181B23) dengan Highlight Biru-Teal Cerah.
 *
 * Fitur Utama:
 * 1. Badan Kapsul: Permukaan gelap eksklusif Deep Slate-Charcoal (#181B23) dengan garis tepi halus
 *    border border-white/[0.08] dan bayangan lembut shadow-[0_20px_50px_rgba(0,0,0,0.45)].
 *    Logo resmi /logo-kasirion.svg tampil dalam warna gradasi teal aslinya (tanpa filter pemutih).
 * 2. Identitas Minimalis Bersih:
 *    - Teks Kasirion tanpa subjudul di header.
 *    - Chip Pengelola tanpa teks Supervisor Utama di dock bawah.
 * 3. Indikator Menu Aktif Biru-Teal Menyala:
 *    - Kapsul melayang gradasi Biru-Teal cerah (#0284C7 via #0D9488 to #14B8A6).
 *    - Pendar cahaya lembut shadow-[0_4px_20px_rgba(13,148,136,0.35)].
 *    - Teks judul & ikon berwarna putih bersih (text-white font-semibold), subjudul putih lembut (text-white/80).
 *    - Animasi perpindahan mulus layoutId="kasirionActiveMenu" (framer-motion spring).
 * 4. Item Tidak Aktif & Dock Bawah:
 *    - Item tidak aktif berwarna netral (text-slate-400 hover:text-white hover:bg-white/[0.04]).
 *    - Wadah bawah Pengelola & tombol Reset bernuansa gelap kontras bg-[#111318]/80 border border-white/[0.07].
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { KasirionLogoSvg } from "@/components/ui/VisualAssets";
import {
  LayoutDashboard,
  Network,
  Gauge,
  Store,
  History,
  Lock,
  Sliders,
  X,
  ChevronsLeft,
  ChevronsRight,
  User,
  LogOut,
} from "lucide-react";

export type NavTabId =
  | "dashboard"
  | "strategy-map"
  | "kpis"
  | "pos"
  | "transactions"
  | "closing"
  | "simulator";

interface SidebarProps {
  activeTab: NavTabId;
  onChangeTab: (tab: NavTabId) => void;
  isFirestoreActive?: boolean;
  onOpenBlindClosing?: () => void;
  onOpenSimulator?: () => void;
  onResetDemoData?: () => void;
  onLogout?: () => void;
  isResetting?: boolean;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  warningKpiCount?: number;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

interface MenuItem {
  id: NavTabId;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onChangeTab,
  onLogout,
  isMobileOpen = false,
  onCloseMobile,
  warningKpiCount = 0,
  isCollapsed: controlledCollapsed,
  onToggleCollapse,
}) => {
  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(false);
  const isCollapsed =
    controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  const toggleCollapse =
    onToggleCollapse || (() => setInternalCollapsed((prev) => !prev));

  const mainMenuItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Dasbor Eksekutif",
      sublabel: "Bento, Tren, & KPI",
      icon: LayoutDashboard,
    },
    {
      id: "strategy-map",
      label: "Strategy Map BSC",
      sublabel: "4 Perspektif Kausal",
      icon: Network,
    },
    {
      id: "kpis",
      label: "12 Indikator KPI",
      sublabel: "Rincian K01–K12 & Rumus",
      icon: Gauge,
      badge: warningKpiCount > 0 ? `${warningKpiCount}` : undefined,
    },
    {
      id: "pos",
      label: "Layar Kasir (POS)",
      sublabel: "Terminal Transaksi Kasir",
      icon: Store,
    },
    {
      id: "transactions",
      label: "Riwayat Transaksi",
      sublabel: "Log Transaksi & Shift",
      icon: History,
    },
  ];

  const quickActionItems: MenuItem[] = [
    {
      id: "closing",
      label: "Tutup Kasir",
      sublabel: "Rekonsiliasi & SOP K10",
      icon: Lock,
    },
    {
      id: "simulator",
      label: "Uji Skenario",
      sublabel: "Simulasi Dampak KPI",
      icon: Sliders,
    },
  ];

  const handleSelectTab = (id: NavTabId) => {
    onChangeTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const renderDesktopMenuItem = (item: MenuItem) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelectTab(item.id)}
        className={`group relative flex w-full items-center transition-colors cursor-pointer text-left ${
          isCollapsed
            ? "justify-center py-3 pl-3 pr-2"
            : "justify-between pl-6 pr-5 py-2.5"
        } ${
          isActive
            ? "text-white"
            : isCollapsed
            ? "text-slate-400 hover:text-white hover:bg-white/[0.04] rounded-xl mx-2 w-[calc(100%-16px)]"
            : "text-slate-400 hover:text-white hover:bg-white/[0.04] rounded-l-full ml-3 mr-2"
        }`}
        title={isCollapsed ? item.label : undefined}
        aria-label={item.label}
      >
        {/* Indikator Menu Aktif Flush Curve Tab dengan 2 Sudut Cekung (framer-motion layoutId) */}
        {isActive && (
          <motion.div
            layoutId="kasirionActiveMenu"
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 32,
            }}
            className="absolute inset-y-0 left-0 right-0 ml-3 mr-0 rounded-l-full bg-gradient-to-r from-[#0284C7] via-[#0D9488] to-[#14B8A6] shadow-[0_4px_20px_rgba(13,148,136,0.35)] z-0 pointer-events-none"
          >
            {/* Lekukan Sudut Cekung Kanan Atas (Concave Corner Fillet 16px x 16px #14B8A6) */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="absolute -top-4 right-0 w-4 h-4 pointer-events-none z-10"
              aria-hidden="true"
            >
              <path
                d="M0 16 A16 16 0 0 0 16 0 L16 16 Z"
                fill="#14B8A6"
              />
            </svg>

            {/* Lekukan Sudut Cekung Kanan Bawah (Concave Corner Fillet 16px x 16px #14B8A6) */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="absolute -bottom-4 right-0 w-4 h-4 pointer-events-none z-10"
              aria-hidden="true"
            >
              <path
                d="M0 0 A16 16 0 0 1 16 16 L16 0 Z"
                fill="#14B8A6"
              />
            </svg>
          </motion.div>
        )}

        {/* Konten Ikon & Label */}
        <div
          className={`relative z-10 flex items-center min-w-0 ${
            isCollapsed ? "justify-center" : "gap-3 pl-1"
          }`}
        >
          <Icon
            className={`h-5 w-5 shrink-0 transition-colors ${
              isActive
                ? "text-white"
                : "text-slate-400 group-hover:text-white"
            }`}
          />

          {!isCollapsed && (
            <div className="truncate">
              <span
                className={`block truncate text-xs transition-colors ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-slate-300 group-hover:text-white font-medium"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block truncate text-[10px] font-normal transition-colors ${
                  isActive ? "text-white/80" : "text-slate-400"
                }`}
              >
                {item.sublabel}
              </span>
            </div>
          )}
        </div>

        {/* Badge Notifikasi */}
        {!isCollapsed && item.badge && (
          <span
            className={`relative z-10 ml-2 font-mono text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded-full ${
              isActive
                ? "bg-white text-slate-950 shadow-sm"
                : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
            }`}
          >
            {item.badge}
          </span>
        )}

        {/* Tooltip Hover saat Mode Ramping (Collapsed) */}
        {isCollapsed && (
          <div className="absolute left-full ml-4 px-2.5 py-1.5 rounded-lg bg-[#111318] border border-white/10 text-white text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 shadow-2xl flex items-center gap-2">
            <span>{item.label}</span>
            {item.badge && (
              <span className="font-mono text-[10px] font-bold text-amber-400 bg-amber-500/20 px-1.5 py-0.5 rounded">
                {item.badge}
              </span>
            )}
          </div>
        )}
      </button>
    );
  };

  const renderMobileMenuItem = (item: MenuItem) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelectTab(item.id)}
        className={`w-full group flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-all cursor-pointer ${
          isActive
            ? "bg-gradient-to-r from-[#0284C7] via-[#0D9488] to-[#14B8A6] text-white shadow-lg"
            : "text-slate-400 hover:bg-white/[0.04] hover:text-white border border-transparent"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Icon
            className={`h-4.5 w-4.5 shrink-0 transition-colors ${
              isActive ? "text-white" : "text-slate-400"
            }`}
          />
          <div className="truncate">
            <span className="block truncate text-xs font-bold">
              {item.label}
            </span>
            <span className="block truncate text-[10px] font-normal text-slate-400">
              {item.sublabel}
            </span>
          </div>
        </div>

        {item.badge && (
          <span className="ml-2 font-mono text-[11px] font-bold text-amber-300 tabular-nums bg-amber-500/20 border border-amber-400/30 px-1.5 py-0.5 rounded">
            {item.badge}
          </span>
        )}
      </button>
    );
  };

  /**
   * Konten Desktop Sidebar Kapsul Melayang (Deep Slate-Charcoal #181B23)
   */
  const desktopSidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto no-scrollbar select-none">
      {/* Bagian Atas: Header Brand & Navigasi */}
      <div className="space-y-4 pt-5">
        {/* Brand Header */}
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center px-2" : "justify-between px-4"
          }`}
        >
          <div className="flex items-center gap-3">
            {/* Logo Resmi Kasirion dalam Warna Gradasi Teal Aslinya */}
            <div className="drop-shadow-md">
              <KasirionLogoSvg className="w-9 h-9 p-0.5 object-contain shrink-0" />
            </div>

            {!isCollapsed && (
              <div className="truncate">
                <h1 className="text-xl font-black tracking-tight text-white leading-tight">
                  Kasirion
                </h1>
              </div>
            )}
          </div>
        </div>

        {/* Garis Pemisah Halus */}
        <div className="mx-3 h-px bg-white/[0.08]" />

        {/* Menu Navigasi Utama */}
        <div className="space-y-1">
          {!isCollapsed && (
            <span className="px-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
              Menu Utama
            </span>
          )}

          <nav className="space-y-1 relative pl-0 pr-0">
            {mainMenuItems.map(renderDesktopMenuItem)}
          </nav>
        </div>

        {/* Garis Pembatas Tipis & Header Aksi Cepat */}
        <div className="mx-3 border-t border-white/[0.06] my-3" />

        <div className="space-y-1">
          {!isCollapsed && (
            <span className="px-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
              Aksi Cepat
            </span>
          )}

          <nav className="space-y-1 relative pl-0 pr-0">
            {quickActionItems.map(renderDesktopMenuItem)}
          </nav>
        </div>
      </div>

      {/* Bagian Bawah Kapsul: Bottom Dock Kontras Gelap (Pengelola & Keluar) */}
      <div className="mx-3 mb-4 p-2 rounded-[24px] bg-[#111318]/80 border border-white/[0.07] flex flex-col gap-2">
        {/* 1. Atas: Chip Profil Pengelola Tanpa Subtitle */}
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center p-1" : "gap-2.5 px-2.5 py-1.5"
          } rounded-2xl bg-white/[0.03] border border-white/[0.05]`}
        >
          <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-[#2DD4BF] shrink-0 shadow-inner">
            <User className="h-4 w-4" />
          </div>

          {!isCollapsed && (
            <div className="truncate min-w-0">
              <span className="block truncate text-xs font-bold text-white leading-tight">
                Pengelola
              </span>
            </div>
          )}
        </div>

        {/* 2. Bawah: Tombol Keluar (Logout) */}
        {isCollapsed ? (
          <button
            type="button"
            onClick={onLogout}
            className="group relative w-10 h-10 mx-auto flex items-center justify-center rounded-xl bg-white/[0.04] hover:bg-rose-500/15 text-slate-300 hover:text-rose-400 border border-white/[0.07] hover:border-rose-500/30 transition-all cursor-pointer shadow-sm"
            title="Keluar dari Sistem"
            aria-label="Keluar"
          >
            <LogOut className="h-4 w-4 transition-colors" />
            <div className="absolute left-full ml-4 px-2.5 py-1.5 rounded-lg bg-[#111318] border border-white/10 text-white text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 shadow-2xl">
              Keluar
            </div>
          </button>
        ) : (
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] hover:bg-rose-500/15 text-slate-300 hover:text-rose-400 border border-white/[0.07] hover:border-rose-500/30 py-2 px-2.5 text-xs font-semibold transition-all cursor-pointer shadow-sm"
            title="Keluar dari Dasbor Kasirion"
            aria-label="Keluar"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="truncate">Keluar</span>
          </button>
        )}
      </div>
    </div>
  );

  /**
   * Konten Mobile Drawer (Mode diperluas w-72)
   */
  const mobileSidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto px-4 py-5 select-none bg-[#181B23]">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <KasirionLogoSvg className="w-9 h-9 p-0.5 object-contain shrink-0" />
            <h1 className="text-xl font-bold tracking-tight text-white">
              Kasirion
            </h1>
          </div>

          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Tutup Menu"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="h-px w-full bg-white/[0.08]" />

        {/* Menu Navigasi Utama Mobile */}
        <div className="space-y-1">
          <span className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
            Menu Utama
          </span>

          <nav className="space-y-1">
            {mainMenuItems.map(renderMobileMenuItem)}
          </nav>
        </div>

        {/* Garis Pembatas Tipis & Header Aksi Cepat Mobile */}
        <div className="border-t border-white/[0.06] my-3" />

        <div className="space-y-1">
          <span className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
            Aksi Cepat
          </span>

          <nav className="space-y-1">
            {quickActionItems.map(renderMobileMenuItem)}
          </nav>
        </div>
      </div>

      <div className="space-y-2 pt-6">
        {/* 1. Chip Profil Pengelola Mobile */}
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#111318]/80 border border-white/[0.07]">
          <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-[#2DD4BF] shrink-0">
            <User className="h-4 w-4" />
          </div>
          <div className="truncate">
            <span className="block truncate text-xs font-bold text-white">
              Pengelola
            </span>
          </div>
        </div>

        {/* 2. Tombol Keluar Mobile */}
        <button
          type="button"
          onClick={() => {
            if (onLogout) onLogout();
            if (onCloseMobile) onCloseMobile();
          }}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] hover:bg-rose-500/15 text-slate-300 hover:text-rose-400 border border-white/[0.07] hover:border-rose-500/30 py-2 text-xs font-semibold transition-all cursor-pointer shadow-sm"
          aria-label="Keluar"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Floating Capsule Sidebar (w-[82px] ramping, w-64 lebar) */}
      <aside
        className={`hidden lg:fixed lg:top-3 lg:bottom-3 lg:left-3 lg:z-30 lg:flex lg:flex-col transition-all duration-300 ease-in-out ${
          isCollapsed ? "lg:w-[82px]" : "lg:w-64"
        }`}
      >
        {/* Tombol Expand/Collapse Bulat Melayang di Tepi Kanan Atas */}
        <button
          type="button"
          onClick={toggleCollapse}
          className="absolute -right-4.5 top-6 z-40 w-9 h-9 rounded-full bg-[#111318] border border-teal-400/50 text-[#2DD4BF] shadow-lg hover:border-teal-300 hover:scale-105 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
          title={isCollapsed ? "Perluas Sidebar" : "Persempit Sidebar"}
          aria-label={isCollapsed ? "Perluas Sidebar" : "Persempit Sidebar"}
        >
          {isCollapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <ChevronsLeft className="h-4 w-4" />
          )}
        </button>

        {/* Bodi Utama Kapsul Melayang dengan Deep Slate-Charcoal (#181B23) */}
        <div className="relative h-full w-full rounded-[32px] bg-[#181B23] border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden">
          {desktopSidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Mobile Drawer (w-72) */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-white/[0.08] transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {mobileSidebarContent}
      </div>
    </>
  );
};
