# DESIGN.md — Design Tokens & Pedoman Visual UI

## 1. Filosofi Desain
- **Karakter Visual:** *Executive Clean Light Theme* — antarmuka modern bertema terang dengan kontras tipografi tajam agar mudah dibaca di monitor kasir maupun layar proyektor saat presentasi kelas.
- **Struktur Tata Letak:** *Bento Grid* modular dengan kartu bersudut membulat (`rounded-xl`), garis batas halus (`border-slate-200`), serta hierarki informasi yang jelas antara area aksi dan area analitik.

## 2. Palet Warna (*Design Tokens*)
- **Latar Utama Aplikasi:** `#F8FAFC` (`bg-slate-50`)
- **Permukaan Kartu & Modal:** `#FFFFFF` (`bg-white`)
- **Teks Utama (Heading & Nilai Metrik):** `#0F172A` (`text-slate-900`)
- **Teks Sekunder (Label & Deskripsi):** `#475569` (`text-slate-600`)
- **Warna Merek Utama (*Primary Brand*):**
  - Biru Eksekutif: `#1E3A8A` (`bg-blue-900` / `text-blue-900`)
  - Aksi Utama: `#2563EB` (`bg-blue-600` / `hover:bg-blue-700`)

## 3. Sistem Warna Status KPI (*Traffic Light System*)
Seluruh kartu KPI (`K01`–`K12`) dan node sasaran pada **Strategy Map** wajib menggunakan kode warna semantik berikut:

- **Status Tercapai (`GREEN`):**
  - Latar: `#ECFDF5` (`bg-emerald-50`)
  - Teks & Ikon: `#065F46` (`text-emerald-800`)
  - Border & Indikator: `#10B981` (`border-emerald-500`)
- **Status Waspada (`YELLOW`):**
  - Latar: `#FFFBEB` (`bg-amber-50`)
  - Teks & Ikon: `#92400E` (`text-amber-800`)
  - Border & Indikator: `#F59E0B` (`border-amber-500`)
- **Status Kritis (`RED`):**
  - Latar: `#FEF2F2` (`bg-red-50`)
  - Teks & Ikon: `#991B1B` (`text-red-800`)
  - Border & Indikator: `#EF4444` (`border-red-500`)

## 4. Tipografi & Komponen Interaktif
- **Font Utama:** `Geist` / `Plus Jakarta Sans` (Sans-serif bersih) dan `Geist Mono` untuk angka mata uang Rupiah, *timer* durasi transaksi, serta kode KPI (`K01`–`K12`).
- **Animasi (`framer-motion`):**
  - Gunakan animasi transisi lembut (`duration: 0.25`, `ease: "easeOut"`) saat menambah/menghapus item keranjang POS dan membuka modal *Blind Closing*.
  - Terapkan efek transisi halus saat status warna kotak sasaran strategis berubah.
- **Diagram Strategy Map (`@xyflow/react`):**
  - Susun 4 baris horizontal (*swimlanes*) berurutan dari atas ke bawah: **Finansial $\rightarrow$ Pelanggan $\rightarrow$ Proses Internal $\rightarrow$ Pembelajaran & Pertumbuhan**.
  - Gunakan konektor panah mengarah ke atas (`animated: true`) untuk memvisualisasikan hubungan sebab-akibat (*cause-and-effect*).