// main.js - JavaScript untuk semua halaman (publik dan admin)
// Minggu 9: kode yang berulang dirapikan jadi function reusable, lalu semua komponen
// (dark mode, menu mobile, accordion eksklusif, tab, modal) dipanggil dari satu tempat di bagian bawah file.
// Praktik yang dipakai: const sebagai default (let hanya kalau nilainya berubah), perbandingan pakai ===,
// hasil querySelector disimpan di variabel, pesan pakai textContent, tampilan diubah lewat classList,
// dan event.preventDefault() di listener submit.

const NOMOR_WA = "6289531594805";
const namaHalaman = location.pathname.split("/").pop();
console.log("main.js terhubung di halaman:", namaHalaman);

// ==================== FUNCTION BANTU (dipakai berulang) ====================

// Pengganti document.querySelector dan querySelectorAll yang lebih singkat
function ambil(selector, induk = document) {
  return induk.querySelector(selector);
}

function ambilSemua(selector, induk = document) {
  return induk.querySelectorAll(selector);
}

// Tampilkan atau sembunyikan elemen lewat classList.
// kelasDisplay (opsional) ikut dipasang/dicabut, misalnya "flex" untuk modal dan menu.
function ubahTampil(elemen, tampil, kelasDisplay) {
  elemen.classList.toggle("hidden", !tampil);
  if (kelasDisplay) {
    elemen.classList.toggle(kelasDisplay, tampil);
  }
}

// Menampilkan pesan sukses (hijau) atau error (merah)
function tampilkanPesan(elemen, teks, berhasil) {
  elemen.textContent = teks;
  elemen.classList.remove("hidden", "text-green-600", "text-red-500");
  elemen.classList.add(berhasil ? "text-green-600" : "text-red-500");
}

function bacaTema() {
  try {
    return localStorage.getItem("tema");
  } catch (error) {
    return null;
  }
}

function simpanTema(nilai) {
  try {
    localStorage.setItem("tema", nilai);
  } catch (error) {
    console.log("Tema tidak bisa disimpan:", error);
  }
}

// ==================== KOMPONEN REUSABLE ====================

// Modal: dipakai di admin/produk.html (modal Hapus) dan detail-produk.html (modal Pesan).
// Mengembalikan object berisi buka() dan tutup(), atau null kalau modalnya tidak ada di halaman ini.
function buatModal(idModal) {
  const modal = ambil("#" + idModal);
  if (modal === null) {
    return null;
  }

  const buka = function () {
    ubahTampil(modal, true, "flex");
  };
  const tutup = function () {
    ubahTampil(modal, false, "flex");
  };

  // tombol dengan atribut data-tutup-modal menutup modal
  ambilSemua("[data-tutup-modal]", modal).forEach(function (tombol) {
    tombol.addEventListener("click", tutup);
  });
  // klik area gelap di luar kotak menutup modal
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      tutup();
    }
  });
  // tombol Escape menutup modal
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      tutup();
    }
  });

  return { elemen: modal, buka: buka, tutup: tutup };
}

// Accordion eksklusif: dalam satu wadah (.accordion) hanya satu jawaban yang terbuka.
// Dipakai di tentang.html dan detail-produk.html.
function inisialisasiAccordion() {
  const semuaWadah = ambilSemua(".accordion");

  semuaWadah.forEach(function (wadah) {
    const semuaTombol = ambilSemua(".accordion-tombol", wadah);

    const aturItem = function (tombol, terbuka) {
      const isi = ambil("#" + tombol.getAttribute("aria-controls"));
      tombol.setAttribute("aria-expanded", String(terbuka));
      ambil(".accordion-ikon", tombol).textContent = terbuka ? "−" : "+";
      ubahTampil(isi, terbuka);
    };

    semuaTombol.forEach(function (tombol) {
      tombol.addEventListener("click", function () {
        const sedangTerbuka = tombol.getAttribute("aria-expanded") === "true";
        semuaTombol.forEach(function (lain) {
          aturItem(lain, false); // tutup semua dulu (eksklusif)
        });
        if (!sedangTerbuka) {
          aturItem(tombol, true);
        }
      });
    });
  });

  return semuaWadah.length > 0;
}

