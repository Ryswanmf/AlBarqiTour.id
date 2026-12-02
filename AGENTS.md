# AGENTS.md: Panduan untuk AI Coding Agent

Proyek: **Puma Tour Lampung**, website one page (beranda saja) untuk biro perjalanan wisata dan transportasi di Lampung. Dibuat dengan HTML, CSS, dan JavaScript murni tanpa framework dan tanpa build step.

Baca terlebih dahulu: `PRD.md` (kebutuhan produk) dan `DESIGN.md` (sistem desain).

## Struktur proyek

```
pumatourlampung/
├── index.html    # struktur halaman semantik, bagian statis, kontainer konten dinamis, dialog ketentuan
├── style.css     # seluruh aturan gaya dan token desain di :root
├── script.js     # CONFIG, data (PACKAGES, GALLERY, TESTI, FAQ), dan logika interaktif halaman
├── logo.png      # logo resmi Puma Tour & Travel (transparan RGBA)
├── PRD.md
├── DESIGN.md
└── AGENTS.md
```

Folder gambar (`img/`) belum dibuat. Buat folder `img/` ketika foto dokumentasi asli milik Puma Tour Lampung ditambahkan.

## Cara menjalankan

Tidak perlu instalasi paket apa pun. Buka `index.html` langsung di browser, atau jalankan server statis lokal:

```bash
python -m http.server 8080   # lalu buka http://localhost:8080
```

Cek sintaks JavaScript sebelum selesai:

```bash
node --check script.js
```

## Aturan umum

- Tetap **tanpa framework, bundler, dan dependensi npm**. Satu-satunya sumber eksternal yang diizinkan adalah Google Fonts (`Bricolage Grotesque` dan `Plus Jakarta Sans`).
- Pertahankan tiga file kode terpisah (`index.html`, `style.css`, `script.js`). Jangan menyisipkan blok CSS atau JS inline besar ke dalam HTML, dan jangan mengubah file lewat skrip penambal eksternal.
- Semua teks antarmuka memakai **bahasa Indonesia** dengan gaya kalimat wajar (*sentence case*) dan **tanpa karakter em dash** (`—`). Nama variabel, fungsi, dan kelas CSS memakai bahasa Inggris.
- Kode memakai indentasi 2 spasi, tanda kutip ganda di JS, dan titik koma di akhir pernyataan.
- Tetap satu halaman. Navigasi memakai anchor yang benar-benar ada di halaman (`#beranda`, `#paket`, `#layanan`, `#tentang-kami`, `#kontak`, `#tiket`, `#faq`), bukan tautan mati.

## Di mana mengubah apa

| Tugas | Lokasi |
|---|---|
| Nomor WhatsApp, nama brand, status draf | Objek `CONFIG` di bagian atas `script.js` |
| Tambah/ubah paket wisata atau armada | Array `PACKAGES` di `script.js` |
| Kategori paket | Objek `CAT_META` dan properti `cat` pada masing-masing item `PACKAGES` |
| Galeri, testimoni, FAQ | Array `GALLERY`, `TESTI`, `FAQ` di `script.js` |
| Teks hero dan slide | Elemen `.slide` di `index.html` (gradasi diatur lewat properti `--a`, `--b`, `--c`) |
| Warna, font, radius | Variabel `:root` di `style.css` |
| Alamat, telepon, email, ketentuan footer | Bagian `<footer>` dan `<dialog>` di `index.html` |

Bentuk objek paket wajib dipertahankan:

```js
{id, name, country, dest, days, nights, cat, price, unit, emoji, g:["#warna1","#warna2"], img:""}
```

- `price` berupa angka bulat Rupiah tanpa pemisah titik.
- `unit` bernilai salah satu dari `"orang"`, `"paket"`, atau `"hari"`.
- `img` kosong berarti kartu merender gradasi `g` beserta ikon SVG kategori/destinasi yang relevan (`emoji` tetap disimpan sebagai metadata cadangan).
- `cat` harus cocok persis dengan salah satu kunci di `CAT_META`.

## Aturan CSS

