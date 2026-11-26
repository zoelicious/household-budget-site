// Titik mulai situs: membaca alamat hash, menggambar halaman yang diminta,
// lalu memasang semua tombol dan formulir supaya benar-benar bekerja.

import {
  PEMASUKAN, TAGIHAN, TUJUAN, TREN_BULANAN, BULAN_INI,
  SUMBER_ACUAN, SUMBER_ACUAN_BARU, totalPemasukan, rupiah, KATEGORI,
} from "./data.js";
import { gambarDonat, gambarBatang } from "./charts.js";
import {
  semuaTransaksi, tambahTransaksi, ubahTransaksi, hapusTransaksi,
  cariTransaksi, saringTransaksi, pilihanKategori, tabelTransaksi,
  keluarPerKategori, totalKeluar,
} from "./transactions.js";
import { daftarAnggaran, tabelAnggaran, totalAnggaran, totalTerpakai } from "./budgets.js";

const wadah = document.getElementById("page");
let filterKategori = "";
let kataCari = "";
let sedangUbah = null;

function tandaiNav(route) {
  for (const tautan of document.querySelectorAll("[data-nav]")) {
    tautan.classList.toggle("aktif", tautan.dataset.nav === route);
  }
}

function kartuRingkasan() {
  const masuk = totalPemasukan();
  const keluar = totalTerpakai();
  const sisa = masuk - keluar;
  const anggaran = totalAnggaran();
  return '<div class="grid-kartu">' +
    '<div class="kartu"><div class="label">Pemasukan</div><div class="angka">' + rupiah(masuk) +
    '</div><div class="catatan">Gaji Rp 6.500.000 + sampingan Rp 2.000.000</div></div>' +
    '<div class="kartu"><div class="label">Pengeluaran</div><div class="angka">' + rupiah(keluar) +
    '</div><div class="catatan">Dari ' + semuaTransaksi().length + " transaksi bulan ini</div></div>" +
    '<div class="kartu emas"><div class="label">Sisa bulan ini</div><div class="angka">' + rupiah(sisa) +
    '</div><div class="catatan">Bisa ditabung atau disiapkan untuk tagihan</div></div>' +
    '<div class="kartu"><div class="label">Anggaran dipakai</div><div class="angka">' +
    Math.round((keluar / anggaran) * 100) + "%</div><div class=\"catatan\">" + rupiah(keluar) +
    " dari " + rupiah(anggaran) + "</div></div></div>";
}

function halamanBeranda() {
  const terpakai = keluarPerKategori();
  const donat = KATEGORI.map((k) => ({ nama: k.nama, warna: k.warna, jumlah: terpakai[k.id] || 0 }));
  const tagihanMenunggu = TAGIHAN.filter((t) => t.status !== "Lunas");
  const barisTagihan = tagihanMenunggu.length
    ? tagihanMenunggu.map((t) => "<li><span><span class=\"nama-tagihan\">" + t.nama +
      '</span><br><span class="kecil">Jatuh tempo tanggal ' + t.jatuhTempo +
      '</span></span><span><strong>' + rupiah(t.jumlah) +
      '</strong> <span class="lencana kuning">Menunggu</span></span></li>').join("")
    : "<li>Semua tagihan bulan ini sudah lunas. Kerja bagus!</li>";
  const tujuan = TUJUAN.map((t) => {
    const persen = Math.round((t.terkumpul / t.target) * 100);
    return "<li><span><span class=\"nama-tagihan\">" + t.nama + "</span><br><span class=\"kecil\">" +
      rupiah(t.terkumpul) + " dari " + rupiah(t.target) + " (" + persen + "%)</span></span>" +
      '<span class="lencana hijau">' + persen + "%</span></li>";
  }).join("");
  return '<section class="hero"><h1>Uang keluarga bulan ' + BULAN_INI +
    " terpantau rapi</h1><p>Dompet Keluarga mencatat setiap rupiah yang masuk dan keluar, " +
    "mengingatkan tagihan sebelum jatuh tempo, dan menjaga tabungan tetap jalan.</p>" +
    '<a class="tombol tombol-emas" href="#/transaksi">Catat pengeluaran baru</a></section>' +
    kartuRingkasan() +
    '<div class="dua-kolom"><section class="panel"><h2>Ke mana uang pergi bulan ini</h2>' +
    gambarDonat(donat) +
    '<p class="kecil">Angka contoh keluarga Indonesia, ' + SUMBER_ACUAN + ".</p></section>" +
    '<section class="panel"><h2>Tagihan yang masih menunggu</h2><ul class="daftar-tagihan">' +
    barisTagihan + '</ul><p><a href="#/tagihan">Lihat semua tagihan &rarr;</a></p>' +
    "<h2>Tujuan menabung</h2><ul class=\"daftar-tagihan\">" + tujuan +
    '</ul><p><a href="#/tujuan">Lihat semua tujuan &rarr;</a></p></section></div>' +
    '<section class="panel"><h2>Anggaran bulan ini sekilas</h2>' + daftarAnggaran() +
    '<p><a href="#/anggaran">Atur anggaran tiap kategori &rarr;</a></p></section>' +
    '<aside class="tips"><strong>Tips bulan ini:</strong> belanja dapur masih menyisakan Rp 350.000. ' +
    "Sisihkan sisa itu ke dana darurat begitu gajian masuk, sebelum dipakai yang lain.</aside>";
}