// Tab: dipakai di detail-produk.html (Deskripsi, Cara Pesan, Ulasan) dan admin/dashboard.html.
// Tombol memakai data-target berisi id panel yang akan ditampilkan.
const KELAS_TAB_AKTIF = ["border-[#a6536a]", "text-[#a6536a]", "dark:border-pink-300", "dark:text-pink-300"];

function inisialisasiTab() {
  const semuaWadah = ambilSemua(".tab-wadah");

  semuaWadah.forEach(function (wadah) {
    const semuaTombol = ambilSemua(".tab-tombol", wadah);
    const semuaPanel = ambilSemua(".tab-panel", wadah);

    const pilihTab = function (tombolDipilih) {
      semuaTombol.forEach(function (tombol) {
        const aktif = tombol === tombolDipilih;
        KELAS_TAB_AKTIF.forEach(function (kelas) {
          tombol.classList.toggle(kelas, aktif);
        });
        tombol.classList.toggle("border-transparent", !aktif);
        tombol.setAttribute("aria-selected", String(aktif));
      });
      semuaPanel.forEach(function (panel) {
        ubahTampil(panel, panel.id === tombolDipilih.dataset.target);
      });
    };

    semuaTombol.forEach(function (tombol) {
      tombol.addEventListener("click", function () {
        pilihTab(tombol);
      });
    });

    pilihTab(semuaTombol[0]); // tab pertama aktif saat halaman dibuka
  });

  return semuaWadah.length > 0;
}

// Menu mobile: tombol hamburger membuka dan menutup menu di layar kecil (semua halaman kecuali login).
function inisialisasiMenuMobile() {
  const tombolMenu = ambil("#tombol-menu");
  const menu = ambil("#menu-utama");
  if (tombolMenu === null || menu === null) {
    return false;
  }

  tombolMenu.addEventListener("click", function () {
    const akanDibuka = menu.classList.contains("hidden");
    ubahTampil(menu, akanDibuka, "flex");
    tombolMenu.setAttribute("aria-expanded", String(akanDibuka));
    tombolMenu.textContent = akanDibuka ? "✕ Tutup" : "☰ Menu";
  });

  return true;
}

// Dark mode: diingat lewat localStorage, tombolnya ada di semua halaman.
function inisialisasiDarkMode() {
  if (bacaTema() === "gelap") {
    document.documentElement.classList.add("dark");
  }

  const tombolGelap = ambil("#tombol-gelap");
  if (tombolGelap === null) {
    return false;
  }

  tombolGelap.addEventListener("click", function () {
    const gelapAktif = document.documentElement.classList.toggle("dark");
    simpanTema(gelapAktif ? "gelap" : "terang");
  });

  return true;
}

// ==================== KOMPONEN KHUSUS HALAMAN ====================

// Modal Pesan di detail-produk.html
function inisialisasiModalPesan() {
  const modal = buatModal("modal-pesan");
  const tombolPesan = ambil("#tombol-pesan");
  if (modal === null || tombolPesan === null) {
    return false;
  }

  tombolPesan.addEventListener("click", modal.buka);
  return true;
}

// Modal konfirmasi Hapus di admin/produk.html
function inisialisasiHapusProduk() {
  const modal = buatModal("modal-hapus");
  if (modal === null) {
    return false;
  }

  const namaDihapus = ambil("#nama-produk-hapus");
  const tombolYa = ambil("#konfirmasi-hapus");
  const pesanAdmin = ambil("#pesan-admin");
  let barisTerpilih = null; // satu-satunya let: nilainya berubah tiap tombol Hapus diklik

  const nomorUlang = function () {
    ambilSemua("tbody .kolom-no").forEach(function (sel, urutan) {
      sel.textContent = urutan + 1;
    });
  };

  ambilSemua(".btn-hapus").forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      barisTerpilih = tombol.closest("tr");
      namaDihapus.textContent = tombol.dataset.nama;
      console.log("Modal hapus dibuka untuk:", tombol.dataset.nama);
      modal.buka();
    });
  });

  tombolYa.addEventListener("click", function () {
    if (barisTerpilih === null) {
      return;
    }
    const nama = namaDihapus.textContent;
    barisTerpilih.remove();
    barisTerpilih = null;
    nomorUlang();
    tampilkanPesan(pesanAdmin, "Produk \"" + nama + "\" dihapus dari tampilan. (Contoh tampilan: data belum tersimpan permanen, jadi muncul lagi saat halaman dimuat ulang.)", true);
    console.log("Produk dihapus dari tampilan:", nama);
    modal.tutup();
  });

  return true;
}

