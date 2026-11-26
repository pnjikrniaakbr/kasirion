# Product Requirements Document (PRD) — Kasirion-BSC

## 1. Ringkasan Proyek
- **Nama Aplikasi:** Kasirion-BSC
- **Konteks Akademik:** Tugas Kelompok Mata Kuliah Perencanaan Strategi Sistem Informasi (PSSI)
- **Studi Kasus:** Usaha XYZ (Sektor Ritel / F&B)
- **Posisi Portofolio Aplikasi (McFarlan Strategic Grid):** Kuadran **Factory** (operasional harian sangat bergantung pada keandalan, kecepatan, dan akurasi sistem POS).
- **Tujuan Utama:** Mewujudkan rancangan *Strategy Map* dan 12 Indikator Kinerja Kunci (KPI) berbasis *Balanced Scorecard* (BSC) ke dalam bentuk purwarupa (*prototype*) aplikasi web yang mampu melacak log transaksi kasir secara *real-time* dan menghitung skor kinerja strategis secara otomatis.

## 2. Peran Pengguna (*User Roles*)
1. **Kasir (Mode Operasional):**
   - Memproses transaksi penjualan harian (pemilihan produk, keranjang belanja, pembayaran Tunai dan QRIS).
   - Merekam durasi transaksi otomatis dan mengumpulkan penilaian kepuasan pelanggan pasca-pembayaran.
   - Menjalankan prosedur tutup kasir buta (*Blind Closing*) pada akhir shift.
   - Mengikuti mode latihan simulasi (*Sandbox*) bagi kasir baru.
2. **Pengelola / Pemilik Usaha (Mode Eksekutif BSC):**
   - Memantau peta hubungan sebab-akibat strategis melalui diagram **Strategy Map** interaktif.
   - Mengaudit nilai aktual, target, dan status *Traffic Light* (Hijau, Kuning, Merah) dari ke-12 KPI (`K01`–`K12`).
   - Menjalankan panel simulator skenario bisnis (insiden *downtime* jaringan, *stock opname*, maupun reset data demo).

## 3. Pemetaan Sasaran Strategis & 12 KPI Balanced Scorecard

### A. Perspektif Finansial (`F01`, `F02`)
- **Sasaran Strategis:**
  - `F01`: Menjamin akurasi dan integritas penerimaan kas operasional.
  - `F02`: Menjaga efisiensi biaya operasional dan stabilitas pendapatan harian.
- **Indikator Kinerja Kunci:**
  - **K01 — Tingkat Selisih Kas (*Cash Variance Rate*)**
    - **Rumus:** `(|Kas Fisik - Kas Sistem| / Total Penjualan Tunai) * 100%`
    - **Target & Ambang Batas:**
      - `GREEN` (Tercapai): `0%`
      - `YELLOW` (Waspada): `> 0% s.d. 0.5%`
      - `RED` (Kritis): `> 0.5%`

### B. Perspektif Pelanggan (`C01`, `C02`)
- **Sasaran Strategis:**
  - `C01`: Mempercepat layanan transaksi dan meminimalkan antrean di meja kasir.
  - `C02`: Meningkatkan kepuasan dan pengalaman berbelanja pelanggan.
- **Indikator Kinerja Kunci:**
  - **K02 — Rata-rata Waktu Tunggu Antrean (*Queue Wait Time*)**
    - **Rumus:** `Total Waktu Tunggu Antrean (detik) / Jumlah Transaksi`
    - **Target & Ambang Batas:**
      - `GREEN`: `<= 120 detik`
      - `YELLOW`: `121 – 180 detik`
      - `RED`: `> 180 detik`
  - **K09 — Skor Kepuasan Pelanggan (*Customer Satisfaction / CSAT*)**
    - **Rumus:** `Rata-rata Rating Bintang Pelanggan (skala 1–5)`
    - **Target & Ambang Batas:**
      - `GREEN`: `>= 4.5`
      - `YELLOW`: `3.8 – 4.4`
      - `RED`: `< 3.8`

### C. Perspektif Proses Internal (`I01`, `I02`)
- **Sasaran Strategis:**
  - `I01`: Mengoptimalkan kecepatan pemrosesan transaksi, pembayaran digital, dan rekonsiliasi shift.
  - `I02`: Menjamin keandalan ketersediaan layanan POS (*uptime*) serta akurasi stok barang *real-time*.
