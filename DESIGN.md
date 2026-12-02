# DESIGN.md: Sistem Desain Puma Tour Lampung

Dokumen sistem desain untuk website one page **Puma Tour Lampung** (HTML + CSS + JS murni). Sumber kebenaran token gaya berada di `style.css` pada blok `:root`.

Dial desain: `Dial: ENERGY 2 / RHYTHM 3 / MOTION 2`

## 1. Prinsip desain

1. **Tegas, resmi, dan terpercaya.** Wisatawan dan panitia rombongan membayar uang muka sebelum keberangkatan, sehingga tampilan mengusung karakter **Navy, Gold, dan Putih** yang bersih, berwibawa, dan jelas soal harga.
2. **Harga dan aksi langsung terlihat.** Setiap kartu paket menampilkan harga "Mulai dari", satuan yang jelas, serta satu tombol aksi ke WhatsApp.
3. **Satu pembuka kuat, ritme bagian bervariasi.** Hero slider memberi kesan pertama yang hidup, sementara bagian berikutnya berganti komposisi (panel pencarian mengambang, grid paket, kartu lanskap kategori, tata letak asimetris keunggulan, galeri gelap, slider ulasan, dan FAQ dua kolom) agar halaman tidak terasa monoton.
4. **Dirancang dari layar HP ke atas.** Mayoritas pencari paket wisata Lampung dan travel membuka situs dari ponsel.

## 2. Warna (Tema Navy, Gold, dan Putih)

| Token | Hex | Pemakaian & catatan kontras |
|---|---|---|
| `--navy-900` | `#0a1d37` | Hero dasar, pita statistik, galeri, CTA kontras, footer, serta teks brand di navbar putih (rasio 16.88:1) |
| `--navy-700` | `#123562` | Tombol utama di latar putih (`.btn--navy`), eyebrow di latar terang (rasio >= 11.00:1), harga, tab & chip aktif |
| `--navy-500` | `#24548f` | Cincin fokus input, ikon tanda tambah FAQ, border hover kartu (rasio 7.66:1 terhadap putih) |
| `--navy-100` | `#eef3f9` | Latar bagian selang-seling (Kategori & FAQ) agar kartu putih tetap terpisah tegas |
| `--gold` | `#e8b239` | Aksen utama: tombol CTA di latar navy (`.btn--gold`), mahkota Siger, titik slider aktif, fokus keyboard (rasio 8.73:1 di atas `--navy-900`) |
| `--gold-ink` | `#0a1d37` | Teks navy gelap di atas tombol `--gold` (rasio kontras 8.73:1) |
| `--ink` | `#0c1b30` | Teks utama di atas latar putih (rasio 17.28:1) dan ikon di atas tombol hijau WhatsApp (rasio 8.71:1) |
| `--muted` | `#4a5b73` | Teks sekunder (rasio 6.92:1 di atas putih, 6.20:1 di atas `--navy-100`) |
| `--bg` | `#ffffff` | Latar dasar halaman (putih bersih) |
| `--surface` | `#ffffff` | Permukaan kartu, kotak pencarian, input, dan dialog |
| `--line` | `#d4deec` | Garis pemisah kartu dan border kontainer di atas latar putih |

Aturan:
- Aksen emas `--gold` dipakai terukur pada aksi utama, penanda aktif, mahkota Siger, dan aksen tipografi di atas permukaan `--navy-900` agar tetap elegan dan tidak berlebihan.
- Jangan menaruh teks berwarna `--gold` langsung di atas latar putih `#ffffff`; gunakan `--navy-700` atau `--navy-900` untuk teks pada latar terang.
- Jangan menaruh teks/ikon putih di atas hijau WhatsApp `#25d366` (rasio hanya 1.98:1); gunakan `--ink` `#0c1b30` (rasio 8.71:1).

## 3. Tipografi

| Peran | Font | Bobot | Alasan pemilihan |
|---|---|---|---|
| Judul (`h1`-`h4`), harga, wordmark brand | Bricolage Grotesque | 600-800 | Karakter lengkung humanis yang hangat untuk pariwisata lokal, namun tetap tegas saat menampilkan angka harga |
| Isi, label form, tombol, keterangan | Plus Jakarta Sans | 400-600 | Keterbacaan tinggi pada ukuran kecil di layar ponsel untuk membaca rute, durasi, dan ketentuan |

