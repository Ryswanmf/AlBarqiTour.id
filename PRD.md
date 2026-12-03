# PRD: Website One Page Watson Tour Lampung

| Atribut | Detail |
|---|---|
| **Produk** | Landing page (beranda) Watson Tour Lampung (Outbound Lampung & Travel Agency) |
| **Versi** | 1.1 |
| **Tanggal** | 3 Desember 2026 |
| **Status** | Draf siap tinjau pemilik bisnis |
| **Teknologi** | HTML, CSS, JavaScript murni (tanpa backend) |

## 1. Ringkasan

Watson Tour Lampung (`@watsontour`) membutuhkan satu halaman web yang memperkenalkan layanan Outbound Lampung, Event Organizer (`70++ conceptual & entertaining gathering`), pelopor event board games (`1st Board Games EO in Lampung`, termasuk Werewolf Game), serta paket wisata Pulau Pahawang dan Nusantara, lalu mengarahkan calon klien/peserta untuk berkonsultasi lewat WhatsApp. Halaman ini memakai identitas, logo, kontak, dan struktur data milik Watson Tour Lampung.

## 2. Latar belakang dan masalah

- Calon klien perusahaan, kampus, komunitas, dan wisatawan membutuhkan gambaran jelas tentang layanan outbound, konsep gathering, event board games, serta paket wisata Pulau Pahawang dalam satu halaman yang ringkas.
- Sebagian besar komunikasi pemesanan dan diskusi konsep acara di Lampung terjadi lewat WhatsApp dan Instagram, sehingga website harus memperpendek jalur menuju percakapan tersebut.
- Bisnis membutuhkan kehadiran online yang ringan, cepat dibuka dari jaringan seluler, dan mudah diperbarui langsung lewat `script.js`.

## 3. Tujuan dan ukuran keberhasilan

| Tujuan | Ukuran | Target awal |
|---|---|---|
| Mengubah pengunjung menjadi percakapan WhatsApp | Klik tombol WhatsApp per 100 sesi | >= 8 |
| Pengunjung menemukan paket/layanan yang relevan | Persentase sesi yang memakai filter atau pencarian | >= 30% |
| Halaman cepat | Largest Contentful Paint di jaringan 4G | <= 2,5 detik |
| Nyaman di HP | Skor Lighthouse Accessibility dan Best Practices | >= 90 |
| Mudah dikelola | Waktu menambah satu paket baru di `script.js` | <= 5 menit |

## 4. Pengguna sasaran

| Persona | Kebutuhan | Cara memakai halaman |
|---|---|---|
| **HRD / panitia acara kantor & kampus** | Konsep outbound, 70++ conceptual gathering, atau board games / Werewolf event yang seru dan terorganisir | Memilih kategori Outbound & Gathering / Board Games Event, lalu mengisi form konsultasi WhatsApp |
| **Wisatawan keluarga & grup kecil** | Paket Pulau Pahawang, Teluk Kiluan, atau tur Nusantara dengan estimasi biaya jelas | Mencari paket berdasarkan wilayah, destinasi, dan durasi, lalu menekan tombol Lihat Detail via WhatsApp |
| **Mitra B2B & komunitas** | Kolaborasi perjalanan atau event khusus | Mengakses informasi profil, dokumentasi kegiatan, Instagram `@watsontour`, TikTok `@watsontour08`, YouTube `@WATSONTOUR`, dan email `watsontour08@gmail.com` |

## 5. Cakupan

### Termasuk

Satu halaman dengan bagian berikut:

| # | Bagian | Kebutuhan |
|---|---|---|
| 1 | Navbar | Logo `logo-nav-footer.png` + favicon `logo-watson.png`, menu anchor (Beranda, Paket & Event, Layanan, Tentang Kami, Galeri, Kontak), hamburger di HP, tombol Konsultasi Acara |
| 2 | Hero slider | 3 slide (Outbound & Pahawang, 70++ Conceptual Gathering, 1st Board Games EO & Werewolf Game) dengan kartu sorotan kanan, kontrol titik, panah navigasi, dan indikator `1 / 3` |
| 3 | Pencarian | Filter Paket Wisata & Event (jenis layanan, destinasi/lokasi, durasi kegiatan `1 hari / sesi`, `2 hari`, `3-4 hari`, `5+ hari`), chip pintasan kategori, dan tombol reset filter |
| 4 | Marquee sorotan | Sorotan program & rekam jejak Watson Tour Lampung (`70++ Gathering`, `1st Board Games EO`, `Werewolf Game`, `Outbound`, `Pahawang`, `Polinela`, `Jakarta Travel Fair`) |
| 5 | Paket populer | Kartu paket, filter kategori, tombol Lihat Semua Paket, penghitung hasil, state kosong/memuat/galat |
| 6 | Layanan (`#layanan`) | 6 kartu seragam (`3×2` desktop, `2×3` HP): Wisata Pulau Pahawang & Lampung, Outbound & Team Building, 70++ Conceptual Gathering, Board Games & Werewolf Event, Tur Nusantara & B2B Travel, Custom Trip & Event Organizer |
| 7 | Tentang Kami (`#tentang-kami`) | Profil singkat Watson Tour Lampung dan 6 keunggulan utama |
| 8 | Signature Event (`#program-unggulan`) | Sorotan khusus Werewolf Game, Board Games & Outbound Alam Terbuka |
| 9 | Galeri (`#galeri`) | Tata letak split (judul di kiri, 6 foto dokumentasi dalam 2 kolom animasi vertikal ke atas & ke bawah di kanan) dengan dialog pratinjau |
| 10 | Official Jingle (`#jingle-watson`) | Video lokal `jigle.mp4` (`<video controls>`) 2 kolom di bawah galeri dengan latar motif batik `logo-watson.png`, disertai tautan tonton di YouTube & channel `@WATSONTOUR` |
| 11 | Kontak (`#kontak`) | Alamat Bandar Lampung, WhatsApp `+62 858-0991-0767`, email `watsontour08@gmail.com`, jam layanan `09.00-17.00 WIB`, Instagram `@watsontour`, TikTok `@watsontour08`, YouTube `@WATSONTOUR`, serta form kirim ke WhatsApp |
| 12 | CTA & Footer | Ajakan konsultasi konsep acara, navigasi kategori, Google Maps embed Bandar Lampung, dialog FAQ, Syarat & Ketentuan, Kebijakan Privasi |
| 13 | Tombol WhatsApp | Mengambang di pojok kanan bawah pada semua ukuran layar |

## 6. Catatan verifikasi data sebelum rilis publik

Data berikut bersumber dari `watson_tour_data.txt` dan perlu dicek kembali oleh pemilik bisnis sebelum rilis publik:

1. Verifikasi akhir alamat kantor (`Jl. Perintis Kemerdekaan No. 21, Tj. Gading, Kec. Kedamaian, Kota Bandar Lampung, Lampung 35228`), jam layanan (`Setiap hari, 09.00-17.00 WIB`), dan nomor WhatsApp (`+62 858-0991-0767`).
2. Penyesuaian daftar harga "Mulai dari" pada `PACKAGES` di `script.js` agar sesuai tarif terbaru masing-masing paket wisata, outbound, dan board games event.
3. Penggantian foto dokumentasi pada folder `img/` dengan foto asli kegiatan Watson Crew (outbound, gathering, Werewolf Game, Pahawang) dalam format WebP (< 150 KB).
4. Penambahan testimoni asli berizin ke array `TESTI` di `script.js` apabila bagian ulasan ingin ditampilkan.
