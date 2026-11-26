// Data contoh satu keluarga di Indonesia untuk bulan November 2026.
// Semua angka di sini saling cocok: jumlah transaksi tiap kategori sama
// dengan angka terpakai di anggaran, dan totalnya sama dengan yang tampil
// di beranda serta laporan.

export const SUMBER_ACUAN = "BPS, 2024";
export const SUMBER_ACUAN_BARU = "BPS, 2025";
export const BULAN_INI = "November 2026";

export const PEMASUKAN = [
  { nama: "Gaji bulanan", jumlah: 6500000 },
  { nama: "Usaha sampingan", jumlah: 2000000 },
];

export const KATEGORI = [
  { id: "dapur", nama: "Belanja Dapur", warna: "#15803d", anggaran: 2200000 },
  { id: "listrik", nama: "Listrik dan Air", warna: "#b45309", anggaran: 650000 },
  { id: "transport", nama: "Transport", warna: "#0e7490", anggaran: 900000 },
  { id: "sekolah", nama: "Sekolah Anak", warna: "#6d28d9", anggaran: 1500000 },
  { id: "cicilan", nama: "Cicilan", warna: "#be185d", anggaran: 1200000 },
  { id: "hiburan", nama: "Hiburan", warna: "#ca8a04", anggaran: 500000 },
];

export const TRANSAKSI_AWAL = [
  { id: 1, tanggal: "2026-11-02", nama: "Belanja pasar minggu pertama", kategori: "dapur", jumlah: 450000 },
  { id: 2, tanggal: "2026-11-03", nama: "Token listrik", kategori: "listrik", jumlah: 350000 },
  { id: 3, tanggal: "2026-11-04", nama: "SPP sekolah anak", kategori: "sekolah", jumlah: 900000 },
  { id: 4, tanggal: "2026-11-05", nama: "Bensin motor", kategori: "transport", jumlah: 240000 },
  { id: 5, tanggal: "2026-11-06", nama: "Cicilan motor", kategori: "cicilan", jumlah: 700000 },
  { id: 6, tanggal: "2026-11-08", nama: "Belanja supermarket mingguan", kategori: "dapur", jumlah: 520000 },
  { id: 7, tanggal: "2026-11-09", nama: "Air PDAM", kategori: "listrik", jumlah: 130000 },
  { id: 8, tanggal: "2026-11-10", nama: "Buku dan alat tulis", kategori: "sekolah", jumlah: 350000 },
  { id: 9, tanggal: "2026-11-12", nama: "Bensin mobil", kategori: "transport", jumlah: 300000 },
  { id: 10, tanggal: "2026-11-13", nama: "Nonton bioskop keluarga", kategori: "hiburan", jumlah: 150000 },
  { id: 11, tanggal: "2026-11-14", nama: "Pasar minggu kedua", kategori: "dapur", jumlah: 380000 },
  { id: 12, tanggal: "2026-11-15", nama: "Cicilan ponsel", kategori: "cicilan", jumlah: 500000 },
  { id: 13, tanggal: "2026-11-16", nama: "Parkir dan tol", kategori: "transport", jumlah: 180000 },
  { id: 14, tanggal: "2026-11-18", nama: "Daging dan ayam", kategori: "dapur", jumlah: 300000 },
  { id: 15, tanggal: "2026-11-19", nama: "Les tambahan anak", kategori: "sekolah", jumlah: 250000 },
  { id: 16, tanggal: "2026-11-20", nama: "Makan di luar bersama keluarga", kategori: "hiburan", jumlah: 170000 },
  { id: 17, tanggal: "2026-11-21", nama: "Beras dan minyak goreng", kategori: "dapur", jumlah: 200000 },
  { id: 18, tanggal: "2026-11-22", nama: "Token listrik tambahan", kategori: "listrik", jumlah: 100000 },
];

export const TAGIHAN = [
  { nama: "SPP sekolah anak", jumlah: 900000, jatuhTempo: 5, status: "Lunas" },
  { nama: "Listrik", jumlah: 350000, jatuhTempo: 10, status: "Lunas" },
  { nama: "Air PDAM", jumlah: 130000, jatuhTempo: 15, status: "Lunas" },
  { nama: "Cicilan motor", jumlah: 700000, jatuhTempo: 20, status: "Lunas" },
  { nama: "Internet rumah", jumlah: 300000, jatuhTempo: 25, status: "Menunggu" },
  { nama: "Iuran RT", jumlah: 50000, jatuhTempo: 1, status: "Lunas" },
];

export const TUJUAN = [
  { nama: "Dana darurat", target: 25500000, terkumpul: 14250000, catatan: "Cukup untuk tiga bulan pengeluaran keluarga." },
  { nama: "Tabungan pendidikan anak", target: 12000000, terkumpul: 4800000, catatan: "Untuk biaya masuk sekolah tahun ajaran baru." },
  { nama: "Liburan keluarga", target: 6000000, terkumpul: 2400000, catatan: "Rencana jalan-jalan akhir tahun bersama anak." },
];

export const TREN_BULANAN = [
  { bulan: "Jun", pemasukan: 8500000, pengeluaran: 5800000 },
  { bulan: "Jul", pemasukan: 8500000, pengeluaran: 6050000 },
  { bulan: "Agu", pemasukan: 8500000, pengeluaran: 5950000 },
  { bulan: "Sep", pemasukan: 8500000, pengeluaran: 6300000 },
  { bulan: "Okt", pemasukan: 8500000, pengeluaran: 6050000 },
  { bulan: "Nov", pemasukan: 8500000, pengeluaran: 6170000 },
];

export function totalPemasukan() {
  return PEMASUKAN.reduce((t, p) => t + p.jumlah, 0);
}

export function namaKategori(id) {
  const ketemu = KATEGORI.find((k) => k.id === id);
  return ketemu ? ketemu.nama : id;
}

export function warnaKategori(id) {
  const ketemu = KATEGORI.find((k) => k.id === id);
  return ketemu ? ketemu.warna : "#57534e";
}

export function rupiah(nilai) {
  return "Rp " + Math.round(nilai).toLocaleString("id-ID");
}