Skala responsif memakai `clamp()`:

| Elemen | Ukuran |
|---|---|
| Judul hero (`h1` / judul slide) | `clamp(2.15rem, 5.4vw, 4.2rem)` |
| Judul bagian (`h2`) | `clamp(1.65rem, 3.6vw, 2.6rem)` |
| Judul kartu (`h3`) | `1.18rem` |
| Teks isi | `1rem`, `line-height: 1.6` |
| Keterangan kecil & meta | `0.85rem - 0.92rem` |

Aturan teks:
- Gunakan huruf kalimat biasa (*sentence case*), bukan huruf besar di setiap awal kata pada daftar atau kalimat isi.
- Teks eyebrow di atas judul ditulis sebagai baris teks polos berjarak huruf wajar, tanpa kapsul/pil atau titik dekoratif.
- Dilarang memakai tanda pisah panjang (*em dash* / *en dash*) sebagai penyambung kalimat; gunakan koma, titik, titik dua, atau tanda kurung.

## 4. Layout, ritme, dan spacing

- Lebar kontainer utama (`.wrap`): `min(1160px, 92%)`, rata tengah.
- Padding vertikal bagian: `clamp(56px, 8vw, 104px)` pada desktop, merapat proporsional di layar sempit.
- Variasi radius untuk membedakan fungsi elemen: `24px` kotak pencarian utama, `18px` kartu konten, `10px` input/select form, `8px` label status data contoh, dan `999px` khusus tombol aksi serta chip filter.
- Dua titik pindah layout eksplisit sesuai arsitektur proyek: **900px** (navigasi beralih ke tombol Menu mobile, tata letak dua kolom menyatu/menyesuaikan, galeri & footer menjadi 2 kolom) dan **560px** (form & footer menjadi 1 kolom penuh, kontrol panah samping testimoni menyesuaikan ruang layar), dipadukan dengan grid cair `auto-fill`/`minmax` agar rentang tablet tetap proporsional.
- Kotak pencarian terangkat dengan `margin-top: -52px` di bawah pita statistik sebagai satu-satunya kartu berelevasi bayangan penuh.

Urutan bagian (satu halaman, navigasi anchor):

```
Navbar (fixed)     Beranda, Paket Wisata, Layanan, Tentang Kami, Kontak
Hero slider        #beranda
Statistik          (dengan penanda draf jujur)
Kotak pencarian    #tiket
Paket populer      #paket
Layanan            #layanan
Tentang Kami       #tentang-kami
Galeri
Testimoni          (dengan penanda draf jujur)
FAQ                #faq
CTA rombongan
Footer             #kontak
Dialog ketentuan   (modal HTML <dialog> yang dapat ditutup dengan Escape)
Tombol WhatsApp    (fixed)
```

## 5. Komponen utama

