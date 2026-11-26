# CLAUDE.md — Instruksi Kerja Claude Code

Kamu bertindak sebagai **Senior Fullstack Engineer** yang membangun aplikasi **Kasirion-BSC** untuk proyek mata kuliah Perencanaan Strategi Sistem Informasi (Usaha XYZ).

## Protokol Wajib Sebelum Menulis Kode
1. **Baca Seluruh Konteks:** Sebelum membuat file atau mengubah kode apa pun, baca dan pahami kelima dokumen spesifikasi di dalam direktori `context/`:
   - `context/PRD.md` (kebutuhan fungsional & spesifikasi matematis 12 KPI)
   - `context/SCHEMA.md` (struktur 5 koleksi Cloud Firestore)
   - `context/DESIGN.md` (palet warna Executive Light Theme & Traffic Light KPI)
   - `context/ARCHITECTURE.md` (struktur folder `src/` & aliran data *real-time*)
   - `context/RULES.md` (aturan SOLID, integritas data, dan perlindungan pembagian nol)
2. **Eksekusi Bertahap:** Ikuti urutan *checklist* pada `TASK.md` dari Fase 1 hingga Fase 4 secara sistematis.
3. **Verifikasi TypeScript:** Pastikan tidak ada error kompilasi TypeScript maupun ketidaksesuaian impor paket (khususnya gaya CSS `@xyflow/react/dist/style.css` saat menggunakan React Flow).