# Catatan Review dan Audit - Minggu 10

## Komponen per halaman (otomatis)

| Halaman | main.js | Dark mode | Menu mobile | Accordion | Tab | Modal |
|---|---|---|---|---|---|---|
| admin/dashboard.html | Ya | Ya | Ya | - | Ya | - |
| admin/edit-produk.html | Ya | Ya | Ya | - | - | - |
| admin/login.html | Ya | Ya | - | - | - | - |
| admin/produk.html | Ya | Ya | Ya | - | - | Ya |
| admin/tambah-produk.html | Ya | Ya | Ya | - | - | - |
| detail-produk.html | Ya | Ya | Ya | Ya | Ya | Ya |
| index.html | Ya | Ya | Ya | - | - | - |
| katalog.html | Ya | Ya | Ya | - | - | - |
| kontak.html | Ya | Ya | Ya | - | - | - |
| tentang.html | Ya | Ya | Ya | Ya | - | - |

## Link audit (otomatis)

| Berkas | Link / berkas yang dipanggil | Status |
|---|---|---|
| admin/dashboard.html | ../assets/css/style.css | OK |
| admin/dashboard.html | ../assets/js/main.js | OK |
| admin/dashboard.html | ../index.html | OK |
| admin/dashboard.html | dashboard.html | OK |
| admin/dashboard.html | login.html | OK |
| admin/dashboard.html | produk.html | OK |
| admin/dashboard.html | tambah-produk.html | OK |
| admin/edit-produk.html | ../assets/css/style.css | OK |
| admin/edit-produk.html | ../assets/js/main.js | OK |
| admin/edit-produk.html | ../index.html | OK |
| admin/edit-produk.html | dashboard.html | OK |
| admin/edit-produk.html | login.html | OK |
| admin/edit-produk.html | produk.html | OK |
| admin/edit-produk.html | tambah-produk.html | OK |
| admin/login.html | ../assets/css/style.css | OK |
| admin/login.html | ../assets/js/main.js | OK |
| admin/login.html | ../index.html | OK |
| admin/login.html | dashboard.html | OK |
| admin/produk.html | ../assets/css/style.css | OK |
| admin/produk.html | ../assets/js/main.js | OK |
| admin/produk.html | ../detail-produk.html?id=0 | OK |
| admin/produk.html | ../detail-produk.html?id=1 | OK |
| admin/produk.html | ../detail-produk.html?id=2 | OK |
| admin/produk.html | ../detail-produk.html?id=3 | OK |
| admin/produk.html | ../index.html | OK |
| admin/produk.html | dashboard.html | OK |
| admin/produk.html | edit-produk.html | OK |
| admin/produk.html | login.html | OK |
| admin/produk.html | produk.html | OK |
| admin/produk.html | tambah-produk.html | OK |
| admin/tambah-produk.html | ../assets/css/style.css | OK |
| admin/tambah-produk.html | ../assets/js/main.js | OK |
| admin/tambah-produk.html | ../index.html | OK |
| admin/tambah-produk.html | dashboard.html | OK |
| admin/tambah-produk.html | login.html | OK |
| admin/tambah-produk.html | produk.html | OK |
| admin/tambah-produk.html | tambah-produk.html | OK |
| detail-produk.html | admin/login.html | OK |
| detail-produk.html | assets/css/style.css | OK |
| detail-produk.html | assets/js/main.js | OK |
| detail-produk.html | assets/js/produk.js | OK |
| detail-produk.html | index.html | OK |
| detail-produk.html | katalog.html | OK |
| detail-produk.html | kontak.html | OK |
| detail-produk.html | tentang.html | OK |
| index.html | admin/login.html | OK |
| index.html | assets/css/style.css | OK |
| index.html | assets/js/main.js | OK |
| index.html | assets/js/produk.js | OK |
| index.html | index.html | OK |
| index.html | katalog.html | OK |
| index.html | kontak.html | OK |
| index.html | tentang.html | OK |
| katalog.html | admin/login.html | OK |
| katalog.html | assets/css/style.css | OK |
| katalog.html | assets/js/main.js | OK |
| katalog.html | assets/js/produk.js | OK |
| katalog.html | index.html | OK |
| katalog.html | katalog.html | OK |
| katalog.html | kontak.html | OK |
| katalog.html | tentang.html | OK |
| kontak.html | admin/login.html | OK |
| kontak.html | assets/css/style.css | OK |
| kontak.html | assets/js/main.js | OK |
| kontak.html | assets/js/produk.js | OK |
| kontak.html | index.html | OK |
| kontak.html | katalog.html | OK |
| kontak.html | kontak.html | OK |
| kontak.html | tentang.html | OK |
| tentang.html | admin/login.html | OK |
| tentang.html | assets/css/style.css | OK |
| tentang.html | assets/js/main.js | OK |
| tentang.html | assets/js/produk.js | OK |
| tentang.html | index.html | OK |
| tentang.html | katalog.html | OK |
| tentang.html | kontak.html | OK |
| tentang.html | tentang.html | OK |

## Audit Console (manual, 10 halaman)

Buka tiap halaman di Chrome, tekan F12, pilih tab Console. Yang harus terlihat: tulisan main.js terhubung di halaman: NAMA-HALAMAN dan Komponen aktif: ... Tidak boleh ada tulisan merah (error). Peringatan kuning soal Tailwind CDN boleh diabaikan.

## Cek komponen (manual)

1. Dark mode: klik Mode Gelap di semua halaman, refresh (harus tetap gelap).
2. Menu mobile: kecilkan ke 375px (F12, Ctrl+Shift+M), klik tombol Menu di halaman publik dan admin.
3. Accordion: tentang.html dan detail-produk.html (hanya satu jawaban terbuka).
4. Tab: detail-produk.html (Deskripsi, Cara Pesan, Ulasan) dan admin/dashboard.html (Pesanan Terbaru, Stok Produk).
5. Modal: admin/produk.html (Hapus) dan detail-produk.html (Pesan Sekarang).
6. Katalog (buka lewat localhost, bukan klik dua kali): produk tampil otomatis, coba cari, filter kategori, dan sort harga, lalu gabungkan ketiganya.
7. Beranda dan Detail Produk juga memuat data dari assets/data/produk.json.