- Gunakan variabel dari `:root`. Jangan menulis kode warna hex baru langsung di komponen kecuali untuk nilai gradasi data atau warna teks kontras di atas aksen yang sudah didefinisikan.
- Ikuti pola penamaan kelas BEM ringan: `.card`, `.card__body`, `.btn--navy`, `.btn--gold`.
- Desain responsif dengan dua media query ukuran layar: `900px` dan `560px`, dipadukan dengan unit cair (`clamp()`, `minmax()`, `auto-fill`) agar rapi di ponsel, tablet, maupun desktop tanpa geser horizontal.
- Semua elemen interaktif aktif wajib memiliki `cursor: pointer` di layer dasar dan ukuran target sentuh minimal 44x44 px.
- Jaga spesifisitas rendah. Hindari `!important` kecuali pada blok `@media (prefers-reduced-motion: reduce)`.
- Jangan menambah animasi berulang tanpa tujuan. Gerak otomatis hanya untuk hero slider (dengan tombol Jeda/Putar) dan penghitung angka satu kali.

## Aturan JavaScript

- Gunakan helper standar proyek: `$`, `$$`, `rupiah`, `waLink`, `esc`, `bg`.
- Semua teks dari data yang dimasukkan lewat `innerHTML` **wajib** dibungkus `esc()` untuk mencegah XSS.
- Semua tautan WhatsApp wajib dibuat lewat `waLink()`. Jangan menulis URL `https://wa.me/...` secara manual di banyak tempat.
- Elemen statis di HTML yang mengarah ke WhatsApp cukup diberi atribut `data-wa="pesan awal"`.
- Sediakan penanganan state kosong, memuat, dan galat pada tampilan daftar paket.
- Hormati `prefers-reduced-motion` pada slider, penghitung angka, dan pengguliran halaman.
- Jangan memakai `localStorage` untuk menyimpan data sensitif atau transaksi.

## Aksesibilitas dan kejujuran konten (wajib lolos)

- Semua gambar bermakna wajib punya `alt`, `width`, dan `height`. Ikon SVG dekoratif memakai `aria-hidden="true"`.
- Tombol ikon wajib punya `aria-label` berbahasa Indonesia yang jelas.
- Fokus keyboard (`:focus-visible`) wajib terlihat kontras di semua latar.
- Rasio kontras teks normal minimal 4.5:1 dan teks besar/komponen minimal 3:1.
- Selama data asli dari pemilik belum tersedia, statistik, testimoni, dan detail kontak draf wajib menampilkan label `[DATA CONTOH]` secara eksplisit, bukan disamarkan seolah data terverifikasi.

## Hal yang tidak boleh dilakukan

- Jangan menyalin teks hukum, logo, foto, atau klaim legalitas (PT, NIB, PSE, sertifikasi) dari situs lain atau mengarang nomor izin palsu.
- Jangan menambah skrip pelacak, iklan, atau pustaka eksternal selain Google Fonts tanpa izin pemilik.
- Jangan meminta atau memproses nomor kartu pembayaran di halaman ini.

## Daftar cek sebelum selesai

- [ ] `node --check script.js` lolos tanpa error.
- [ ] Halaman dibuka dan diuji tanpa error di console.
- [ ] Semua kontrol interaktif (menu mobile, slider + jeda, tab pencarian, filter wilayah/destinasi/durasi, validasi form tiket, chip kategori, kartu kategori, slider testimoni, FAQ, dialog ketentuan, tautan WhatsApp) berfungsi nyata.
- [ ] State kosong filter menampilkan pesan jelas beserta tombol reset dan pintasan WhatsApp.
- [ ] Tampilan rapi tanpa overflow horizontal pada lebar 360px, 768px, dan 1280px.
- [ ] Kontras warna, fokus keyboard, dan format harga sesuai `DESIGN.md`.

## Gaya pesan commit

Gunakan bahasa Indonesia dalam bentuk kalimat perintah singkat, misalnya: `Ubah identitas ke Puma Tour Lampung`, `Tambah paket Pulau Pahawang`, `Perbaiki validasi tanggal tiket`.