function halamanTransaksi() {
  const daftar = saringTransaksi(filterKategori, kataCari);
  const isiForm = sedangUbah
    ? { nama: sedangUbah.nama, kategori: sedangUbah.kategori, jumlah: sedangUbah.jumlah, tanggal: sedangUbah.tanggal, judul: "Ubah transaksi", tombol: "Simpan perubahan" }
    : { nama: "", kategori: "dapur", jumlah: "", tanggal: "2026-11-26", judul: "Tambah transaksi baru", tombol: "Simpan transaksi" };
  return '<h1>Transaksi keluarga</h1><p>Semua uang keluar bulan ' + BULAN_INI +
    ". Tambah, ubah, atau hapus di sini — total, grafik, dan anggaran ikut berubah.</p>" +
    '<section class="panel"><h2>' + isiForm.judul + '</h2><div class="pesan" id="pesan-form"></div>' +
    '<form class="tambah" id="form-transaksi">' +
    '<div><label for="f-nama">Nama pengeluaran</label><input id="f-nama" name="nama" required maxlength="80" value="' + isiForm.nama.replace(/"/g, "&quot;") + '" placeholder="Contoh: Belanja sayur di pasar"></div>' +
    '<div><label for="f-jumlah">Jumlah (Rp)</label><input id="f-jumlah" name="jumlah" type="number" min="1000" step="1000" required value="' + isiForm.jumlah + '" placeholder="150000"></div>' +
    '<div><label for="f-kategori">Kategori</label><select id="f-kategori" name="kategori">' + pilihanKategori(isiForm.kategori) + "</select></div>" +
    '<div><label for="f-tanggal">Tanggal</label><input id="f-tanggal" name="tanggal" type="date" required value="' + isiForm.tanggal + '"></div>' +
    '<div class="lebar"><button class="tombol-utama" type="submit">' + isiForm.tombol + "</button> " +
    (sedangUbah ? '<button class="tombol-emas" type="button" id="batal-ubah">Batal</button>' : "") +
    "</div></form></section>" +
    '<section class="panel"><h2>Daftar transaksi</h2><div class="alat-filter">' +
    '<select id="saring-kategori" aria-label="Saring per kategori"><option value="">Semua kategori</option>' +
    pilihanKategori(filterKategori) + '</select>' +
    '<input id="cari-kata" type="search" placeholder="Cari nama pengeluaran…" value="' +
    kataCari.replace(/"/g, "&quot;") + '" aria-label="Cari transaksi"></div>' +
    tabelTransaksi(daftar) +
    '<p class="kecil">Total seluruh transaksi bulan ini: <strong>' + rupiah(totalKeluar(semuaTransaksi())) +
    "</strong>. Angka contoh keluarga Indonesia, " + SUMBER_ACUAN + ".</p></section>";
}

function halamanAnggaran() {
  return "<h1>Anggaran bulan " + BULAN_INI + "</h1><p>Setiap kategori punya batas belanja sendiri. " +
    "Bilah hijau berarti masih aman, kuning berarti hampir habis, merah berarti sudah lewat batas.</p>" +
    '<section class="panel"><h2>Batas belanja tiap kategori</h2>' + daftarAnggaran() +
    '<p class="kecil">Total anggaran ' + rupiah(totalAnggaran()) + " dari pemasukan " +
    rupiah(totalPemasukan()) + ". Selisihnya " + rupiah(totalPemasukan() - totalAnggaran()) +
    " disiapkan untuk tabungan dan dana tak terduga.</p></section>" +
    '<section class="panel"><h2>Ringkasan angka</h2>' + tabelAnggaran() +
    '<p class="kecil">Anggaran disusun dari kebiasaan belanja keluarga. Angka acuan nasional: ' +
    SUMBER_ACUAN_BARU + ".</p></section>" +
    '<aside class="tips"><strong>Cara memakai anggaran:</strong> kalau satu kategori sudah kuning, ' +
    "pindahkan belanja berikutnya ke minggu depan atau ambil dari kategori yang masih longgar.</aside>";
}

function halamanTagihan() {
  const totalTagihan = TAGIHAN.reduce((t, x) => t + x.jumlah, 0);
  const baris = TAGIHAN.map((t) => {
    const lencana = t.status === "Lunas"
      ? '<span class="lencana hijau">Lunas</span>'
      : '<span class="lencana kuning">Menunggu</span>';
    return "<li><span><span class=\"nama-tagihan\">" + t.nama +
      '</span><br><span class="kecil">Jatuh tempo setiap tanggal ' + t.jatuhTempo +
      '</span></span><span><strong>' + rupiah(t.jumlah) + "</strong> " + lencana + "</span></li>";
  }).join("");
  return "<h1>Tagihan rutin</h1><p>Tagihan yang datang setiap bulan, lengkap dengan tanggal jatuh tempo " +
    "supaya tidak ada yang terlewat dan kena denda.</p>" +
    '<section class="panel"><h2>Semua tagihan bulan ' + BULAN_INI + "</h2><ul class=\"daftar-tagihan\">" +
    baris + '</ul><p>Total tagihan bulan ini: <strong>' + rupiah(totalTagihan) +
    "</strong>. Sudah lunas: <strong>" +
    rupiah(TAGIHAN.filter((t) => t.status === "Lunas").reduce((t, x) => t + x.jumlah, 0)) +
    "</strong>.</p></section>" +
    '<aside class="tips"><strong>Jangan sampai telat:</strong> internet rumah jatuh tempo tanggal 25 dan ' +
    "masih menunggu. Lunasi sebelum tanggal itu supaya koneksi anak belajar tidak putus.</aside>";
}

function halamanTujuan() {
  const kartu = TUJUAN.map((t) => {
    const persen = Math.round((t.terkumpul / t.target) * 100);
    const kurang = t.target - t.terkumpul;
    return '<section class="panel"><h2>' + t.nama + "</h2><p>" + t.catatan + "</p>" +
      '<div class="baris-anggaran"><div class="baris-atas"><span class="nama">' + rupiah(t.terkumpul) +
      " terkumpul</span><span>Target " + rupiah(t.target) + "</span></div>" +
      '<div class="luar-bilah"><div class="isi-bilah" style="width:' + persen + '%"></div></div>' +
      '<div class="baris-atas"><span>' + persen + "% tercapai</span><span>Kurang " + rupiah(kurang) +
      "</span></div></div></section>";
  }).join("");
  const totalTerkumpul = TUJUAN.reduce((t, x) => t + x.terkumpul, 0);
  const totalTarget = TUJUAN.reduce((t, x) => t + x.target, 0);
  return "<h1>Tujuan menabung</h1><p>Menabung jadi gampang kalau tujuannya jelas dan kemajuannya kelihatan. " +
    "Total terkumpul sekarang <strong>" + rupiah(totalTerkumpul) + "</strong> dari target <strong>" +
    rupiah(totalTarget) + "</strong>.</p>" + kartu +
    '<aside class="tips"><strong>Aturan praktis:</strong> sisihkan tabungan begitu gajian masuk, ' +
    "bukan dari sisa belanja. Sisa bulan ini Rp 2.330.000 — masukkan Rp 1.000.000 ke dana darurat dulu.</aside>";
}

function halamanLaporan() {
  const terpakai = keluarPerKategori();
  const donat = KATEGORI.map((k) => ({ nama: k.nama, warna: k.warna, jumlah: terpakai[k.id] || 0 }));
  const barisTren = TREN_BULANAN.map((t) =>
    "<tr><td>" + t.bulan + ' 2026</td><td class="kanan">' + rupiah(t.pemasukan) +
    '</td><td class="kanan">' + rupiah(t.pengeluaran) + '</td><td class="kanan">' +
    rupiah(t.pemasukan - t.pengeluaran) + "</td></tr>"
  ).join("");
  return "<h1>Laporan keuangan keluarga</h1><p>Enam bulan terakhir dalam satu pandangan: " +
    "dari mana uang datang, ke mana uang pergi, dan berapa yang berhasil disimpan.</p>" +
    '<section class="panel"><h2>Tren pemasukan dan pengeluaran</h2>' + gambarBatang(TREN_BULANAN) +
    '<p class="kecil">Pemasukan stabil Rp 8.500.000 tiap bulan. Pengeluaran tertinggi pada September 2026 ' +
    "(Rp 6.300.000) karena biaya sekolah. Angka acuan nasional: " + SUMBER_ACUAN + ".</p></section>" +
    '<div class="dua-kolom"><section class="panel"><h2>Pembagian belanja bulan ini</h2>' +
    gambarDonat(donat) + "</section>" +
    '<section class="panel"><h2>Anggaran lawan kenyataan</h2>' + tabelAnggaran() + "</section></div>" +
    '<section class="panel"><h2>Tabel enam bulan</h2><table><thead><tr><th>Bulan</th>' +
    '<th class="kanan">Pemasukan</th><th class="kanan">Pengeluaran</th><th class="kanan">Sisa</th>' +
    "</tr></thead><tbody>" + barisTren + "</tbody></table>" +
    '<p class="kecil">Total sisa enam bulan: <strong>' + rupiah(TREN_BULANAN.reduce((t, x) => t + x.pemasukan - x.pengeluaran, 0)) +
    "</strong>. Rata-rata pengeluaran per bulan: <strong>" +
    rupiah(TREN_BULANAN.reduce((t, x) => t + x.pengeluaran, 0) / TREN_BULANAN.length) +
    "</strong>.</p></section>";
}

function gambarHalaman() {
  const hash = window.location.hash || "#/";
  const route = hash.replace(/^#\//, "").split("/")[0] || "home";
  let isi = "";
  let kunci = "home";
  if (route === "transaksi") { isi = halamanTransaksi(); kunci = "transaksi"; }
  else if (route === "anggaran") { isi = halamanAnggaran(); kunci = "anggaran"; }
  else if (route === "tagihan") { isi = halamanTagihan(); kunci = "tagihan"; }
  else if (route === "tujuan") { isi = halamanTujuan(); kunci = "tujuan"; }
  else if (route === "laporan") { isi = halamanLaporan(); kunci = "laporan"; }
  else { isi = halamanBeranda(); kunci = "home"; }
  wadah.innerHTML = isi;
  tandaiNav(kunci);
  window.scrollTo(0, 0);
  if (kunci === "transaksi") pasangTransaksi();
}

function pasangTransaksi() {
  const form = document.getElementById("form-transaksi");
  const pesan = document.getElementById("pesan-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nama = String(data.get("nama") || "");
    const kategori = String(data.get("kategori") || "dapur");
    const jumlah = Number(data.get("jumlah"));
    const tanggal = String(data.get("tanggal") || "2026-11-26");
    if (!nama.trim() || !(jumlah > 0)) {
      pesan.textContent = "Isi nama pengeluaran dan jumlah yang benar dulu.";
      return;
    }
    if (sedangUbah) {
      const tersimpan = ubahTransaksi(sedangUbah.id, nama, kategori, jumlah, tanggal);
      if (!tersimpan) {
        pesan.textContent = "Nama pengeluaran wajib diisi dan jumlah harus lebih dari Rp 0.";
        return;
      }
      pesan.textContent = "Transaksi sudah diubah. Total dan anggaran ikut berubah.";
      sedangUbah = null;
    } else {
      const tersimpan = tambahTransaksi(nama, kategori, jumlah, tanggal);
      if (!tersimpan) {
        pesan.textContent = "Nama pengeluaran wajib diisi dan jumlah harus lebih dari Rp 0.";
        return;
      }
      pesan.textContent = "Transaksi baru sudah disimpan.";
    }
    gambarHalaman();
    const baru = document.getElementById("pesan-form");
    if (baru) baru.textContent = pesan.textContent;
  });
  const batal = document.getElementById("batal-ubah");
  if (batal) batal.addEventListener("click", () => { sedangUbah = null; gambarHalaman(); });
  const saring = document.getElementById("saring-kategori");
  if (saring) saring.addEventListener("change", () => { filterKategori = saring.value; gambarHalaman(); });
  const cari = document.getElementById("cari-kata");
  if (cari) cari.addEventListener("input", () => { kataCari = cari.value; gambarHalaman(); });
  for (const tombol of document.querySelectorAll("[data-hapus]")) {
    tombol.addEventListener("click", () => {
      hapusTransaksi(Number(tombol.dataset.hapus));
      gambarHalaman();
    });
  }
  for (const tombol of document.querySelectorAll("[data-ubah]")) {
    tombol.addEventListener("click", () => {
      sedangUbah = cariTransaksi(Number(tombol.dataset.ubah));
      gambarHalaman();
    });
  }
}

window.addEventListener("hashchange", gambarHalaman);
gambarHalaman();
