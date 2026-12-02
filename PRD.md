# PRD: Website One Page Puma Tour Lampung

| Atribut | Detail |
|---|---|
| **Produk** | Landing page (beranda) biro perjalanan Puma Tour Lampung |
| **Versi** | 1.0 |
| **Tanggal** | 1 Desember 2026 |
| **Status** | Draf untuk ditinjau pemilik bisnis |
| **Teknologi** | HTML, CSS, JavaScript murni (tanpa backend) |

## 1. Ringkasan

Puma Tour Lampung membutuhkan satu halaman web yang memperkenalkan layanan perjalanan wisata Lampung serta destinasi domestik populer, menampilkan paket wisata dan sewa armada dengan harga jelas, serta mengarahkan calon pelanggan untuk bertanya atau memesan lewat WhatsApp. Halaman ini memakai identitas, konten, dan struktur data milik Puma Tour Lampung sendiri.

## 2. Latar belakang dan masalah

- Calon wisatawan sering ragu memesan trip pulau, tur darat Lampung, atau sewa bus/Hiace jika rincian harga, durasi, dan identitas penyelenggara tidak jelas.
- Sebagian besar komunikasi pemesanan perjalanan di Lampung dan Indonesia terjadi lewat WhatsApp, sehingga website harus memperpendek jalur menuju percakapan tersebut.
- Bisnis membutuhkan kehadiran online yang ringan, cepat dibuka dari jaringan seluler, dan mudah diperbarui tanpa tim teknis besar.

## 3. Tujuan dan ukuran keberhasilan

| Tujuan | Ukuran | Target awal |
|---|---|---|
| Mengubah pengunjung menjadi percakapan WhatsApp | Klik tombol WhatsApp per 100 sesi | >= 8 |
| Pengunjung menemukan paket yang relevan | Persentase sesi yang memakai filter atau pencarian | >= 30% |
| Halaman cepat | Largest Contentful Paint di jaringan 4G | <= 2,5 detik |
| Nyaman di HP | Skor Lighthouse Accessibility dan Best Practices | >= 90 |
| Mudah dikelola | Waktu menambah satu paket baru di `script.js` | <= 5 menit |

Target di atas adalah titik awal dan perlu disesuaikan setelah data trafik nyata terkumpul. Pengukuran klik membutuhkan alat analitik yang disetujui pemilik (lihat bagian Di luar cakupan).

## 4. Pengguna sasaran

| Persona | Kebutuhan | Cara memakai halaman |
|---|---|---|
| **Keluarga/individu** (25-50 tahun) merencanakan liburan ke Lampung atau luar kota | Harga jelas, rute terarah, titik jemput fleksibel (Bandara Radin Inten II, Stasiun Tanjung Karang, Pelabuhan Bakauheni) | Mencari paket, membandingkan durasi dan harga, bertanya via WhatsApp |
| **Pemesan tiket & travel** (travel antarjemput, bus, kapal penyeberangan, pesawat) | Cepat dan praktis tanpa buat akun | Mengisi form tiket lalu melanjutkan rincian ke WhatsApp |
| **Penanggung jawab rombongan/instansi** (gathering kantor, study tour, kunjungan kerja) | Penawaran khusus, bus pariwisata/Hiace bersih, koordinator lapangan | Membuka kategori Private & Corporate atau Transportasi, lalu meminta penawaran |

## 5. Cakupan

### Termasuk (versi 1.0)

Satu halaman dengan bagian berikut:

| # | Bagian | Kebutuhan |
|---|---|---|
| 1 | Navbar | Logo resmi `logo.png` + menu anchor (Beranda, Paket Wisata, Layanan, Tentang Kami, Kontak), hamburger berlabel "Menu" di HP, tombol Konsultasi Gratis |
| 2 | Hero slider | 3 slide dengan kontrol titik, tombol Jeda/Putar, dan dua tombol aksi |
| 3 | Statistik | Ringkasan angka operasional (ditandai `[DATA CONTOH]` selama draf sebelum diganti angka asli) |
| 4 | Pencarian | Tab Paket Wisata (wilayah, destinasi, durasi) dan tab Tiket & Travel (jenis layanan, asal, tujuan, tanggal) |
| 5 | Paket populer | Kartu paket, filter kategori, penghitung hasil, state kosong/memuat/galat |
| 6 | Layanan (`#layanan`) | Wisata Lampung, Nusantara Populer, Private & Corporate, Transportasi & Armada, serta pintasan Tiket & Travel |
| 7 | Tentang Kami (`#tentang-kami`) | Profil singkat Puma Tour Lampung dipadukan 6 komitmen keunggulan operasional |
| 8 | Galeri | Dokumentasi suasana destinasi dengan keterangan yang dapat diakses sentuh, hover, dan keyboard |
| 9 | Testimoni | Slider ulasan pelanggan (ditandai `[DATA CONTOH]` dan memakai inisial sampai ulasan berizin tersedia) |
| 10 | FAQ | Enam pertanyaan spesifik seputar titik jemput Lampung, cuaca laut, DP, dan rombongan |
| 11 | CTA | Ajakan konsultasi jadwal dan anggaran untuk rombongan/instansi |
| 12 | Footer | Metode pembayaran, navigasi aktif, kontak draf berlabel jelas, ringkasan ketentuan dalam dialog |
| 13 | Tombol WhatsApp | Mengambang di pojok kanan bawah pada semua ukuran layar |

### Di luar cakupan (versi 1.0)

- Halaman terpisah (daftar paket penuh, detail itinerary per halaman, cek pesanan, profil perusahaan terpisah).
- Pemesanan dan pembayaran online langsung di situs, akun pengguna, serta panel admin.
- Dukungan dua bahasa (ID/EN).
- Alat analitik dan pelacakan pihak ketiga sebelum ada persetujuan pemilik dan kebijakan privasi resmi.

## 6. Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F1 | Pengunjung dapat memfilter paket berdasarkan kategori lewat tombol chip. | Wajib |
| F2 | Pilihan destinasi pada form pencarian menyesuaikan wilayah/provinsi yang dipilih. | Wajib |
| F3 | Pencarian paket menerapkan wilayah, destinasi, dan durasi (1-2, 3-4, 5+ hari), lalu menggulir ke daftar paket. | Wajib |
| F4 | Jika tidak ada hasil, tampil state kosong berisi penyebab dan tombol minta paket khusus via WhatsApp serta tombol reset filter. | Wajib |
| F5 | Setiap kartu paket menampilkan nama, lokasi, durasi, harga "Mulai dari", satuan harga, dan tombol WhatsApp dengan pesan berisi nama paket. | Wajib |
| F6 | Form tiket membuka WhatsApp dengan pesan berisi jenis layanan, asal, tujuan, dan tanggal. Tanggal divalidasi tidak boleh lebih awal dari hari ini. | Wajib |
| F7 | Klik kartu kategori atau tautan footer kategori menerapkan filter kategori dan menggulir ke daftar paket. | Wajib |
| F8 | Hero slider berganti tiap 6 detik, berhenti saat kursor/fokus berada di atas hero atau saat tombol Jeda ditekan, dan bisa diganti manual. | Wajib |
| F9 | Slider testimoni dapat digeser dengan tombol panah, keyboard, dan swipe layar sentuh. | Wajib |
| F10 | Konten (paket, galeri, testimoni, FAQ) dapat diubah dengan mengedit data di `script.js` tanpa menyentuh HTML. | Wajib |
| F11 | Nomor WhatsApp dan nama brand diatur di satu tempat (`CONFIG`). | Wajib |
| F12 | Setiap kartu dapat memakai foto asli lewat field `img`, dengan gradasi dan ikon SVG relevan sebagai cadangan. | Disarankan |

## 7. Kebutuhan non-fungsional

- **Performa:** tanpa framework. Total JS dan CSS di bawah 60 KB tanpa kompresi. Skrip memakai `defer`. Foto asli (saat ditambahkan) dalam format WebP di bawah 150 KB per gambar dengan atribut dimensi `width` dan `height`.
- **Responsif:** nyaman dan bebas geser horizontal dari lebar 360px, tablet 768px, hingga layar desktop lebar. Target sentuh minimal 44x44 px.
- **Aksesibilitas:** mengikuti panduan WCAG 2.1 AA (kontras teks >= 4.5:1, navigasi keyboard penuh, fokus jelas, label ARIA, `prefers-reduced-motion`).
- **Kompatibilitas:** dua versi terbaru Chrome, Safari, Firefox, dan Edge.
- **Keamanan:** seluruh teks dari data disisipkan dengan escape HTML (`esc()`). Tidak ada data kartu atau data sensitif yang diproses di halaman.
- **SEO dasar:** `title`, `meta description`, `lang="id"`, satu `h1`, struktur landmark semantik, dan judul bagian berurutan.

