// Menghitung anggaran tiap kategori dari angka terpakai yang sebenarnya
// dan menggambar baris kemajuan untuk halaman Anggaran dan ringkasannya
// di beranda.

import { KATEGORI, rupiah } from "./data.js";
import { keluarPerKategori } from "./transactions.js";
import { bilahKemajuan } from "./charts.js";

export function ringkasanAnggaran() {
  const terpakai = keluarPerKategori();
  return KATEGORI.map((k) => {
    const pakai = terpakai[k.id] || 0;
    const sisa = k.anggaran - pakai;
    const persen = k.anggaran > 0 ? (pakai / k.anggaran) * 100 : 0;
    return { ...k, terpakai: pakai, sisa, persen };
  });
}

export function totalAnggaran() {
  return KATEGORI.reduce((t, k) => t + k.anggaran, 0);
}

export function totalTerpakai() {
  return ringkasanAnggaran().reduce((t, r) => t + r.terpakai, 0);
}

export function barisAnggaran(r) {
  const keterangan = r.sisa >= 0
    ? "Sisa " + rupiah(r.sisa) + " dari " + rupiah(r.anggaran)
    : "Melewati " + rupiah(-r.sisa) + " dari " + rupiah(r.anggaran);
  return '<div class="baris-anggaran"><div class="baris-atas"><span class="nama">' + r.nama +
    '</span><span>' + rupiah(r.terpakai) + " dari " + rupiah(r.anggaran) + "</span></div>" +
    bilahKemajuan(r.persen) +
    '<div class="baris-atas"><span>' + Math.round(r.persen) + "% terpakai</span>" +
    '<span class="sisa' + (r.sisa < 0 ? " lewat" : "") + '">' + keterangan + "</span></div></div>";
}

export function daftarAnggaran() {
  return ringkasanAnggaran().map(barisAnggaran).join("");
}

export function tabelAnggaran() {
  const ringkasan = ringkasanAnggaran();
  const baris = ringkasan.map((r) =>
    "<tr><td>" + r.nama + '</td><td class="kanan">' + rupiah(r.anggaran) +
    '</td><td class="kanan">' + rupiah(r.terpakai) + '</td><td class="kanan">' +
    rupiah(r.sisa) + "</td></tr>"
  ).join("");
  return '<table><thead><tr><th>Kategori</th><th class="kanan">Anggaran</th>' +
    '<th class="kanan">Terpakai</th><th class="kanan">Sisa</th></tr></thead><tbody>' +
    baris + '</tbody><tfoot><tr class="total"><td>Total</td><td class="kanan">' +
    rupiah(totalAnggaran()) + '</td><td class="kanan">' + rupiah(totalTerpakai()) +
    '</td><td class="kanan">' + rupiah(totalAnggaran() - totalTerpakai()) +
    "</td></tr></tfoot></table>";
}
