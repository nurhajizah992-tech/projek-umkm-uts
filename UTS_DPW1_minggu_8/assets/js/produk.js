// produk.js - data produk diambil dari assets/data/produk.json lewat Fetch API, lalu dirender otomatis.
// Dipakai di Beranda (produk unggulan), Katalog (render, search, filter, sort), dan Detail Produk.
// NOMOR_WA, ambil(), dan ubahTampil() ada di main.js (main.js dimuat lebih dulu).

const LOKASI_DATA = "assets/data/produk.json";
const PESAN_GALAT = "Data produk gagal dimuat. Pastikan halaman dibuka lewat localhost (Laragon atau Live Server), bukan dengan klik dua kali file HTML.";
const KELAS_KARTU = "bg-white dark:bg-gray-800 rounded-[14px] overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition";
let daftarProduk = []; // satu-satunya let di file ini: isinya diisi setelah fetch selesai

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ==================== 1. FETCH DATA JSON ====================
async function muatProduk() {
  if (window.DATA_PRODUK) {
    daftarProduk = window.DATA_PRODUK;
    return daftarProduk;
  }
  const respons = await fetch(LOKASI_DATA);
  if (!respons.ok) {
    throw new Error("Gagal fetch, status " + respons.status);
  }
  daftarProduk = await respons.json();
  console.log("Produk dimuat dari JSON:", daftarProduk.length, "item");
  return daftarProduk;
}

// ==================== 2. RENDER KARTU PRODUK ====================
// Membuat elemen HTML dengan textContent (aman, tidak memakai innerHTML)
function buatElemen(tag, kelas, teks) {
  const elemen = document.createElement(tag);
  if (kelas) {
    elemen.className = kelas;
  }
  if (teks !== undefined) {
    elemen.textContent = teks;
  }
  return elemen;
}

function buatKartu(p) {
  const kartu = buatElemen("article", KELAS_KARTU);

  const wadahFoto = buatElemen("div", "relative");
  const foto = buatElemen("img", "block w-full h-[190px] object-contain");
  foto.src = p.gambar;
  foto.alt = p.nama;
  wadahFoto.append(foto);
  if (p.badge !== "") {
    wadahFoto.append(buatElemen("span", "absolute top-2 left-2 bg-[#a6536a] text-white text-xs font-bold px-3 py-1 rounded-full shadow", p.badge));
  }

  const isi = buatElemen("div", "p-4");
  isi.append(buatElemen("p", "text-xs font-bold uppercase opacity-70 mb-1", p.kategori));
  isi.append(buatElemen("h3", "text-lg font-bold text-[#843f55] dark:text-pink-300 mb-2", p.nama));
  isi.append(buatElemen("p", "text-sm leading-normal min-h-[42px] mb-2", p.deskripsi));
  isi.append(buatElemen("p", "text-[19px] font-bold text-[#a6536a] dark:text-pink-300 mb-2", formatRupiah(p.harga)));
  if (p.stok === 0) {
    isi.append(buatElemen("p", "text-sm font-bold text-red-500 mb-2", "Stok habis"));
  }
  const tautan = buatElemen("a", "block text-center bg-[#a6536a] text-white px-5 py-3 rounded-lg hover:bg-[#843f55] transition", "Lihat Detail");
  tautan.href = "detail-produk.html?id=" + p.id;
  isi.append(tautan);

  kartu.append(wadahFoto, isi);
  return kartu;
}

// Mengganti isi wadah dengan kartu-kartu dari daftar
function renderProduk(wadah, daftar) {
  wadah.replaceChildren(...daftar.map(buatKartu));
}

// ==================== 3. SEARCH, FILTER, SORT ====================
function cariProduk(daftar, kataKunci) {
  const kata = kataKunci.trim().toLowerCase();
  return daftar.filter(function (p) {
    return (p.nama + " " + p.deskripsi).toLowerCase().includes(kata);
  });
}

function filterKategori(daftar, kategori) {
  if (kategori === "semua") {
    return daftar;
  }
  return daftar.filter(function (p) {
    return p.kategori === kategori;
  });
}

function urutkanHarga(daftar, urutan) {
  if (urutan === "termurah") {
    return [...daftar].sort(function (a, b) {
      return a.harga - b.harga;
    });
  }
  if (urutan === "termahal") {
    return [...daftar].sort(function (a, b) {
      return b.harga - a.harga;
    });
  }
  return daftar; // bawaan: urutan asli dari file JSON
}

