// Menyimpan daftar transaksi keluarga dan semua perubahan atasnya.
// Tambah, ubah, dan hapus di sini langsung mengubah angka yang tampil di
// beranda, anggaran, dan laporan, karena semua halaman membaca dari
// daftar yang sama.

import { TRANSAKSI_AWAL, KATEGORI, namaKategori, rupiah } from "./data.js";

let daftar = TRANSAKSI_AWAL.map((t) => ({ ...t }));
let idBerikutnya = Math.max(0, ...daftar.map((t) => t.id)) + 1;

export function semuaTransaksi() {
  return daftar.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal));
}

export function totalKeluar(transaksi) {
  return transaksi.reduce((t, x) => t + x.jumlah, 0);
}

export function keluarPerKategori() {
  const hasil = {};
  for (const k of KATEGORI) hasil[k.id] = 0;
  for (const t of daftar) {
    if (hasil[t.kategori] === undefined) hasil[t.kategori] = 0;
    hasil[t.kategori] += t.jumlah;
  }
  return hasil;
}

function masukanSah(nama, jumlah) {
  const angka = Math.round(Number(jumlah));
  return String(nama || "").trim() !== "" && Number.isFinite(angka) && angka > 0;
}

export function tambahTransaksi(nama, kategori, jumlah, tanggal) {
  if (!masukanSah(nama, jumlah)) return null;
  const baru = {
    id: idBerikutnya,
    tanggal: tanggal || "2026-11-26",
    nama: nama.trim(),
    kategori,
    jumlah: Math.round(Number(jumlah)),
  };
  idBerikutnya += 1;
  daftar.push(baru);
  return baru;
}

export function ubahTransaksi(id, nama, kategori, jumlah, tanggal) {
  const baris = daftar.find((t) => t.id === id);
  if (!baris || !masukanSah(nama, jumlah)) return null;
  baris.nama = nama.trim();
  baris.kategori = kategori;
  baris.jumlah = Math.round(Number(jumlah));
  baris.tanggal = tanggal;
  return baris;
}

export function hapusTransaksi(id) {
  daftar = daftar.filter((t) => t.id !== id);
}

export function cariTransaksi(id) {
  return daftar.find((t) => t.id === id) || null;
}

export function saringTransaksi(kategori, kataKunci) {
  const kata = (kataKunci || "").trim().toLowerCase();
  return semuaTransaksi().filter((t) => {
    const cocokKategori = !kategori || t.kategori === kategori;
    const cocokKata = !kata || t.nama.toLowerCase().includes(kata);
    return cocokKategori && cocokKata;
  });
}

export function pilihanKategori(terpilih) {
  return KATEGORI.map((k) =>
    '<option value="' + k.id + '"' + (k.id === terpilih ? " selected" : "") + ">" + k.nama + "</option>"
  ).join("");
}

export function barisTabel(t) {
  return "<tr><td>" + t.tanggal + "</td><td>" + t.nama + "</td><td>" +
    namaKategori(t.kategori) + '</td><td class="kanan">' + rupiah(t.jumlah) + "</td>" +
    '<td class="kanan"><button type="button" class="tombol-ubah" data-ubah="' + t.id +
    '">Ubah</button> <button type="button" class="tombol-hapus" data-hapus="' + t.id +
    '">Hapus</button></td></tr>';
}

export function tabelTransaksi(transaksi) {
  if (transaksi.length === 0) {
    return '<p>Tidak ada transaksi yang cocok. Ubah filter atau kata pencarian di atas.</p>';
  }
  const baris = transaksi.map(barisTabel).join("");
  return '<table><thead><tr><th>Tanggal</th><th>Nama</th><th>Kategori</th>' +
    '<th class="kanan">Jumlah</th><th class="kanan">Aksi</th></tr></thead><tbody>' +
    baris + '</tbody><tfoot><tr class="total"><td colspan="3">Total yang tampil</td><td class="kanan">' +
    rupiah(totalKeluar(transaksi)) + "</td><td></td></tr></tfoot></table>";
}