- **Indikator Kinerja Kunci:**
  - **K03 — Median Durasi Transaksi Kasir**
    - **Rumus:** `Nilai tengah (median) selisih waktu mulai pemindaian item pertama hingga struk tercetak (detik)`
    - **Target & Ambang Batas:**
      - `GREEN`: `<= 45 detik`
      - `YELLOW`: `46 – 60 detik`
      - `RED`: `> 60 detik`
  - **K04 — Tingkat Keberhasilan Pembayaran (*Payment Success Rate*)**
    - **Rumus:** `(Jumlah Percobaan Pembayaran Berhasil / Total Percobaan Pembayaran) * 100%`
    - **Target & Ambang Batas:**
      - `GREEN`: `>= 98%`
      - `YELLOW`: `95% – 97.9%`
      - `RED`: `< 95%`
  - **K05 — Durasi Proses *Closing* Shift**
    - **Rumus:** `Rata-rata waktu penyelesaian rekonsiliasi tutup shift (menit)`
    - **Target & Ambang Batas:**
      - `GREEN`: `<= 15 menit`
      - `YELLOW`: `16 – 25 menit`
      - `RED`: `> 25 menit`
  - **K06 — Ketersediaan Layanan POS (*System Uptime*)**
    - **Rumus:** `((Total Menit Operasional - Total Menit Downtime) / Total Menit Operasional) * 100%`
    - **Target & Ambang Batas:**
      - `GREEN`: `>= 99%`
      - `YELLOW`: `97% – 98.9%`
      - `RED`: `< 97%`
  - **K11 — Akurasi Stok Persediaan (*Inventory Accuracy*)**
    - **Rumus:** `(Jumlah SKU dengan Stok Sistem == Stok Fisik / Total SKU) * 100%`
    - **Target & Ambang Batas:**
      - `GREEN`: `>= 98%`
      - `YELLOW`: `95% – 97.9%`
      - `RED`: `< 95%`

### D. Perspektif Pembelajaran & Pertumbuhan (`L01`–`L06`)
- **Sasaran Strategis:**
  - `L01`–`L02`: Meningkatkan kompetensi operasional dan kecepatan adaptasi kasir baru melalui simulasi terstandar.
  - `L03`–`L04`: Menegakkan disiplin kepatuhan SOP tutup kasir (*Blind Closing*).
  - `L05`–`L06`: Menyediakan antarmuka POS yang intuitif dan ramah pengguna (*high usability*).
- **Indikator Kinerja Kunci:**
  - **K07 — Tingkat Kelulusan Tugas Simulasi Kasir (*Sandbox Pass Rate*)**
    - **Rumus:** `Rata-rata persentase kelulusan skenario uji kasir`
    - **Target & Ambang Batas:**
      - `GREEN`: `>= 90%`
      - `YELLOW`: `80% – 89%`
      - `RED`: `< 80%`
  - **K08 — Rata-rata Lama Adaptasi / Pelatihan Kasir Baru (*Onboarding Duration*)**
    - **Rumus:** `Rata-rata jumlah hari pelatihan hingga kasir siap bertugas mandiri`
    - **Target & Ambang Batas:**
      - `GREEN`: `<= 3 hari`
      - `YELLOW`: `4 – 5 hari`
      - `RED`: `> 5 hari`
  - **K10 — Tingkat Kepatuhan SOP Tutup Kasir (*Blind Closing Compliance*)**
    - **Rumus:** `(Jumlah Shift yang Menjalankan Blind Closing Sesuai SOP / Total Shift) * 100%`
    - **Target & Ambang Batas:**
      - `GREEN`: `100%`
      - `YELLOW`: `90% – 99%`
      - `RED`: `< 90%`
  - **K12 — Skor Kemudahan Antarmuka (*System Usability Scale / SUS*)**
    - **Rumus:** `Rata-rata skor evaluasi usability antarmuka kasir (skala 0–100)`
    - **Target & Ambang Batas:**
      - `GREEN`: `>= 80`
      - `YELLOW`: `68 – 79`
      - `RED`: `< 68`