## 8. Konten dan data yang harus disediakan pemilik sebelum rilis

Sebelum rilis publik, ganti seluruh penanda `[DATA CONTOH]` dengan data resmi milik Puma Tour Lampung:

1. Nama badan usaha resmi, logo (bila ada), dan nomor WhatsApp aktif.
2. Alamat kantor lengkap di Lampung, nomor telepon, dan email resmi.
3. Data legal yang sah (nama PT/CV, NIB, TDUP) beserta dokumennya. Jangan menampilkan klaim legalitas yang belum terbit.
4. Daftar paket resmi: nama paket, rute destinasi, durasi, harga terbaru, dan fasilitas yang termasuk.
5. Foto dokumentasi asli milik Puma Tour Lampung atau berlisensi resmi.
6. Testimoni asli dengan izin tertulis pelanggan serta angka statistik operasional nyata.
7. Dokumen penuh Syarat & Ketentuan (termasuk kebijakan DP, penjadwalan ulang karena cuaca laut, dan pembatalan) serta Kebijakan Privasi.

## 9. Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Data contoh ikut tayang tanpa diganti | Informasi harga dan kontak tidak sesuai operasional | Beri label `[DATA CONTOH]` pada draf dan wajibkan daftar cek rilis (bagian 11) |
| Cuaca penyeberangan pulau berubah mendadak | Jadwal snorkeling/pulau tertunda | Jelaskan prosedur penyesuaian cuaca secara jujur di FAQ dan ketentuan pemesanan |
| Foto tanpa izin | Sengketa hak cipta | Gunakan ilustrasi/gradasi bawaan sampai foto dokumentasi milik sendiri siap |
| Semua pemesanan masuk ke satu WhatsApp | Pesan menumpuk di akhir pekan atau musim liburan | Cantumkan jam operasional admin di bagian kontak dan siapkan pesan sambutan otomatis |
| Harga BBM atau tiket masuk kawasan wisata naik | Harga di kode tertinggal | Cantumkan label "Mulai dari" dan tinjau harga di `script.js` setiap bulan |

## 10. Rencana rilis

| Tahap | Isi |
|---|---|
| **v1.0** | Landing page satu halaman dengan data resmi Puma Tour Lampung di hosting statis (Cloudflare Pages, Netlify, atau cPanel) |
| **v1.1** | Foto dokumentasi lapangan penuh (WebP), dokumen hukum lengkap, dan analitik ramah privasi |
| **v2.0** | Halaman detail itinerary per paket dan unduh brosur PDF untuk penawaran instansi |
| **v3.0** | Cek ketersediaan jadwal armada dan pembayaran uang muka terintegrasi |

## 11. Daftar cek rilis

- [ ] Seluruh label `[DATA CONTOH]` pada `CONFIG`, statistik, testimoni, paket, dan footer sudah diganti data asli.
- [ ] Nomor WhatsApp diuji dari HP dan membuka format pesan yang benar.
- [ ] Ketentuan pemesanan, pembatalan, dan privasi sudah ditinjau pemilik bisnis.
- [ ] Semua foto asli memakai format WebP, berukuran < 150 KB, memiliki `alt` deskriptif, dan berizin jelas.
- [ ] Halaman diuji langsung di HP Android, iOS, tablet, dan desktop.
- [ ] Domain resmi, HTTPS, dan favicon terpasang.

## 12. Pertanyaan terbuka untuk pemilik bisnis

1. Apakah paket sewa bus pariwisata dihitung per hari dalam kota / luar kota, atau cukup menampilkan harga mulai dalam kota Bandar Lampung?
2. Apakah admin tiket/travel memakai nomor WhatsApp yang sama dengan admin paket wisata pulau & rombongan?
3. Titik penjemputan gratis mana saja yang berlaku untuk paket reguler (Bandara Radin Inten II, Stasiun Tanjung Karang, atau hotel pusat kota)?
