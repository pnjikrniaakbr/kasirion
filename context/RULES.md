# RULES.md — Standar & Aturan Implementasi Kode

## 1. Prinsip Arsitektur & SOLID
- **Single Responsibility Principle (SRP):**
  - Komponen di `src/components/` hanya bertugas menangani tampilan UI dan interaksi pengguna.
  - Seluruh operasi baca/tulis database wajib ditempatkan di `src/lib/firestore-service.ts`.
  - Seluruh rumus matematis 12 KPI dan penentuan warna *Traffic Light* wajib berada di `src/lib/kpi-calculator.ts`.
- **Strict TypeScript:** Dilarang menggunakan tipe `any`. Seluruh struktur dokumen Firestore dan output KPI harus mengacu pada `src/types/bsc.ts`.

## 2. Aturan Integritas Data & Rumus KPI
1. **Perlindungan Pembagian Nol (*Division by Zero Guard*):**
   - Setiap perhitungan persentase atau rata-rata (`K01` s.d. `K12`) wajib memeriksa apakah penyebut bernilai `0` atau array data kosong (`length === 0`). Jika kosong, kembalikan nilai aman tanpa `NaN` atau `Infinity`.
2. **Keunikan *Attempt ID* & Kegagalan Pembayaran:**
   - Setiap klik tombol proses bayar menghasilkan `attemptId` unik.
   - Jika pembayaran berstatus `FAILED` (misal simulasi gangguan QRIS), sistem **tidak boleh** memotong `systemStock` pada koleksi `products` dan **tidak boleh** menambah nominal penjualan tunai shift, namun tetap mencatatnya ke koleksi `transactions` sebagai pembagi pada rumus **K04 (*Payment Success Rate*)**.
3. **Logika Penurunan Status pada Strategy Map:**
   - Warna node sasaran strategis pada **Strategy Map** (`F01`, `C01`, `I01`, `L01`, dst.) ditentukan otomatis oleh KPI pendukung di bawahnya: jika salah satu KPI pendukung berstatus `RED`, maka node sasaran berubah menjadi `RED`; jika tidak ada `RED` namun ada `YELLOW`, node menjadi `YELLOW`; jika semua tercapai, node menjadi `GREEN`.

## 3. Aturan Pengalaman Pengguna & Demo Presentasi
- **Umpan Balik Instan:** Setiap aksi penting (transaksi berhasil, gagal bayar, tutup shift selesai, atau insiden dicatat) wajib memunculkan notifikasi *toast* menggunakan `sonner`.
- **Fitur Reset Data Demo:** Sediakan tombol **"Reset Data Demo"** di antarmuka untuk menghapus data uji coba sementara dan mengisi ulang data *seed* standar agar demonstrasi di depan dosen selalu siap dijalankan kapan saja.