// Validasi form produk (tambah-produk.html dan edit-produk.html)
function inisialisasiFormProduk() {
  const formProduk = ambil("#form-produk");
  if (formProduk === null) {
    return false;
  }
  const pesanForm = ambil("#pesan-form");

  formProduk.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = ambil("#nama").value.trim();
    const harga = Number(ambil("#harga").value.replace(/\./g, ""));
    const stokTeks = ambil("#stok").value.trim();

    if (nama === "") {
      tampilkanPesan(pesanForm, "Nama produk wajib diisi.", false);
      return;
    }
    if (Number.isNaN(harga) || harga <= 0) {
      tampilkanPesan(pesanForm, "Harga harus berupa angka lebih dari 0 (contoh: 25000).", false);
      return;
    }
    if (stokTeks === "" || Number(stokTeks) < 0) {
      tampilkanPesan(pesanForm, "Stok wajib diisi dan tidak boleh negatif.", false);
      return;
    }

    tampilkanPesan(pesanForm, "Produk \"" + nama + "\" siap disimpan. (Contoh tampilan: data belum tersimpan permanen sampai ada backend.)", true);
    console.log("Form produk valid:", nama, harga, stokTeks);
  });

  return true;
}

// Form kontak (kontak.html)
function inisialisasiFormKontak() {
  const formKontak = ambil("#form-kontak");
  if (formKontak === null) {
    return false;
  }

  const inputNama = ambil("#nama");
  const inputPesan = ambil("#pesan");
  const penghitung = ambil("#penghitung");
  const pesanKontak = ambil("#pesan-kontak");

  // ===== MINI CHALLENGE: penghitung karakter =====
  const batasKarakter = 200;
  const batasPeringatan = 180;

  inputPesan.addEventListener("input", function () {
    const jumlah = inputPesan.value.length;
    penghitung.textContent = jumlah + " / " + batasKarakter + " karakter";
    penghitung.classList.toggle("text-red-500", jumlah >= batasPeringatan);
    penghitung.classList.toggle("font-bold", jumlah >= batasPeringatan);
  });
  // ===== akhir mini challenge =====

  formKontak.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = inputNama.value.trim();
    const pesan = inputPesan.value.trim();

    if (nama === "" || pesan === "") {
      tampilkanPesan(pesanKontak, "Nama dan pesan wajib diisi dulu ya.", false);
      return;
    }

    const teks = "Halo Zijah Sweet Treats, saya " + nama + ". " + pesan;
    tampilkanPesan(pesanKontak, "Membuka WhatsApp...", true);
    window.open("https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank");
  });

  return true;
}

// ==================== JALANKAN SEMUA KOMPONEN ====================
// Tiap function mengembalikan true kalau komponennya ada di halaman ini.
const daftarKomponen = [
  ["dark-mode", inisialisasiDarkMode],
  ["menu-mobile", inisialisasiMenuMobile],
  ["accordion", inisialisasiAccordion],
  ["tab", inisialisasiTab],
  ["modal-pesan", inisialisasiModalPesan],
  ["modal-hapus", inisialisasiHapusProduk],
  ["form-produk", inisialisasiFormProduk],
  ["form-kontak", inisialisasiFormKontak]
];
const komponenAktif = daftarKomponen
  .filter(function (item) { return item[1](); })
  .map(function (item) { return item[0]; });
console.log("Komponen aktif:", komponenAktif.join(", "));