// ==================== HALAMAN ====================
// Beranda: produk unggulan = produk yang punya badge
async function halamanBeranda() {
  const wadah = ambil("#produk-unggulan");
  try {
    await muatProduk();
    renderProduk(wadah, daftarProduk.filter(function (p) {
      return p.badge !== "";
    }));
  } catch (error) {
    wadah.textContent = PESAN_GALAT;
    console.warn("Beranda gagal memuat produk:", error.message);
  }
}

// Katalog: render otomatis + search + filter kategori + sort harga
async function halamanKatalog() {
  const wadah = ambil("#daftar-produk");
  const status = ambil("#status-muat");
  const inputCari = ambil("#cari");
  const pilihKategori = ambil("#filter-kategori");
  const pilihUrut = ambil("#urut-harga");
  const tombolReset = ambil("#reset-filter");
  const jumlahHasil = ambil("#jumlah-hasil");
  const pesanKosong = ambil("#pesan-kosong");

  try {
    await muatProduk();
  } catch (error) {
    status.textContent = PESAN_GALAT;
    jumlahHasil.textContent = "Data tidak tersedia";
    console.warn("Katalog gagal memuat produk:", error.message);
    return;
  }
  ubahTampil(status, false);

  // pilihan kategori diisi dari data (tanpa duplikat)
  const kategoriUnik = [...new Set(daftarProduk.map(function (p) {
    return p.kategori;
  }))];
  kategoriUnik.forEach(function (nama) {
    const opsi = buatElemen("option", "", nama);
    opsi.value = nama;
    pilihKategori.append(opsi);
  });

  // search, filter, dan sort dijalankan berurutan setiap kali salah satu kontrol berubah
  const tampilkanHasil = function () {
    const hasilCari = cariProduk(daftarProduk, inputCari.value);
    const hasilFilter = filterKategori(hasilCari, pilihKategori.value);
    const hasilAkhir = urutkanHarga(hasilFilter, pilihUrut.value);

    renderProduk(wadah, hasilAkhir);
    jumlahHasil.textContent = "Menampilkan " + hasilAkhir.length + " dari " + daftarProduk.length + " produk";
    ubahTampil(pesanKosong, hasilAkhir.length === 0);
    console.log("Hasil:", hasilAkhir.length, "produk | cari:", inputCari.value, "| kategori:", pilihKategori.value, "| urut:", pilihUrut.value);
  };

  inputCari.addEventListener("input", tampilkanHasil);
  pilihKategori.addEventListener("change", tampilkanHasil);
  pilihUrut.addEventListener("change", tampilkanHasil);
  tombolReset.addEventListener("click", function () {
    inputCari.value = "";
    pilihKategori.value = "semua";
    pilihUrut.value = "bawaan";
    tampilkanHasil();
  });

  tampilkanHasil();
}

// Detail produk: membaca ?id= dari alamat, kalau kosong tampilkan produk pertama
async function halamanDetail() {
  const namaProduk = ambil("#detail-nama");

  try {
    await muatProduk();
  } catch (error) {
    namaProduk.textContent = "Data produk gagal dimuat";
    ambil("#detail-singkat").textContent = PESAN_GALAT;
    ubahTampil(ambil("#tombol-pesan"), false);
    console.warn("Detail gagal memuat produk:", error.message);
    return;
  }

  const id = Number(new URLSearchParams(location.search).get("id") ?? 0);
  const p = daftarProduk.find(function (item) {
    return item.id === id;
  });

  if (p === undefined) {
    namaProduk.textContent = "Produk tidak ditemukan";
    ambil("#detail-singkat").textContent = "Silakan kembali ke Katalog untuk memilih produk.";
    ubahTampil(ambil("#tombol-pesan"), false);
    return;
  }

  document.title = p.nama + " | Zijah Sweet Treats";
  ambil("#crumb").textContent = p.nama;
  ambil("#detail-gambar").src = p.gambar;
  ambil("#detail-gambar").alt = p.nama;
  namaProduk.textContent = p.nama;
  ambil("#detail-singkat").textContent = p.deskripsi;
  ambil("#detail-harga").textContent = formatRupiah(p.harga);
  ambil("#detail-deskripsi").textContent = p.deskripsi + " Dibuat segar setiap hari dengan bahan pilihan.";

  const badge = ambil("#detail-badge");
  if (p.badge !== "") {
    badge.textContent = p.badge;
    ubahTampil(badge, true);
  }

  // data untuk modal konfirmasi pesanan
  ambil("#modal-pesan-nama").textContent = p.nama;
  ambil("#modal-pesan-harga").textContent = formatRupiah(p.harga);
  const pesanWA = encodeURIComponent("Halo Zijah Sweet Treats, saya ingin memesan " + p.nama);
  ambil("#lanjut-wa").href = "https://wa.me/" + NOMOR_WA + "?text=" + pesanWA;
}
