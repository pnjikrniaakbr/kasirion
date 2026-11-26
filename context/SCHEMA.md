# SCHEMA.md — Skema Database Cloud Firestore

Database menggunakan **Firebase Cloud Firestore** dengan 5 koleksi (*collections*) utama untuk mendukung sinkronisasi *real-time* antara layar kasir dan dasbor eksekutif.

## 1. Collection: `products`
Menyimpan master produk katalog dan perbandingan stok sistem vs stok fisik (sumber data `K11`).

| Field | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `string` | Document ID unik produk (contoh: `"PRD-001"`) |
| `name` | `string` | Nama produk (contoh: `"Kopi Susu Gula Aren"`) |
| `category` | `string` | Kategori (`"Minuman"` \| `"Makanan"` \| `"Snack"`) |
| `price` | `number` | Harga satuan dalam Rupiah |
| `systemStock` | `number` | Jumlah stok tercatat di sistem (berkurang otomatis saat transaksi `SUCCESS`) |
| `physicalStock` | `number` | Jumlah stok fisik aktual berdasarkan hasil *stock opname* |
| `updatedAt` | `Timestamp` | Waktu pembaruan terakhir |

## 2. Collection: `transactions`
Mencatat seluruh riwayat percobaan dan penyelesaian transaksi POS (sumber data `K02`, `K03`, `K04`, `K09`, serta agregasi penjualan `K01`).

| Field | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `string` | Document ID transaksi |
| `attemptId` | `string` | ID percobaan bayar unik untuk mencegah duplikasi omzet saat *retry* |
| `items` | `Array<Object>` | Daftar item: `{ productId: string, name: string, qty: number, price: number }` |
| `totalAmount` | `number` | Total nominal transaksi (Rupiah) |
| `paymentMethod` | `string` | `"TUNAI"` \| `"QRIS"` |
| `paymentStatus` | `string` | `"SUCCESS"` \| `"FAILED"` |
| `queueWaitSeconds` | `number` | Waktu tunggu antrean pelanggan dalam detik (`K02`) |
| `durationSeconds` | `number` | Durasi pemrosesan transaksi di kasir dalam detik (`K03`) |
| `customerRating` | `number \| null` | Penilaian kepuasan pelanggan skala `1`–`5` (`K09`) |
| `createdAt` | `Timestamp` | Waktu pencatatan transaksi |

## 3. Collection: `shifts`
Menyimpan catatan penutupan kasir metode *Blind Closing* setiap pergantian shift (sumber data `K01`, `K05`, `K10`).

| Field | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `string` | Document ID shift |
| `cashierName` | `string` | Nama kasir yang bertugas |
| `expectedCash` | `number` | Total penerimaan tunai yang tercatat sistem pada shift terkait |
| `actualPhysicalCash` | `number` | Jumlah uang tunai fisik yang dihitung dan diinput kasir secara buta |
| `varianceAmount` | `number` | Selisih absolut dalam Rupiah: `Math.abs(actualPhysicalCash - expectedCash)` |
| `variancePercentage` | `number` | Persentase selisih kas (`K01`) |
| `closingDurationMinutes` | `number` | Lama proses tutup kasir dalam menit (`K05`) |
| `isBlindClosingCompliant` | `boolean` | Status kepatuhan menjalankan prosedur *blind closing* (`K10`) |
| `closedAt` | `Timestamp` | Waktu penyelesaian tutup shift |

## 4. Collection: `incidents`
Mencatat log gangguan teknis atau jaringan yang terjadi pada jam operasional toko (sumber data `K06`).

| Field | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `string` | Document ID insiden |
| `description` | `string` | Deskripsi gangguan (contoh: `"Koneksi gateway QRIS terputus"`) |
| `downtimeMinutes` | `number` | Durasi gangguan dalam menit |
| `totalOperationalMinutes` | `number` | Total menit operasional standar pada periode evaluasi (default: `720` menit/hari) |
| `recordedAt` | `Timestamp` | Waktu pencatatan insiden |

## 5. Collection: `staff_metrics`
Menyimpan rekam jejak pelatihan kasir baru dan evaluasi kegunaan antarmuka (sumber data `K07`, `K08`, `K12`).

| Field | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `string` | Document ID evaluasi staf |
| `cashierName` | `string` | Nama kasir yang dievaluasi |
| `sandboxPassRate` | `number` | Persentase kelulusan tugas simulasi `0`–`100` (`K07`) |
| `onboardingDays` | `number` | Lama waktu adaptasi hingga bertugas mandiri dalam hari (`K08`) |
| `usabilityScore` | `number` | Skor kemudahan penggunaan UI skala `0`–`100` (`K12`) |
| `evaluatedAt` | `Timestamp` | Waktu evaluasi |