# Proposal: jenis entri dan media

## Status

Usulan untuk ditinjau pemilik. Tidak ada schema, migrasi, upload, atau
perilaku artikel yang diubah oleh dokumen ini.

## Kesenjangan saat ini

Model artikel saat ini menyediakan satu cover dan konten Tiptap; model
media tidak menyatakan apakah entri adalah artikel, galeri foto, atau
video. Karena itu data produksi belum dapat membedakan ketiga format
secara andal. Fixture Koleksi memakai properti opsional lokal dan tidak
menjadi sumber data produksi.

## Usulan model

- Tambahkan `kind` dengan nilai `artikel`, `foto`, atau `video` pada
  entri.
- Simpan media utama melalui relasi ke media yang sudah ada, bukan
  binary atau URL bebas di baris artikel.
- Galeri foto memakai relasi urut satu-ke-banyak yang menyimpan alt text
  dan caption per foto.
- Video menyimpan referensi poster wajib, durasi opsional, caption track
  opsional, serta URL media melalui storage service.
- Pertahankan metadata ukuran dan tipe media pada tabel media; validasi
  object key, MIME, ukuran, dan hak akses di server.

## Dampak

Perubahan membutuhkan persetujuan sebelum migration dan rencana
backfill. Data lama perlu dipetakan sebagai `artikel`; entri foto/video
harus memiliki poster/alt text yang valid. Query publik, sitemap,
metadata, editor Tiptap, pratinjau admin, dan halaman artikel perlu
memakai adapter jenis yang sama. Upload video tetap tidak tersedia
sampai kebijakan ukuran dan delivery disetujui; R2 bukan layanan
streaming adaptif.

## Ekstensi Tiptap lanjutan

Usulan ekstensi galeri menyimpan referensi media terurut beserta alt text
dan caption. Usulan ekstensi video hanya menyimpan referensi media dan
poster; render memakai kontrol native, `preload="none"`, tanpa autoplay,
dan fallback unduh. Validasi dokumen server harus menolak URL/protokol
yang tidak aman.
