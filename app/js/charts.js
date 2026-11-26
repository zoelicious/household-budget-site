// Menggambar grafik SVG dari angka yang sudah dihitung, tanpa pustaka luar.
// Dua bentuk yang dipakai situs ini: donat pembagian belanja dan batang
// yang membandingkan pemasukan dengan pengeluaran tiap bulan.

import { rupiah } from "./data.js";

function potongAngka(nilai) {
  return Math.round(nilai * 100) / 100;
}

export function gambarDonat(bagian) {
  const total = bagian.reduce((t, b) => t + b.jumlah, 0);
  if (total <= 0) {
    return '<p class="kecil">Belum ada pengeluaran yang bisa digambar.</p>';
  }
  const r = 80;
  const keliling = 2 * Math.PI * r;
  let mulai = 0;
  const potongan = bagian.map((b) => {
    const porsi = b.jumlah / total;
    const panjang = porsi * keliling;
    const hasil =
      '<circle cx="110" cy="110" r="' + r + '" fill="none" stroke="' + b.warna +
      '" stroke-width="34" stroke-dasharray="' + potongAngka(panjang) + " " +
      potongAngka(keliling - panjang) + '" stroke-dashoffset="' +
      potongAngka(-mulai * keliling) + '" transform="rotate(-90 110 110)"></circle>';
    mulai += porsi;
    return hasil;
  }).join("");
  const tengah =
    '<text x="110" y="104" text-anchor="middle" font-size="15" fill="#57534e">Total belanja</text>' +
    '<text x="110" y="128" text-anchor="middle" font-size="17" font-weight="700" fill="#14532d">' +
    rupiah(total) + "</text>";
  const keterangan = bagian.map((b) =>
    '<span><span class="titik" style="background:' + b.warna + '"></span>' +
    b.nama + " — " + rupiah(b.jumlah) + " (" +
    Math.round((b.jumlah / total) * 100) + "%)</span>"
  ).join("");
  return '<svg class="grafik" viewBox="0 0 220 220" role="img" aria-label="Grafik donat pengeluaran per kategori">' +
    potongan + tengah + "</svg>" +
    '<div class="keterangan-grafik">' + keterangan + "</div>";
}

export function gambarBatang(tren) {
  const lebar = 640;
  const tinggi = 300;
  const alas = 260;
  const atas = 20;
  const terbesar = Math.max(...tren.map((t) => Math.max(t.pemasukan, t.pengeluaran)));
  const skala = (tinggi - atas - 40) / terbesar;
  const lebarKelompok = lebar / tren.length;
  const batang = tren.map((t, i) => {
    const x = i * lebarKelompok + 18;
    const lebarBatang = (lebarKelompok - 44) / 2;
    const tinggiMasuk = t.pemasukan * skala;
    const tinggiKeluar = t.pengeluaran * skala;
    return '<rect x="' + potongAngka(x) + '" y="' + potongAngka(alas - tinggiMasuk) +
      '" width="' + potongAngka(lebarBatang) + '" height="' + potongAngka(tinggiMasuk) +
      '" rx="4" fill="#15803d"><title>Pemasukan ' + t.bulan + ": " + rupiah(t.pemasukan) + "</title></rect>" +
      '<rect x="' + potongAngka(x + lebarBatang + 6) + '" y="' + potongAngka(alas - tinggiKeluar) +
      '" width="' + potongAngka(lebarBatang) + '" height="' + potongAngka(tinggiKeluar) +
      '" rx="4" fill="#b45309"><title>Pengeluaran ' + t.bulan + ": " + rupiah(t.pengeluaran) + "</title></rect>" +
      '<text x="' + potongAngka(x + lebarBatang) + '" y="' + (alas + 22) +
      '" text-anchor="middle" font-size="14" fill="#1c1917">' + t.bulan + "</text>";
  }).join("");
  return '<svg class="grafik" viewBox="0 0 ' + lebar + " " + tinggi +
    '" role="img" aria-label="Grafik batang pemasukan dan pengeluaran enam bulan terakhir">' +
    '<line x1="10" y1="' + alas + '" x2="' + (lebar - 10) + '" y2="' + alas + '" stroke="#d6d3d1" stroke-width="2"></line>' +
    batang + "</svg>" +
    '<div class="keterangan-grafik"><span><span class="titik" style="background:#15803d"></span>Pemasukan</span>' +
    '<span><span class="titik" style="background:#b45309"></span>Pengeluaran</span></div>';
}

export function bilahKemajuan(persen) {
  const aman = Math.max(0, Math.min(100, persen));
  const kelas = persen >= 100 ? "merah" : persen >= 85 ? "kuning" : "";
  return '<div class="luar-bilah"><div class="isi-bilah ' + kelas +
    '" style="width:' + potongAngka(aman) + '%"></div></div>';
}