| Komponen | Spesifikasi |
|---|---|
| **Tombol** | `.btn--gold` (aksi utama di atas latar navy), `.btn--navy` (aksi utama di atas latar putih/terang), `.btn--ghost` (aksi sekunder di atas latar navy). Tinggi sentuh minimal 44px. |
| **Navbar** | Berlatar putih bersih (`--surface` `#ffffff`) dengan teks `--ink` / `--navy-900`, tombol aksi `.btn--navy`, dan bayangan tipis saat halaman digulir. Di layar <= 900px menampilkan tombol berlabel "Menu" dengan `aria-expanded` dan panel menu putih. |
| **Hero slider** | 3 slide bertema Lampung (Pulau Pahawang & Teluk Lampung, Taman Nasional Way Kambas & Krui, Sewa Armada & Rombongan), ganti tiap 6 detik, dilengkapi titik `role="tab"` dan tombol **Jeda / Putar** untuk kendali pengguna. |
| **Tab pencarian** | Pil berlatar `--navy-100`, tab aktif `--navy-700`, perpindahan dapat dioperasikan dengan klik maupun tombol panah keyboard. |
| **Form** | Setiap input dan select wajib punya `<label for>` terlihat di atasnya, pesan validasi tertulis jelas (bukan warna saja). |
| **Chip filter** | Memakai `<button type="button">` dengan `aria-pressed` untuk menandai kategori aktif. |
| **Kartu paket** | Thumbnail rasio 16:10 (memakai `<img>` berdimensi bila `img` terisi, atau gradasi navy + ikon garis SVG berwarna gold bila `img` kosong), label kategori dan durasi, nama paket, destinasi, harga "Mulai dari", dan tombol "Tanya Paket Ini". |
| **State daftar paket** | Menyediakan state memuat, state kosong (dengan alasan filter + tombol reset & minta rute khusus via WhatsApp), serta state galat bila data gagal diproses. |
| **Keunggulan** | Komposisi dua kolom asimetris: satu kartu sorotan utama berlatar `--navy-900` di sisi kiri dan daftar terstruktur 6 keunggulan operasional di sisi kanan. |
| **Galeri** | Grid 4 kolom di desktop, 2 kolom di <= 900px, 1 kolom di <= 560px; keterangan terbaca jelas di bawah/overlay dengan gradasi kontras aman tanpa bergantung pada hover saja. |
| **Testimoni** | Slider horizontal `scroll-snap`, inisial nama sebagai placeholder avatar jujur, tombol geser kiri/kanan, dan dukungan geser sentuh. |
| **FAQ** | Tata letak pengantar di kiri dan daftar `<details>` di kanan; ikon tambah berputar halus saat dibuka. |
| **Dialog ketentuan** | Elemen `<dialog>` asli untuk menampilkan ringkasan Syarat & Ketentuan serta Kebijakan Privasi sementara agar tautan footer berfungsi nyata dan dapat ditutup dengan `Escape`. |
| **Tombol WhatsApp** | Lingkaran/pil hijau `#25d366` dengan ikon `--ink` kontras tinggi di pojok kanan bawah, memberi ruang aman agar tidak menutupi konten footer paling bawah. |

## 6. Gerak

- Gerak otomatis dibatasi pada pergantian slide hero (fade 0.9 detik, dilengkapi tombol Jeda/Putar dan berhenti otomatis saat kursor atau fokus keyboard berada di dalam hero) serta hitung naik angka statistik satu kali saat masuk layar.
- Transisi lain hanya merespons interaksi pengguna: hover/tekan tombol dan kartu, buka menu mobile, serta buka akordeon FAQ.
- `@media (prefers-reduced-motion: reduce)` menghentikan seluruh animasi otomatis, transisi, dan smooth scroll.

## 7. Aset gambar

| Aset | Rasio / ukuran | Format |
|---|---|---|
| Foto paket | 16:10 (`width="800" height="500"`) | WebP |
| Foto galeri | 4:3 (`width="800" height="600"`) | WebP |
| Foto kategori | 4:3 (`width="800" height="600"`) | WebP |
| **Wordmark / Logo** | File resmi `logo.png` (`width="44" height="44"` di navbar, `48x48` di footer) berdampingan dengan teks utama `Puma Tour Lampung` (`Bricolage Grotesque`) dan subjudul `Biro Perjalanan Wisata` (`Plus Jakarta Sans`) | PNG transparan |

Setiap gambar asli di bawah lipatan layar wajib menyertakan `loading="lazy"`, dimensi eksplisit, dan atribut `alt` yang menjelaskan objek foto.

## 8. Gaya tulisan

- Bahasa Indonesia yang lugas, ramah, dan spesifik menyebut konteks perjalanan Lampung tanpa klaim berlebihan.
- Tombol menyebut tindakan nyata: "Tanya Paket Ini", "Cari Paket", "Pesan via WhatsApp", "Minta Penawaran Rombongan".
- Setiap data contoh yang belum diganti pemilik wajib memuat label `[DATA CONTOH]` yang jujur dan mudah dikenali.
- Format harga konsisten: `Rp 450.000` diikuti satuan (`/ orang`, `/ paket`, `/ hari`).
