const CONFIG = {
  brand: "BarqiTour.id (Al Barqi Tour and Travel)",
  waNumber: "6285269374291"
};

const CAT_META = {
  edutrip: {
    label: "Educational Trip (Edutrip)",
    labelEn: "Educational Trip (Edutrip)",
    desc: "Perjalanan edukasi untuk sekolah, mahasiswa, kampus, dan instansi",
    icon: "landmark",
    g: ["#161412", "#452719"],
    img: ""
  },
  internasional: {
    label: "International Tour",
    labelEn: "International Tour",
    desc: "Wisata luar negeri: Thailand, Malaysia, Singapura, Jepang, dan Turki",
    icon: "plane",
    g: ["#1c1917", "#572315"],
    img: ""
  },
  grouptrip: {
    label: "Group & Private Trip",
    labelEn: "Group & Private Trip",
    desc: "Perjalanan rombongan instansi, komunitas, maupun keluarga privat",
    icon: "group",
    g: ["#161412", "#44403c"],
    img: ""
  },
  tiket: {
    label: "Ticketing, Hotel & Dokumen",
    labelEn: "Ticketing, Hotel & Documents",
    desc: "Tiket promo, pemesanan hotel, paspor kolektif, dan pengurusan visa",
    icon: "briefcase",
    g: ["#1c1917", "#44403c"],
    img: ""
  }
};

const DEST_EN = {
  "Bangkok, Thailand": "Bangkok, Thailand",
  "Bangkok / Custom": "Bangkok / Custom",
  "Jakarta / Luar Negeri": "Jakarta / International",
  "Malaysia - Singapura": "Malaysia - Singapore",
  "Turki": "Turkey",
  "Jepang": "Japan",
  "Custom Destinasi": "Custom Destination",
  "Bandar Lampung / Global": "Bandar Lampung / Global",
  "Bandar Lampung": "Bandar Lampung"
};

const PACKAGES = [
  { id: "bangkok-5d", name: "5D Bangkok City & Institutional Tour (B. Lampung – JKT – BKK)", nameEn: "5D Bangkok City & Institutional Tour (B. Lampung – JKT – BKK)", country: "Thailand", countryEn: "Thailand", dest: "Bangkok, Thailand", days: 5, nights: 4, cat: "internasional", priceLabel: "Jadwal & Tarif", priceLabelEn: "Schedule & Rate", priceText: "Tanya Admin", priceTextEn: "Ask Admin", icon: "plane", g: ["#161412", "#572315"], img: "img/srv-pesawat.webp" },
  { id: "edutrip-kampus", name: "Educational Trip (Edutrip) Sekolah, Kampus & Pascasarjana", nameEn: "Educational Trip (Edutrip) for Schools, Universities & Postgraduates", country: "Domestik & Luar Negeri", countryEn: "Domestic & International", dest: "Bangkok / Custom", days: 5, nights: 4, cat: "edutrip", priceLabel: "Penawaran Grup", priceLabelEn: "Group Quote", priceText: "Sesuai Peserta", priceTextEn: "Based on Pax", icon: "landmark", g: ["#1c1917", "#452719"], img: "img/srv-kkl.webp" },
  { id: "edutrip-instansi", name: "Kunjungan Instansi & Studi Banding Terkoordinasi", nameEn: "Coordinated Institutional Visit & Comparative Study", country: "Domestik & Luar Negeri", countryEn: "Domestic & International", dest: "Jakarta / Luar Negeri", days: 3, nights: 2, cat: "edutrip", priceLabel: "Penawaran Grup", priceLabelEn: "Group Quote", priceText: "Sesuai Peserta", priceTextEn: "Based on Pax", icon: "briefcase", g: ["#161412", "#44403c"], img: "img/srv-industri.webp" },
  { id: "malaysia-singapura", name: "International Tour Malaysia & Singapura", nameEn: "International Tour Malaysia & Singapore", country: "Asia Tenggara", countryEn: "Southeast Asia", dest: "Malaysia - Singapura", days: 4, nights: 3, cat: "internasional", priceLabel: "Jadwal & Tarif", priceLabelEn: "Schedule & Rate", priceText: "Tanya Admin", priceTextEn: "Ask Admin", icon: "plane", g: ["#1c1917", "#572315"], img: "img/srv-voucher.png" },
  { id: "turki-tour", name: "International Tour Turki (Budaya, Sejarah & City Tour)", nameEn: "International Tour Turkey (Culture, History & City Tour)", country: "Eurasia", countryEn: "Eurasia", dest: "Turki", days: 7, nights: 6, cat: "internasional", priceLabel: "Jadwal & Tarif", priceLabelEn: "Schedule & Rate", priceText: "Tanya Admin", priceTextEn: "Ask Admin", icon: "landmark", g: ["#161412", "#572315"], img: "img/srv-ziarah.webp" },
  { id: "jepang-tour", name: "International Tour Jepang (City Tour & Destinasi Populer)", nameEn: "International Tour Japan (City Tour & Popular Destinations)", country: "Asia Timur", countryEn: "East Asia", dest: "Jepang", days: 6, nights: 5, cat: "internasional", priceLabel: "Jadwal & Tarif", priceLabelEn: "Schedule & Rate", priceText: "Tanya Admin", priceTextEn: "Ask Admin", icon: "plane", g: ["#161412", "#7c2d12"] },
  { id: "group-trip", name: "Group Trip Rombongan Instansi, Komunitas & Keluarga", nameEn: "Group Trip for Institutions, Communities & Families", country: "Domestik & Internasional", countryEn: "Domestic & International", dest: "Custom Destinasi", days: 3, nights: 2, cat: "grouptrip", priceLabel: "Penawaran Grup", priceLabelEn: "Group Quote", priceText: "Sesuai Rombongan", priceTextEn: "Based on Group", icon: "group", g: ["#1c1917", "#44403c"], img: "img/gal-gathering.webp" },
  { id: "private-trip", name: "Private Trip Fleksibel Keluarga & Rekan Kerja", nameEn: "Flexible Private Trip for Families & Colleagues", country: "Domestik & Internasional", countryEn: "Domestic & International", dest: "Custom Destinasi", days: 2, nights: 1, cat: "grouptrip", priceLabel: "Penawaran Privat", priceLabelEn: "Private Quote", priceText: "Tanya Admin", priceTextEn: "Ask Admin", icon: "island", g: ["#161412", "#452719"], img: "img/pkg-pahawang.webp" },
  { id: "ticketing-hotel", name: "Ticketing, Tiket Promo & Pemesanan Hotel", nameEn: "Ticketing, Promo Fares & Hotel Reservations", country: "Domestik & Internasional", countryEn: "Domestic & International", dest: "Bandar Lampung / Global", days: 1, nights: 0, durLabel: "Fleksibel", durLabelEn: "Flexible", cat: "tiket", priceLabel: "Info Tarif", priceLabelEn: "Rate Info", priceText: "Cek Promo WA", priceTextEn: "Check WA Promo", icon: "bed", g: ["#1c1917", "#44403c"], img: "img/srv-voucher.png" },
  { id: "paspor-visa", name: "Fasilitasi Paspor Kolektif & Pengurusan Visa", nameEn: "Collective Passport & Visa Assistance", country: "Dokumen Perjalanan", countryEn: "Travel Documents", dest: "Bandar Lampung", days: 1, nights: 0, durLabel: "Fleksibel", durLabelEn: "Flexible", cat: "tiket", priceLabel: "Mekanisme", priceLabelEn: "Process", priceText: "Konfirmasi Admin", priceTextEn: "Ask Admin", icon: "briefcase", g: ["#1c1917", "#7c2d12"] }
];

const PARTNERS = [
  { name: "SD Islam Az Zahra", role: "Mitra Edutrip Sekolah", roleEn: "School Edutrip Partner", img: "img/partner/SD Islam Az Zahra.png" },
  { name: "SDIT Fitrah Insani", role: "Langkapura, Bandar Lampung", roleEn: "Langkapura, Bandar Lampung", img: "img/partner/SDIT Fitrah Insani Langkapura.png" },
  { name: "Sekolah Darma Bangsa", role: "Mitra Edutrip Bandar Lampung", roleEn: "Bandar Lampung Edutrip Partner", img: "img/partner/Sekolah Darma Bangsa.png" },
  { name: "SMAIT Permata Bunda", role: "Mitra Edutrip Sekolah", roleEn: "School Edutrip Partner", img: "img/partner/SMAIT Permata Bunda.png" },
  { name: "ASITA", role: "Asosiasi Travel Agen Indonesia", roleEn: "Association of Indonesian Tour & Travel Agencies", img: "img/partner/asita.png" },
  { name: "Lampung", role: "The Treasure of Sumatra", roleEn: "The Treasure of Sumatra", img: "img/partner/lampung.png" },
  { name: "Wonderful Indonesia", role: "Pesona Pariwisata Indonesia", roleEn: "Official Indonesian Tourism Brand", img: "img/partner/wonderful.png" }
];

const GALLERY = [
  {
    tag: "Instansi & Sosialisasi",
    tagEn: "Institution & Briefing",
    title: "Dokumentasi Kegiatan Instansi & Sosialisasi",
    titleEn: "Institutional Briefing & Program Documentation",
    loc: "Bandar Lampung & Sekitar",
    locEn: "Bandar Lampung & Surroundings",
    desc: "Cuplikan pendampingan agenda instansi dan sosialisasi program perjalanan bersama BarqiTour.id.",
    descEn: "Highlights of institutional program briefings and travel coordination with BarqiTour.id.",
    dur: "0:26",
    video: "video/1.mp4",
    poster: "img/vid-poster-1.jpg",
    g: ["#161412", "#452719"]
  },
  {
    tag: "Edutrip Sekolah",
    tagEn: "School Edutrip",
    title: "Educational Trip Perpustakaan Nasional RI",
    titleEn: "Educational Trip to the National Library of Indonesia",
    loc: "Jakarta · Program Edutrip",
    locEn: "Jakarta · Edutrip Program",
    desc: "Keseruan siswa-siswi dalam program wisata edukasi dan kunjungan Perpustakaan Nasional RI.",
    descEn: "Students enjoying an educational visit and learning experience at the National Library of Indonesia.",
    dur: "0:43",
    video: "video/2.mp4",
    poster: "img/vid-poster-2.jpg",
    g: ["#1c1917", "#572315"]
  },
  {
    tag: "International Tour",
    tagEn: "International Tour",
    title: "Visiting & International Colloquium",
    titleEn: "Visiting & International Colloquium",
    loc: "Singapura · Agenda Akademik",
    locEn: "Singapore · Academic Agenda",
    desc: "Dokumentasi perjalanan internasional dan kolokium luar negeri dengan koordinasi Barqi Travel.",
    descEn: "Highlights of an overseas academic colloquium and international tour coordinated by Barqi Travel.",
    dur: "1:08",
    video: "video/3.mp4",
    poster: "img/vid-poster-3.jpg",
    g: ["#161412", "#44403c"]
  },
  {
    tag: "Tur Mancanegara",
    tagEn: "Overseas Tour",
    title: "Hallo Japan! Eksplorasi Wisata Jepang",
    titleEn: "Hello Japan! Exploring Popular Destinations in Japan",
    loc: "Jepang · International Tour",
    locEn: "Japan · International Tour",
    desc: "Sorotan perjalanan wisata ke Jepang menggunakan transportasi kereta perkotaan bersama rombongan.",
    descEn: "Highlights of traveling across Japan by urban rail with our tour group.",
    dur: "0:28",
    video: "video/4.mp4",
    poster: "img/vid-poster-4.jpg",
    g: ["#1c1917", "#7c2d12"]
  }
];

const PHOTO_GALLERY = [
  { tag: "Edutrip Sekolah", tagEn: "School Edutrip", title: "Kunjungan Edukasi & Candi Prambanan", titleEn: "Educational Visit & Prambanan Temple", loc: "Yogyakarta", locEn: "Yogyakarta", desc: "Kegiatan wisata edukasi pelajar mengunjungi situs sejarah dan budaya di Yogyakarta.", descEn: "Students visiting historical and cultural heritage sites in Yogyakarta.", img: "img/gal-yogya.webp", g: ["#1c1917", "#452719"] },
  { tag: "Edutrip Kampus", tagEn: "Campus Edutrip", title: "Kunjungan Kampus & Pascasarjana", titleEn: "University & Postgraduate Study Visit", loc: "Agenda Akademik", locEn: "Academic Agenda", desc: "Program kunjungan kampus, studi banding mahasiswa, dan agenda pascasarjana.", descEn: "Campus visits, student benchmarking trips, and postgraduate study programs.", img: "img/srv-kkl.webp", g: ["#161412", "#452719"] },
  { tag: "Kunjungan Instansi", tagEn: "Institutional Visit", title: "Kunjungan Industri & Studi Banding", titleEn: "Industrial Visit & Comparative Study", loc: "Koordinasi Tour Leader", locEn: "Tour Leader Coordinated", desc: "Pendampingan kunjungan instansi dan industri dengan jadwal terstruktur.", descEn: "Structured institutional and industrial visits with dedicated tour coordination.", img: "img/srv-industri.webp", g: ["#1c1917", "#44403c"] },
  { tag: "Group Trip", tagEn: "Group Trip", title: "Gathering Rombongan & Komunitas", titleEn: "Group & Community Gathering", loc: "Keluarga & Rekan Kerja", locEn: "Families & Colleagues", desc: "Kebersamaan peserta group trip dan family gathering dalam suasana santai.", descEn: "Memorable moments from group trips and family gatherings.", img: "img/gal-gathering.webp", g: ["#161412", "#44403c"] },
  { tag: "Wisata Bahari", tagEn: "Marine Tourism", title: "Eksplorasi Pulau Pahawang", titleEn: "Pahawang Island Exploration", loc: "Pesawaran, Lampung", locEn: "Pesawaran, Lampung", desc: "Perjalanan wisata bahari menjelajahi perairan jernih dan pulau di Lampung.", descEn: "Island-hopping and marine adventures across Lampung's clear coastal waters.", img: "img/gal-pahawang.webp", g: ["#161412", "#452719"] },
  { tag: "Private Trip", tagEn: "Private Trip", title: "Eksplorasi Alam & Pegunungan", titleEn: "Nature & Highland Exploration", loc: "Nusantara", locEn: "Indonesia", desc: "Perjalanan privat menikmati pemandangan pegunungan dan udara sejuk bersama rekan.", descEn: "Private highland getaways enjoying fresh mountain air and scenic views.", img: "img/gal-nusantara.webp", g: ["#1c1917", "#44403c"] },
  { tag: "Domestik Favorit", tagEn: "Domestic Favorite", title: "Panorama Sunrise Gunung Bromo", titleEn: "Mount Bromo Sunrise Panorama", loc: "Malang & Bromo", locEn: "Malang & Bromo", desc: "Keindahan matahari terbit dan lanskap kaldera Bromo untuk perjalanan rombongan maupun privat.", descEn: "Sunrise views and dramatic caldera scenery at Mount Bromo for groups or private trips.", img: "img/pkg-malang-bromo.webp", g: ["#161412", "#572315"] },
  { tag: "Wisata Alam", tagEn: "Nature Escape", title: "Hamparan Kebun Teh & Perbukitan", titleEn: "Tea Plantations & Scenic Hills", loc: "Bogor & Jawa Barat", locEn: "Bogor & West Java", desc: "Destinasi wisata alam bernuansa hijau untuk agenda outbound dan penyegaran tim.", descEn: "Lush green highland landscapes ideal for outbound retreats and team refreshers.", img: "img/pkg-bogor.webp", g: ["#1c1917", "#44403c"] }
];

const TESTI = [];

const FAQ = [
  {
    q: "Layanan apa saja yang tersedia di BarqiTour.id (Al Barqi Tour and Travel)?",
    qEn: "What services are available at BarqiTour.id (Al Barqi Tour and Travel)?",
    a: "BarqiTour.id melayani Educational Trip (Edutrip) untuk sekolah, mahasiswa, kampus, dan instansi; International Tour; Group Trip & Private Trip; ticketing dan pemesanan hotel; tiket promo; serta fasilitasi paspor kolektif dan pengurusan visa.",
    aEn: "BarqiTour.id provides Educational Trips (Edutrip) for schools, university students, and institutions; International Tours; Group & Private Trips; flight ticketing and hotel bookings; promo fares; as well as collective passport and visa facilitation."
  },
  {
    q: "Destinasi International Tour apa saja yang tersedia?",
    qEn: "Which International Tour destinations are available?",
    a: "Destinasi luar negeri yang ditampilkan pada profil Barqi Travel meliputi Thailand (Bangkok), Malaysia, Singapura, Jepang, dan Turki. Silakan konfirmasi ketersediaan jadwal terbaru langsung kepada admin.",
    aEn: "Featured overseas destinations include Thailand (Bangkok), Malaysia, Singapore, Japan, and Turkey. Please confirm the latest schedule availability directly with our admin."
  },
  {
    q: "Bagaimana gambaran program Educational Trip (Edutrip) dari BarqiTour.id?",
    qEn: "What is a typical Educational Trip (Edutrip) program like?",
    a: "Salah satu dokumen itinerary publik yang terkait dengan Barqi Tour and Travel adalah perjalanan 5 hari ke Thailand (rute Bandar Lampung – Jakarta – Bangkok – Jakarta – Bandar Lampung) untuk kegiatan instansi dan city tour ke Grand Palace, Wat Phra Kaew, Wat Pho, Asiatique, Chatuchak, MBK Center, dan Siam Paragon.",
    aEn: "One of Barqi Tour and Travel's published itineraries is a 5-day Thailand trip (Bandar Lampung – Jakarta – Bangkok – Jakarta – Bandar Lampung) for postgraduate institutional visits, combined with a city tour to the Grand Palace, Wat Phra Kaew, Wat Pho, Asiatique, Chatuchak, MBK Center, and Siam Paragon."
  },
  {
    q: "Apakah bisa membantu tiket promo, hotel, serta paspor kolektif dan visa?",
    qEn: "Can you assist with promo tickets, hotels, collective passports, and visas?",
    a: "Ya, layanan tersebut tercantum dalam profil Barqi Travel. Untuk cakupan, persyaratan berkas, dan mekanisme pengurusan paspor kolektif maupun visa, tim kami akan menjelaskan detailnya saat konsultasi WhatsApp.",
    aEn: "Yes, those services are part of our offerings. Our team will walk you through the exact scope, document requirements, and processing steps during your WhatsApp consultation."
  },
  {
    q: "Di mana lokasi BarqiTour.id dan bagaimana cara menghubungi tim?",
    qEn: "Where is BarqiTour.id located and how can we contact the team?",
    a: "BarqiTour.id berbasis di kawasan Rajabasa Raya, Bandar Lampung (alamat yang tercantum pada dokumen itinerary: Jl. H. Komarudin, Green Valley Blok A3, Rajabasa Raya, Bandar Lampung). Hubungi WhatsApp 0852-6937-4291 (+62 852-6937-4291) atau Instagram @albarqi_triv.",
    aEn: "BarqiTour.id is based in Rajabasa Raya, Bandar Lampung (Jl. H. Komarudin, Green Valley Blok A3, Rajabasa Raya, Bandar Lampung). Reach us via WhatsApp at +62 852-6937-4291 or Instagram @albarqi_triv."
  },
  {
    q: "Mengapa harga paket ditampilkan sebagai konfirmasi admin?",
    qEn: "Why are package rates shown as 'Ask Admin' instead of fixed prices?",
    a: "Ketersediaan paket, jadwal keberangkatan, dan tarif tiket/akomodasi dapat berubah sewaktu-waktu. Dengan mengonfirmasi jumlah peserta, rute, dan tanggal rencana melalui WhatsApp, Anda akan mendapatkan rincian penawaran terkini.",
    aEn: "Package availability, departure schedules, and airfare/hotel rates vary by season and group size. Sharing your participant count, route, and target dates on WhatsApp ensures you receive an accurate, up-to-date quote."
  }
];

const I18N = {
  id: {
    metaTitle: "BarqiTour.id: Al Barqi Tour and Travel | Edutrip, International Tour & Ticketing",
    metaDesc: "BarqiTour.id (Al Barqi Tour and Travel / Barqi Travel), biro perjalanan wisata di Rajabasa Raya, Bandar Lampung. Melayani Educational Trip (Edutrip), International Tour, Group & Private Trip, Ticketing & Hotel, serta fasilitasi dokumen perjalanan.",
    skip: "Lewati ke konten utama",
    "nav.aria": "Navigasi utama",
    "nav.menu": "Menu",
    "nav.home": "Beranda",
    "nav.packages": "Paket Tour",
    "nav.pkgAll": "Semua Paket & Program",
    "nav.pkgEdutrip": "Educational Trip (Edutrip)",
    "nav.pkgIntl": "International Tour",
    "nav.pkgGroup": "Group & Private Trip",
    "nav.pkgTicket": "Ticketing, Hotel & Dokumen",
    "nav.destinations": "Destinasi",
    "nav.destAll": "Semua Destinasi",
    "nav.destThailand": "Thailand (Bangkok)",
    "nav.destMySg": "Malaysia & Singapura",
    "nav.destJapan": "Jepang",
    "nav.destTurkey": "Turki",
    "nav.destCustom": "Domestik & Custom",
    "nav.gallery": "Galeri",
    "nav.about": "Tentang",
    "nav.contact": "Kontak",
    "nav.cta": "Konsultasi Trip",
    "lang.aria": "Pilih bahasa",
    "hero.kicker": "Al Barqi Tour and Travel · Bandar Lampung",
    "hero.title": "Perjalanan Edukasi & Wisata Mancanegara dari Bandar Lampung",
    "hero.lead": "<strong>Travel Is My Therapy.</strong> Bersama <strong>BarqiTour.id</strong>, rencanakan Educational Trip (Edutrip), International Tour ke Jepang, Malaysia, Singapura, Thailand &amp; Turki, hingga Group &amp; Private Trip dengan layanan ticketing dan hotel yang terkoordinasi.",
    "hero.ctaWa": "Konsultasi Trip via WhatsApp",
    "hero.ctaList": "Lihat Daftar Program",
    "hero.metaAria": "Cakupan layanan dan destinasi BarqiTour.id",
    "hero.metaDestTitle": "Destinasi Internasional",
    "hero.metaDestVal": "Jepang, Malaysia, Singapura, Thailand, Turki",
    "hero.metaSvcTitle": "Layanan Utama",
    "hero.metaSvcVal": "Edutrip, Group & Private Trip, Ticketing, Hotel, Paspor & Visa",
    "search.title": "Cari Paket & Layanan Perjalanan",
    "search.reset": "Reset filter",
    "search.catLabel": "Jenis layanan",
    "search.catAll": "Semua layanan",
    "search.destLabel": "Destinasi / fokus",
    "search.destAll": "Semua destinasi",
    "search.durLabel": "Durasi perjalanan",
    "search.durAll": "Semua durasi",
    "search.dur12": "Fleksibel / 1-2 hari",
    "search.dur34": "3-4 hari",
    "search.dur5p": "5 hari atau lebih",
    "search.submit": "Cari Program",
    "partners.eyebrow": "Mitra & ekosistem wisata",
    "partners.title": "Dipercaya Sekolah, Instansi & Asosiasi Pariwisata",
    "pkg.eyebrow": "Pilihan paket & program",
    "pkg.title": "Program Edutrip, International Tour & Layanan Perjalanan",
    "pkg.sub": "Ketersediaan jadwal dan penawaran biaya disesuaikan dengan jumlah peserta, musim keberangkatan, dan rute pilihan Anda.",
    "pkg.loadingCount": "Memuat program...",
    "pkg.loadingTitle": "Memuat daftar program perjalanan...",
    "pkg.loadingDesc": "Mohon tunggu sebentar selagi katalog layanan BarqiTour.id disiapkan.",
    "pkg.emptyTitle": "Belum ada program yang cocok dengan filter tersebut",
    "pkg.emptyReset": "Tampilkan Semua Program",
    "pkg.emptyWa": "Minta Rute Khusus via WhatsApp",
    "pkg.errTitle": "Daftar program gagal ditampilkan",
    "pkg.errDesc": "Terjadi kendala saat memuat data program di halaman ini. Silakan muat ulang atau hubungi admin langsung lewat WhatsApp.",
    "pkg.errRetry": "Coba Muat Ulang",
    "pkg.errWa": "Tanya Paket via WhatsApp",
    "about.eyebrow": "Tentang kami",
    "about.lead": "Berbasis di kawasan Rajabasa Raya, Bandar Lampung, BarqiTour.id (Barqi Travel) membawa semangat <strong>&ldquo;Travel Is My Therapy&rdquo;</strong> dengan tagline <strong>&ldquo;Let&rsquo;s make sweet memories with us&rdquo;</strong>, menghubungkan kebutuhan perjalanan edukasi, wisata mancanegara, dan perjalanan rombongan dengan koordinasi yang rapi.",
    "about.cta": "Hubungi Tim BarqiTour.id",
    "about.item1Title": "Educational Trip (Edutrip)",
    "about.item1Desc": "Perjalanan edukasi dan kunjungan instansi untuk sekolah, mahasiswa, kampus, dan program pascasarjana.",
    "about.item2Title": "International Tour",
    "about.item2Desc": "Pilihan destinasi luar negeri antara lain Thailand, Malaysia, Singapura, Jepang, dan Turki.",
    "about.item3Title": "Group Trip & Private Trip",
    "about.item3Desc": "Koordinasi perjalanan rombongan besar maupun private trip sesuai jadwal, minat, dan kebutuhan peserta.",
    "about.item4Title": "Ticketing & Pemesanan Hotel",
    "about.item4Desc": "Layanan pemesanan tiket perjalanan, informasi tiket promo, serta reservasi hotel terencana.",
    "about.item5Title": "Paspor Kolektif, Visa & Tour Leader",
    "about.item5Desc": "Dukungan administrasi peserta, fasilitasi paspor kolektif & visa (sesuai konfirmasi layanan), dan pendampingan Tour Leader.",
    "about.item6Title": "Konsultasi Langsung via WhatsApp",
    "about.item6Desc": "Diskusikan rute, tanggal keberangkatan, ketersediaan paket, dan rincian biaya langsung bersama tim kami.",
    "feat.eyebrow": "Jejak Program & Rute Internasional",
    "feat.title": "Educational Trip &amp; International Tour:<br>Rute Bangkok 5 Hari",
    "feat.desc": "Salah satu jejak itinerary publik yang terkait dengan Barqi Tour and Travel adalah perjalanan 5 hari ke Thailand (rute Bandar Lampung – Jakarta – Bangkok – Jakarta – Bandar Lampung) untuk agenda instansi Pascasarjana, dilengkapi city tour Grand Palace, Wat Phra Kaew, Wat Pho, Asiatique, Chatuchak, MBK Center, dan Siam Paragon.",
    "feat.ctaPkg": "Lihat Program Internasional",
    "feat.ctaWa": "Diskusi Rute via WhatsApp",
    "countries.eyebrow": "Destinasi pilihan",
    "countries.title": "Negara Favorit Pilihan Perjalanan",
    "countries.sub": "Enam destinasi domestik dan mancanegara favorit untuk program Edutrip, International Tour, serta Group & Private Trip bersama BarqiTour.id.",
    "countries.idSub": "Nusantara & Edutrip",
    "countries.mySub": "Kuala Lumpur & Sekitar",
    "countries.sgSub": "Marina Bay & Eduwisata",
    "countries.thSub": "Bangkok City Tour",
    "countries.trName": "Turki",
    "countries.trSub": "Budaya & Sejarah",
    "countries.jpName": "Jepang",
    "countries.jpSub": "Tokyo, Fuji & Budaya",
    "vid.eyebrow": "Sorotan program & destinasi",
    "vid.title": "Eksplorasi program edukasi, tur mancanegara & layanan perjalanan",
    "vid.desc": "Cuplikan dokumentasi perjalanan BarqiTour.id mulai dari agenda instansi, edutrip sekolah, kolokium internasional, hingga tur mancanegara.",
    "photo.eyebrow": "Galeri foto",
    "photo.title": "Dokumentasi Foto Perjalanan & Kegiatan",
    "photo.sub": "Momen perjalanan Edutrip, kunjungan instansi, wisata bahari, dan perjalanan rombongan bersama BarqiTour.id.",
    "contact.eyebrow": "Hubungi kami",
    "contact.title": "Konsultasikan rencana perjalanan Anda bersama BarqiTour.id",
    "contact.sub": "Tim Al Barqi Tour and Travel siap membantu penyusunan jadwal Edutrip, International Tour, Group & Private Trip, pemesanan tiket, hotel, maupun informasi dokumen perjalanan.",
    "contact.locLabel": "Lokasi Kantor",
    "contact.waLabel": "WhatsApp Resmi",
    "contact.consultLabel": "Layanan Konsultasi",
    "contact.consultVal": "Konfirmasi jadwal, ketersediaan paket & pertemuan kantor melalui WhatsApp",
    "contact.socialLabel": "Media Sosial Resmi",
    "contact.formTitle": "Kirim Rencana Perjalanan ke WhatsApp",
    "contact.formSub": "Isi singkat kebutuhan trip Anda, pesan langsung diteruskan ke tim BarqiTour.id.",
    "contact.nameLabel": "Nama / sekolah / kampus / instansi",
    "contact.namePh": "Nama lengkap atau nama sekolah/kampus/instansi",
    "contact.svcLabel": "Kebutuhan layanan",
    "contact.svcPh": "Misal: Edutrip kampus, tur Jepang, group trip, tiket pesawat, atau visa",
    "contact.noteLabel": "Tujuan, perkiraan jumlah peserta & tanggal",
    "contact.notePh": "Misal: Bangkok 5 hari, 30 peserta, rencana bulan depan",
    "contact.submit": "Kirim via WhatsApp",
    "testi.eyebrow": "Ulasan peserta",
    "testi.title": "Cerita perjalanan bersama BarqiTour.id",
    "testi.sub": "Pengalaman perjalanan wisata, edutrip, dan rombongan bersama Al Barqi Tour and Travel.",
    "cta.eyebrow": "Sekolah, kampus, instansi, komunitas & keluarga",
    "cta.title": "Ingin merencanakan Edutrip, International Tour, atau Group Trip?",
    "cta.desc": "Travel Is My Therapy: Let's make sweet memories with us. Sebutkan destinasi tujuan, perkiraan jumlah peserta, dan rencana tanggal keberangkatan agar tim BarqiTour.id dapat menyiapkan penawaran terbaik.",
    "cta.btnQuote": "Minta Penawaran Trip",
    "cta.btnEdu": "Lihat Program Edutrip",
    "footer.desc": "Biro perjalanan wisata dari Rajabasa Raya, Bandar Lampung. Melayani Edutrip, International Tour, Group & Private Trip, serta ticketing dan dokumen perjalanan.",
    "footer.navHead": "Navigasi",
    "footer.linkEdu": "Educational Trip (Edutrip)",
    "footer.linkIntl": "International Tour",
    "footer.linkGroup": "Group & Private Trip",
    "footer.linkCountries": "Negara Favorit",
    "footer.linkGallery": "Sorotan Video & Foto",
    "footer.linkAbout": "Tentang Kami",
    "footer.linkFaq": "Pertanyaan Umum (FAQ)",
    "footer.contactHead": "Kontak & Ketentuan",
    "footer.addrLabel": "Alamat:",
    "footer.termsBtn": "Syarat & Ketentuan",
    "footer.privacyBtn": "Kebijakan Privasi",
    "footer.mapHead": "Lokasi Kawasan",
    "footer.mapLink": "Buka di Google Maps",
    "footer.rights": "Seluruh hak cipta dilindungi.",
    "footer.credit": "Dibuat oleh",
    "faq.eyebrow": "Pertanyaan umum",
    "faq.title": "Hal yang sering ditanyakan sebelum memesan",
    "faq.intro": "Ingin memastikan ketersediaan paket, estimasi biaya, atau mekanisme pengurusan dokumen? Tim BarqiTour.id siap membantu lewat WhatsApp.",
    "faq.ask": "Tanya Admin Sekarang",
    "terms.title": "Ringkasan Syarat & Ketentuan",
    "terms.body": "<p>Ketentuan ringkas pemesanan perjalanan bersama BarqiTour.id (Al Barqi Tour and Travel):</p><ul><li>Ketersediaan paket, rute, jadwal keberangkatan, dan rincian biaya terbaru dikonfirmasi secara langsung melalui admin WhatsApp resmi (+62 852-6937-4291).</li><li>Pemesanan perjalanan, tiket, akomodasi hotel, dan jadwal keberangkatan diproses sesuai kesepakatan tertulis serta konfirmasi pembayaran uang muka (DP) yang berlaku.</li><li>Untuk perjalanan internasional dan fasilitasi paspor kolektif maupun visa, cakupan layanan, kelengkapan berkas, serta jadwal pengurusan mengikuti ketentuan imigrasi dan konfirmasi dari tim BarqiTour.id.</li><li>Perubahan jumlah peserta rombongan atau jadwal keberangkatan wajib diinformasikan sedini mungkin agar pemesanan tiket dan akomodasi dapat disesuaikan.</li></ul>",
    "privacy.title": "Ringkasan Kebijakan Privasi",
    "privacy.body": "<p>Ringkasan privasi untuk halaman beranda BarqiTour.id (Al Barqi Tour and Travel):</p><ul><li>Halaman ini tidak meminta pembuatan akun, tidak memproses kartu pembayaran, dan tidak memasang skrip pelacak iklan pihak ketiga.</li><li>Isian pada formulir pencarian program hanya dipakai di perangkat Anda untuk menyaring daftar layanan di halaman ini.</li><li>Data nama, instansi, dan rencana perjalanan yang Anda kirim lewat WhatsApp hanya digunakan untuk keperluan konsultasi, penyusunan itinerary, ticketing, dan koordinasi perjalanan bersama BarqiTour.id.</li></ul>",
    "vidDlg.title": "Sorotan program perjalanan",
    "photoDlg.title": "Dokumentasi foto perjalanan",
    "dlg.prev": "Sebelumnya",
    "dlg.next": "Berikutnya",
    "dlg.close": "Tutup",
    "dlg.ackClose": "Mengerti & Tutup",
    "wa.float": "Chat WhatsApp"
  },
  en: {
    metaTitle: "BarqiTour.id: Al Barqi Tour and Travel | Edutrip, International Tour & Ticketing",
    metaDesc: "BarqiTour.id (Al Barqi Tour and Travel), a travel agency in Rajabasa Raya, Bandar Lampung. Serving Educational Trips (Edutrip), International Tours, Group & Private Trips, Ticketing & Hotel bookings, and travel documents.",
    skip: "Skip to main content",
    "nav.aria": "Main navigation",
    "nav.menu": "Menu",
    "nav.home": "Home",
    "nav.packages": "Tour Packages",
    "nav.pkgAll": "All Packages & Programs",
    "nav.pkgEdutrip": "Educational Trip (Edutrip)",
    "nav.pkgIntl": "International Tour",
    "nav.pkgGroup": "Group & Private Trip",
    "nav.pkgTicket": "Ticketing, Hotel & Documents",
    "nav.destinations": "Destinations",
    "nav.destAll": "All Destinations",
    "nav.destThailand": "Thailand (Bangkok)",
    "nav.destMySg": "Malaysia & Singapore",
    "nav.destJapan": "Japan",
    "nav.destTurkey": "Turkey",
    "nav.destCustom": "Domestic & Custom",
    "nav.gallery": "Gallery",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.cta": "Consult Trip",
    "lang.aria": "Choose language",
    "hero.kicker": "Al Barqi Tour and Travel · Bandar Lampung",
    "hero.title": "Educational & International Tours from Bandar Lampung",
    "hero.lead": "<strong>Travel Is My Therapy.</strong> With <strong>BarqiTour.id</strong>, plan your Educational Trip (Edutrip), International Tour to Japan, Malaysia, Singapore, Thailand &amp; Turkey, as well as Group &amp; Private Trips with coordinated ticketing and hotel arrangements.",
    "hero.ctaWa": "Consult via WhatsApp",
    "hero.ctaList": "Explore Programs",
    "hero.metaAria": "BarqiTour.id services and destination coverage",
    "hero.metaDestTitle": "International Destinations",
    "hero.metaDestVal": "Japan, Malaysia, Singapore, Thailand, Turkey",
    "hero.metaSvcTitle": "Core Services",
    "hero.metaSvcVal": "Edutrip, Group & Private Trip, Ticketing, Hotel, Passport & Visa",
    "search.title": "Find Tour Packages & Travel Services",
    "search.reset": "Reset filters",
    "search.catLabel": "Service type",
    "search.catAll": "All services",
    "search.destLabel": "Destination / focus",
    "search.destAll": "All destinations",
    "search.durLabel": "Trip duration",
    "search.durAll": "All durations",
    "search.dur12": "Flexible / 1-2 days",
    "search.dur34": "3-4 days",
    "search.dur5p": "5 days or more",
    "search.submit": "Search Programs",
    "partners.eyebrow": "Partners & tourism network",
    "partners.title": "Trusted by Schools, Institutions & Tourism Associations",
    "pkg.eyebrow": "Packages & programs",
    "pkg.title": "Edutrip, International Tour & Travel Services",
    "pkg.sub": "Schedule availability and rate quotes are tailored to your group size, departure season, and preferred itinerary.",
    "pkg.loadingCount": "Loading programs...",
    "pkg.loadingTitle": "Loading travel programs...",
    "pkg.loadingDesc": "Please wait a moment while the BarqiTour.id catalog is prepared.",
    "pkg.emptyTitle": "No matching programs found for those filters",
    "pkg.emptyReset": "Show All Programs",
    "pkg.emptyWa": "Request Custom Route via WhatsApp",
    "pkg.errTitle": "Unable to display program list",
    "pkg.errDesc": "There was an issue loading the program data. Please reload or contact our admin directly via WhatsApp.",
    "pkg.errRetry": "Try Again",
    "pkg.errWa": "Ask via WhatsApp",
    "about.eyebrow": "About us",
    "about.lead": "Based in Rajabasa Raya, Bandar Lampung, BarqiTour.id (Barqi Travel) carries the spirit of <strong>&ldquo;Travel Is My Therapy&rdquo;</strong> and tagline <strong>&ldquo;Let&rsquo;s make sweet memories with us&rdquo;</strong>, connecting educational trips, overseas tours, and group travel with seamless coordination.",
    "about.cta": "Contact BarqiTour.id Team",
    "about.item1Title": "Educational Trip (Edutrip)",
    "about.item1Desc": "Educational journeys and institutional visits for schools, university students, and postgraduate programs.",
    "about.item2Title": "International Tour",
    "about.item2Desc": "Curated overseas trips including Thailand, Malaysia, Singapore, Japan, and Turkey.",
    "about.item3Title": "Group Trip & Private Trip",
    "about.item3Desc": "Coordinated trips for large groups or private custom itineraries tailored to your schedule and preferences.",
    "about.item4Title": "Ticketing & Hotel Booking",
    "about.item4Desc": "Flight ticketing, promo fare updates, and well-planned hotel reservations.",
    "about.item5Title": "Collective Passport, Visa & Tour Leader",
    "about.item5Desc": "Participant administration support, collective passport & visa facilitation, and dedicated Tour Leader guidance.",
    "about.item6Title": "Direct WhatsApp Consultation",
    "about.item6Desc": "Discuss routes, departure dates, package availability, and itemized quotes directly with our team.",
    "feat.eyebrow": "Program Track Record & International Route",
    "feat.title": "Educational Trip &amp; International Tour:<br>5-Day Bangkok Route",
    "feat.desc": "One of the published itineraries associated with Barqi Tour and Travel is a 5-day Thailand trip (Bandar Lampung – Jakarta – Bangkok – Jakarta – Bandar Lampung) for a postgraduate institutional agenda, featuring city tours to the Grand Palace, Wat Phra Kaew, Wat Pho, Asiatique, Chatuchak, MBK Center, and Siam Paragon.",
    "feat.ctaPkg": "View International Programs",
    "feat.ctaWa": "Discuss Route on WhatsApp",
    "countries.eyebrow": "Featured destinations",
    "countries.title": "Favorite Travel Destinations",
    "countries.sub": "Six top domestic and international destinations for Edutrip, International Tour, and Group & Private Trips with BarqiTour.id.",
    "countries.idSub": "Archipelago & Edutrip",
    "countries.mySub": "Kuala Lumpur & Beyond",
    "countries.sgSub": "Marina Bay & Edutourism",
    "countries.thSub": "Bangkok City Tour",
    "countries.trName": "Turkey",
    "countries.trSub": "Culture & Heritage",
    "countries.jpName": "Japan",
    "countries.jpSub": "Tokyo, Fuji & Culture",
    "vid.eyebrow": "Program & destination highlights",
    "vid.title": "Explore educational trips, overseas tours & travel services",
    "vid.desc": "Video highlights from BarqiTour.id journeys covering institutional visits, school edutrips, international colloquiums, and overseas tours.",
    "photo.eyebrow": "Photo gallery",
    "photo.title": "Travel & Activity Photo Documentation",
    "photo.sub": "Snapshots from our Edutrips, institutional visits, marine excursions, and group journeys with BarqiTour.id.",
    "contact.eyebrow": "Contact us",
    "contact.title": "Plan your journey together with BarqiTour.id",
    "contact.sub": "The Al Barqi Tour and Travel team is ready to assist with Edutrip schedules, International Tours, Group & Private Trips, flight & hotel bookings, and travel documents.",
    "contact.locLabel": "Office Location",
    "contact.waLabel": "Official WhatsApp",
    "contact.consultLabel": "Consultation Service",
    "contact.consultVal": "Schedule confirmation, package availability & office appointments via WhatsApp",
    "contact.socialLabel": "Official Social Media",
    "contact.formTitle": "Send Your Trip Plan via WhatsApp",
    "contact.formSub": "Briefly fill in your trip needs and your message will be forwarded directly to the BarqiTour.id team.",
    "contact.nameLabel": "Name / school / university / institution",
    "contact.namePh": "Full name or school/university/institution name",
    "contact.svcLabel": "Service needed",
    "contact.svcPh": "E.g.: University edutrip, Japan tour, group trip, flight tickets, or visa",
    "contact.noteLabel": "Destination, estimated participants & dates",
    "contact.notePh": "E.g.: Bangkok 5 days, 30 participants, next month",
    "contact.submit": "Send via WhatsApp",
    "testi.eyebrow": "Participant reviews",
    "testi.title": "Travel stories with BarqiTour.id",
    "testi.sub": "Experiences from leisure tours, edutrips, and group journeys with Al Barqi Tour and Travel.",
    "cta.eyebrow": "Schools, universities, institutions, communities & families",
    "cta.title": "Planning an Edutrip, International Tour, or Group Trip?",
    "cta.desc": "Travel Is My Therapy: Let's make sweet memories with us. Share your destination, estimated participant count, and planned departure dates so our team can prepare the best offer.",
    "cta.btnQuote": "Request Trip Quote",
    "cta.btnEdu": "View Edutrip Programs",
    "footer.desc": "A travel agency from Rajabasa Raya, Bandar Lampung. Providing Edutrips, International Tours, Group & Private Trips, plus ticketing and travel document assistance.",
    "footer.navHead": "Navigation",
    "footer.linkEdu": "Educational Trip (Edutrip)",
    "footer.linkIntl": "International Tour",
    "footer.linkGroup": "Group & Private Trip",
    "footer.linkCountries": "Favorite Destinations",
    "footer.linkGallery": "Video & Photo Gallery",
    "footer.linkAbout": "About Us",
    "footer.linkFaq": "Frequently Asked Questions (FAQ)",
    "footer.contactHead": "Contact & Legal",
    "footer.addrLabel": "Address:",
    "footer.termsBtn": "Terms & Conditions",
    "footer.privacyBtn": "Privacy Policy",
    "footer.mapHead": "Office Area",
    "footer.mapLink": "Open in Google Maps",
    "footer.rights": "All rights reserved.",
    "footer.credit": "Built by",
    "faq.eyebrow": "Frequently asked questions",
    "faq.title": "Common questions before booking",
    "faq.intro": "Want to confirm package availability, estimated rates, or document processing? Our team is happy to help on WhatsApp.",
    "faq.ask": "Ask Admin Now",
    "terms.title": "Terms & Conditions Summary",
    "terms.body": "<p>Brief booking terms for trips with BarqiTour.id (Al Barqi Tour and Travel):</p><ul><li>Package availability, routes, departure schedules, and the latest rate details are confirmed directly through our official WhatsApp admin (+62 852-6937-4291).</li><li>Tour bookings, tickets, hotel accommodations, and departure schedules are processed according to written agreement and applicable down payment (DP) confirmation.</li><li>For international trips and collective passport or visa facilitation, service scope, document completeness, and processing timelines follow immigration rules and confirmation from the BarqiTour.id team.</li><li>Any changes in group participant count or departure dates should be communicated as early as possible so tickets and accommodations can be adjusted.</li></ul>",
    "privacy.title": "Privacy Policy Summary",
    "privacy.body": "<p>Privacy summary for the BarqiTour.id (Al Barqi Tour and Travel) website:</p><ul><li>This page does not require account registration, does not process payment cards, and does not load third-party ad-tracking scripts.</li><li>Entries in the program search form are used solely on your device to filter the service list on this page.</li><li>Your name, institution, and trip details sent via WhatsApp are used exclusively for consultation, itinerary planning, ticketing, and trip coordination with BarqiTour.id.</li></ul>",
    "vidDlg.title": "Program video highlight",
    "photoDlg.title": "Trip photo documentation",
    "dlg.prev": "Previous",
    "dlg.next": "Next",
    "dlg.close": "Close",
    "dlg.ackClose": "Got It & Close",
    "wa.float": "WhatsApp Chat"
  }
};

const WA_MESSAGES = {
  id: {
    nav: "Halo BarqiTour.id (Al Barqi Tour and Travel), saya ingin berkonsultasi mengenai rencana perjalanan wisata atau edutrip.",
    hero: "Halo BarqiTour.id (Al Barqi Tour and Travel), saya ingin berkonsultasi rencana perjalanan atau meminta info ketersediaan paket.",
    pkgErr: "Halo BarqiTour.id, mohon info ketersediaan paket wisata dan edutrip terbaru.",
    about: "Halo BarqiTour.id (Al Barqi Tour and Travel), saya ingin mengenal layanan dan berdiskusi rencana perjalanan kami.",
    feat: "Halo BarqiTour.id, saya ingin menanyakan rencana perjalanan atau edutrip rute Bangkok / luar negeri.",
    cta: "Halo BarqiTour.id, mohon informasi penawaran untuk rencana perjalanan / edutrip kami.",
    faq: "Halo BarqiTour.id, saya punya pertanyaan seputar paket perjalanan dan layanan.",
    float: "Halo BarqiTour.id (Al Barqi Tour and Travel), saya ingin bertanya tentang paket wisata, edutrip, atau tiket perjalanan."
  },
  en: {
    nav: "Hello BarqiTour.id (Al Barqi Tour and Travel), I would like to consult about a tour or edutrip plan.",
    hero: "Hello BarqiTour.id (Al Barqi Tour and Travel), I would like to discuss a travel plan or check package availability.",
    pkgErr: "Hello BarqiTour.id, please share the latest tour package and edutrip availability.",
    about: "Hello BarqiTour.id (Al Barqi Tour and Travel), I would like to learn about your services and discuss our trip.",
    feat: "Hello BarqiTour.id, I would like to ask about the Bangkok / international tour or edutrip route.",
    cta: "Hello BarqiTour.id, please share a quote for our upcoming tour / edutrip plan.",
    faq: "Hello BarqiTour.id, I have a question regarding your travel packages and services.",
    float: "Hello BarqiTour.id (Al Barqi Tour and Travel), I would like to ask about tour packages, edutrips, or flight ticketing."
  }
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[ch]));
}

function rupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function waLink(msg) {
  const cleanPhone = String(CONFIG.waNumber || "").replace(/\D/g, "");
  return "https://wa.me/" + encodeURIComponent(cleanPhone) + "?text=" + encodeURIComponent(msg);
}

function bg(g) {
  const c1 = Array.isArray(g) && g[0] ? g[0] : "#111111";
  const c2 = Array.isArray(g) && g[1] ? g[1] : "#3f3f46";
  return "linear-gradient(135deg, " + esc(c1) + " 0%, " + esc(c2) + " 100%)";
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Ikon garis relevan terhadap konteks wisata, outbound, dan board games */
function renderSvgIcon(kind, size = 34) {
  const s = Number(size) || 34;
  const paths = {
    island: "<circle cx=\"18\" cy=\"7\" r=\"3\"/><path d=\"M3 18c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0 3-.8 3-.8\"/><path d=\"M5 15l6-6 5 6Z\"/>",
    wave: "<path d=\"M2 13c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0\"/><path d=\"M2 18c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0\"/><path d=\"M14 7c2 0 4 1.5 4.5 3.5-2-.5-4 0-5.5 1.5\"/>",
    forest: "<path d=\"M12 3l6 8h-4l5 7H5l5-7H6l6-8Z\"/><path d=\"M12 18v3\"/>",
    landmark: "<path d=\"M4 20h16\"/><path d=\"M6 20v-7h12v7\"/><path d=\"M4 13l8-7 8 7\"/>",
    group: "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"16\" cy=\"9\" r=\"2.5\"/><path d=\"M3 19c0-3 2.7-5 6-5s6 2 6 5\"/><path d=\"M15 14.5c2.5.3 4.5 2 4.5 4.5\"/>",
    dice: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.5\" cy=\"15.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.5\" cy=\"15.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
    briefcase: "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/><path d=\"M3 12h18\"/>",
    bed: "<path d=\"M3 18v-8\"/><path d=\"M3 14h18v4\"/><path d=\"M7 14v-3h5a3 3 0 0 1 3 3\"/><circle cx=\"7\" cy=\"9\" r=\"1.5\"/>",
    plane: "<path d=\"M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z\"/>"
  };
  const body = paths[kind] || paths.island;
  return "<svg width=\"" + s + "\" height=\"" + s + "\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" + body + "</svg>";
}

function durationLabel(days, nights) {
  const isEn = state.lang === "en";
  if (days <= 1 && nights === 0) {
    return isEn ? "1 day" : "1 hari";
  }
  if (nights > 0) {
    return isEn ? (days + " days " + nights + " nights") : (days + " hari " + nights + " malam");
  }
  return days + (isEn ? " days" : " hari");
}

function matchesDuration(days, bucket) {
  if (!bucket || bucket === "all") {
    return true;
  }
  if (bucket === "1") {
    return days === 1;
  }
  if (bucket === "2") {
    return days === 2;
  }
  if (bucket === "1-2") {
    return days >= 1 && days <= 2;
  }
  if (bucket === "3-4") {
    return days >= 3 && days <= 4;
  }
  if (bucket === "5+") {
    return days >= 5;
  }
  return true;
}

const state = {
  lang: "id",
  cat: "all",
  dest: "all",
  dur: "all",
  showAll: false
};

function t(key) {
  const dict = I18N[state.lang] || I18N.id;
  return dict[key] !== undefined ? dict[key] : (I18N.id[key] || "");
}

function localizeField(item, field) {
  if (!item) return "";
  if (state.lang === "en" && item[field + "En"]) {
    return item[field + "En"];
  }
  return item[field] || "";
}

function destDisplayLabel(destKey) {
  if (state.lang === "en" && DEST_EN[destKey]) {
    return DEST_EN[destKey];
  }
  return destKey;
}

function bindStaticWaLinks() {
  const waDict = WA_MESSAGES[state.lang] || WA_MESSAGES.id;
  $$("[data-wa], [data-wa-key]").forEach((el) => {
    const key = el.getAttribute("data-wa-key");
    const msg = (key && waDict[key])
      ? waDict[key]
      : (el.getAttribute("data-wa") || waDict.float);
    el.setAttribute("href", waLink(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

function initNavbar() {
  const topbar = $("#topbar");
  const toggle = $("#navToggle");
  const menu = $("#navMenu");
  if (!topbar || !toggle || !menu) {
    return;
  }

  const dropdowns = $$(".nav-dropdown", menu);

  const syncScroll = () => {
    topbar.classList.toggle("is-solid", window.scrollY > 40);
  };
  syncScroll();
  window.addEventListener("scroll", syncScroll, { passive: true });

  const closeDropdowns = (except) => {
    dropdowns.forEach((dd) => {
      if (dd === except) {
        return;
      }
      dd.classList.remove("is-open");
      const btn = $(".nav-dropdown__toggle", dd);
      if (btn) {
        btn.setAttribute("aria-expanded", "false");
      }
    });
  };

  const closeMenu = () => {
    closeDropdowns();
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  dropdowns.forEach((dd) => {
    const btn = $(".nav-dropdown__toggle", dd);
    if (!btn) {
      return;
    }
    btn.addEventListener("click", () => {
      const open = dd.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        closeDropdowns(dd);
      }
    });
  });

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      topbar.classList.add("is-solid");
    } else {
      closeDropdowns();
      syncScroll();
    }
  });

  $$("a", menu).forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") {
      return;
    }
    const openDd = dropdowns.find((dd) => dd.classList.contains("is-open"));
    if (openDd) {
      const btn = $(".nav-dropdown__toggle", openDd);
      closeDropdowns();
      if (btn) {
        btn.focus();
      }
      return;
    }
    if (menu.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener("click", (ev) => {
    if (!topbar.contains(ev.target)) {
      closeDropdowns();
      if (menu.classList.contains("is-open")) {
        closeMenu();
      }
    }
  });
}

function initHeroBgSlideshow() {
  const hero = $("#beranda");
  const slides = $$(".hero__bg-slide", hero);
  if (!hero || slides.length === 0) {
    return;
  }

  let current = 0;
  let timerId = null;
  let prevTimerId = null;

  const showSlide = (idx) => {
    const nextIdx = (idx + slides.length) % slides.length;
    if (nextIdx === current && slides[current].classList.contains("is-active")) {
      return;
    }

    const oldSlide = slides[current];
    const nextSlide = slides[nextIdx];

    if (prevTimerId !== null) {
      window.clearTimeout(prevTimerId);
      prevTimerId = null;
    }

    slides.forEach((sl) => {
      if (sl !== oldSlide && sl !== nextSlide) {
        sl.classList.remove("is-active", "is-prev");
      }
    });

    if (oldSlide && oldSlide !== nextSlide) {
      oldSlide.classList.remove("is-active");
      oldSlide.classList.add("is-prev");
      prevTimerId = window.setTimeout(() => {
        oldSlide.classList.remove("is-prev");
      }, 1250);
    }

    nextSlide.classList.remove("is-prev", "is-active");
    void nextSlide.offsetWidth;
    nextSlide.classList.add("is-active");
    current = nextIdx;
  };

  const stopTimer = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    if (prefersReducedMotion()) {
      return;
    }
    timerId = window.setInterval(() => {
      showSlide(current + 1);
    }, 5500);
  };

  startTimer();
}

function populateCategorySelect() {
  const catSelect = $("#fCat");
  if (!catSelect) {
    return;
  }
  const catOpts = ["<option value=\"all\">" + esc(t("search.catAll")) + "</option>"];
  Object.keys(CAT_META).forEach((key) => {
    const label = state.lang === "en" ? CAT_META[key].labelEn : CAT_META[key].label;
    catOpts.push("<option value=\"" + esc(key) + "\">" + esc(label) + "</option>");
  });
  catSelect.innerHTML = catOpts.join("");
  catSelect.value = CAT_META[state.cat] ? state.cat : "all";
}

function populateDestinations(selectedCat) {
  const destSelect = $("#fDest");
  if (!destSelect) {
    return;
  }

  const filtered = selectedCat === "all"
    ? PACKAGES
    : PACKAGES.filter((p) => p.cat === selectedCat);

  const uniqueDests = Array.from(new Set(filtered.map((p) => p.dest)));
  const opts = ["<option value=\"all\">" + esc(t("search.destAll")) + "</option>"];
  uniqueDests.forEach((d) => {
    opts.push("<option value=\"" + esc(d) + "\">" + esc(destDisplayLabel(d)) + "</option>");
  });
  destSelect.innerHTML = opts.join("");
  destSelect.value = uniqueDests.includes(state.dest) ? state.dest : "all";
  state.dest = destSelect.value;
}

function syncFilterUI() {
  const catSelect = $("#fCat");
  const destSelect = $("#fDest");
  const durSelect = $("#fDur");
  const resetTopBtn = $("#searchResetBtn");
  if (catSelect) catSelect.value = state.cat;
  if (destSelect) destSelect.value = state.dest;
  if (durSelect) durSelect.value = state.dur;

  if (resetTopBtn) {
    const hasFilter = state.cat !== "all" || state.dest !== "all" || state.dur !== "all";
    resetTopBtn.hidden = !hasFilter;
  }
}

function initPackageSearchForm() {
  const catSelect = $("#fCat");
  const destSelect = $("#fDest");
  const durSelect = $("#fDur");
  const form = $("#pkgSearchForm");
  const resetTopBtn = $("#searchResetBtn");
  if (!catSelect || !destSelect || !durSelect || !form) {
    return;
  }

  populateCategorySelect();
  populateDestinations("all");

  catSelect.addEventListener("change", () => {
    state.dest = "all";
    populateDestinations(catSelect.value);
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    state.cat = catSelect.value;
    state.dest = destSelect.value;
    state.dur = durSelect.value;
    state.showAll = false;
    syncFilterUI();
    renderPackages();
    scrollToSection("#paket");
  });

  if (resetTopBtn) {
    resetTopBtn.addEventListener("click", resetAllFilters);
  }
}

function applyCategoryFilter(catKey, shouldScroll) {
  state.cat = CAT_META[catKey] ? catKey : "all";
  state.dest = "all";
  state.dur = "all";
  state.showAll = false;
  populateDestinations(state.cat);
  syncFilterUI();
  renderPackages();
  if (shouldScroll) scrollToSection("#paket");
}

function resetAllFilters() {
  applyCategoryFilter("all", false);
}

const MAX_HOME_PACKAGES = 4;

function renderPackages() {
  const loadingBox = $("#pkgLoading");
  const grid = $("#pkgGrid");
  const moreBox = $("#pkgMore");
  const toggleBtn = $("#toggleAllPkgBtn");
  const emptyBox = $("#pkgEmpty");
  const emptyDesc = $("#pkgEmptyDesc");
  const emptyWaBtn = $("#emptyWaBtn");
  const errBox = $("#pkgError");
  const countEl = $("#pkgCount");
  if (!grid || !emptyBox || !errBox || !countEl) {
    return;
  }

  try {
    if (!Array.isArray(PACKAGES)) {
      throw new Error("Data paket tidak valid");
    }

    const list = PACKAGES.filter((p) => {
      if (state.cat !== "all" && p.cat !== state.cat) {
        return false;
      }
      if (state.dest !== "all" && p.dest !== state.dest) {
        return false;
      }
      if (!matchesDuration(p.days, state.dur)) {
        return false;
      }
      return true;
    });

    if (loadingBox) {
      loadingBox.hidden = true;
    }
    errBox.hidden = true;

    const isEn = state.lang === "en";
    const visibleList = state.showAll ? list : list.slice(0, MAX_HOME_PACKAGES);
    countEl.textContent = isEn
      ? ("Showing " + visibleList.length + " of " + list.length + " programs")
      : ("Menampilkan " + visibleList.length + " dari " + list.length + " program");

    if (list.length === 0) {
      grid.innerHTML = "";
      grid.hidden = true;
      if (moreBox) {
        moreBox.hidden = true;
      }
      emptyBox.hidden = false;

      const parts = [];
      if (state.cat !== "all" && CAT_META[state.cat]) {
        const catLbl = isEn ? CAT_META[state.cat].labelEn : CAT_META[state.cat].label;
        parts.push((isEn ? "category " : "kategori ") + catLbl);
      }
      if (state.dest !== "all") {
        parts.push((isEn ? "destination " : "destinasi ") + destDisplayLabel(state.dest));
      }
      if (state.dur !== "all") {
        const durTextMap = isEn
          ? { "1-2": "flexible / 1-2 days", "3-4": "3-4 days", "5+": "5 days or more" }
          : { "1-2": "fleksibel / 1-2 hari", "3-4": "3-4 hari", "5+": "5 hari atau lebih" };
        parts.push((isEn ? "duration " : "durasi ") + (durTextMap[state.dur] || (state.dur + (isEn ? " days" : " hari"))));
      }

      const criteriaText = parts.length > 0 ? parts.join(", ") : (isEn ? "selected criteria" : "kriteria yang dipilih");
      if (emptyDesc) {
        emptyDesc.textContent = isEn
          ? ("No standard programs matched " + criteriaText + ". Clear the filters or ask the BarqiTour.id team for a custom itinerary.")
          : ("Belum ada program reguler untuk " + criteriaText + ". Anda dapat menghapus filter atau meminta tim BarqiTour.id menyusun rute khusus.");
      }
      if (emptyWaBtn) {
        const waEmptyMsg = isEn
          ? ("Hello " + CONFIG.brand + ", I am looking for a travel program matching " + criteriaText + ". Please share recommendations.")
          : ("Halo " + CONFIG.brand + ", saya mencari program perjalanan untuk " + criteriaText + ". Mohon rekomendasinya.");
        emptyWaBtn.setAttribute("href", waLink(waEmptyMsg));
        emptyWaBtn.setAttribute("target", "_blank");
        emptyWaBtn.setAttribute("rel", "noopener noreferrer");
      }
      return;
    }

    emptyBox.hidden = true;
    grid.hidden = false;

    grid.innerHTML = visibleList.map((p) => {
      const catLabel = CAT_META[p.cat] ? (isEn ? CAT_META[p.cat].labelEn : CAT_META[p.cat].label) : p.cat;
      const pkgName = localizeField(p, "name");
      const pkgCountry = localizeField(p, "country");
      const pkgDest = destDisplayLabel(p.dest);
      const durText = (isEn && p.durLabelEn) ? p.durLabelEn : (p.durLabel || durationLabel(p.days, p.nights));
      const waMsg = isEn
        ? ("Hello " + CONFIG.brand + ", I would like to inquire about availability and details for \"" + pkgName + "\" (" + durText + ").")
        : ("Halo " + CONFIG.brand + ", saya ingin menanyakan ketersediaan dan detail program \"" + pkgName + "\" (" + durText + ").");
      const thumbMedia = p.img
        ? "<img class=\"card__img\" src=\"" + esc(p.img) + "\" alt=\"" + esc((isEn ? "Program illustration " : "Ilustrasi program ") + pkgName) + "\" width=\"800\" height=\"500\" loading=\"lazy\">"
        : "<span class=\"card__icon-wrap\" aria-hidden=\"true\">" + renderSvgIcon(p.icon || "island", 34) + "</span>";
      const priceLabel = localizeField(p, "priceLabel") || (isEn ? "Quote" : "Penawaran");
      const priceText = localizeField(p, "priceText");
      const priceBlock = priceText
        ? "<span class=\"card__price-label\">" + esc(priceLabel) + "</span>" +
          "<strong class=\"card__price\">" + esc(priceText) + "</strong>"
        : "<span class=\"card__price-label\">" + esc(isEn ? "Starting from" : "Mulai dari") + "</span>" +
          "<strong class=\"card__price\">" + esc(rupiah(p.price)) + "</strong> " +
          "<span class=\"card__unit\">/ " + esc(p.unit) + "</span>";

      return (
        "<article class=\"card\">" +
          "<div class=\"card__thumb\" style=\"background:" + bg(p.g) + ";\">" +
            thumbMedia +
          "</div>" +
          "<div class=\"card__body\">" +
            "<p class=\"card__loc\">" + esc(pkgDest) + " &middot; " + esc(pkgCountry) + "</p>" +
            "<h3 class=\"card__title\">" + esc(pkgName) + "</h3>" +
            "<div class=\"card__badges\">" +
              "<span class=\"card__badge\">" + esc(catLabel) + "</span>" +
              "<span class=\"card__badge card__badge--dur\">" + esc(durText) + "</span>" +
            "</div>" +
            "<div class=\"card__foot\">" +
              "<div>" + priceBlock + "</div>" +
              "<a class=\"btn btn--navy btn--sm\" href=\"" + esc(waLink(waMsg)) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + esc(isEn ? "Ask Details" : "Tanya Detail") + "</a>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    if (moreBox) {
      moreBox.hidden = list.length <= MAX_HOME_PACKAGES;
      if (toggleBtn) {
        toggleBtn.textContent = state.showAll
          ? (isEn ? "Show Less" : "Tampilkan Lebih Sedikit")
          : ((isEn ? "View All Programs (" : "Lihat Semua Program (") + list.length + ")");
      }
    }
  } catch (_err) {
    if (loadingBox) {
      loadingBox.hidden = true;
    }
    grid.hidden = true;
    if (moreBox) {
      moreBox.hidden = true;
    }
    emptyBox.hidden = true;
    errBox.hidden = false;
    countEl.textContent = state.lang === "en" ? "Failed to load programs" : "Gagal memuat paket";
  }
}

function scrollToSection(selector) {
  const el = $(selector);
  if (!el) {
    return;
  }
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

function applyCategoryShortcut(catKey) {
  applyCategoryFilter(catKey, true);
}

function applyDestinationFilter(destKey, shouldScroll) {
  state.cat = "all";
  state.dur = "all";
  state.showAll = false;
  populateDestinations("all");
  const destSelect = $("#fDest");
  const valid = destSelect && Array.from(destSelect.options).some((opt) => opt.value === destKey);
  state.dest = valid ? destKey : "all";
  syncFilterUI();
  renderPackages();
  if (shouldScroll) scrollToSection("#paket");
}

function initCategoryJumps() {
  $$("[data-cat-jump]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      const key = el.getAttribute("data-cat-jump") || "all";
      applyCategoryShortcut(key);
    });
  });
}

function initDestinationJumps() {
  $$("[data-dest-jump]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      const key = el.getAttribute("data-dest-jump") || "all";
      applyDestinationFilter(key, true);
    });
  });
}

function renderPartners() {
  const track = $("#partnersTrack");
  if (!track || !Array.isArray(PARTNERS) || PARTNERS.length === 0) {
    return;
  }

  const cardsHtml = PARTNERS.map((item) => {
    const roleText = localizeField(item, "role");
    const media = item.img
      ? "<img src=\"" + esc(encodeURI(item.img)) + "\" alt=\"Logo " + esc(item.name) + "\" width=\"" + Number(item.w || 48) + "\" height=\"" + Number(item.h || 48) + "\">"
      : esc(item.abbr || "");

    return (
      "<div class=\"partner-card\">" +
        "<span class=\"partner-card__logo\">" + media + "</span>" +
        "<div class=\"partner-card__info\">" +
          "<strong class=\"partner-card__name\">" + esc(item.name) + "</strong>" +
          "<span class=\"partner-card__role\">" + esc(roleText) + "</span>" +
        "</div>" +
      "</div>"
    );
  }).join("");

  track.innerHTML =
    "<div class=\"partners-group\">" + cardsHtml + "</div>" +
    "<div class=\"partners-group\" aria-hidden=\"true\">" + cardsHtml + "</div>";
}

function renderGallery() {
  const grid = $("#galleryGrid");
  if (!grid) {
    return;
  }

  const playIcon = "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M8 5.14v14l11-7-11-7z\"/></svg>";

  grid.innerHTML = GALLERY.map((item, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const tag = localizeField(item, "tag") || "Video";
    const loc = localizeField(item, "loc");
    const title = localizeField(item, "title");
    const playLabel = (state.lang === "en" ? "Play video " : "Putar video ") + title;
    return (
      "<button class=\"vid-card\" type=\"button\" data-gal-idx=\"" + idx + "\" aria-label=\"" + esc(playLabel) + "\">" +
        "<div class=\"vid-card__media\" style=\"background:" + bg(item.g) + ";\">" +
          "<video class=\"vid-card__video\" poster=\"" + esc(item.poster || "") + "\" muted loop playsinline preload=\"none\">" +
            "<source src=\"" + esc(item.video) + "\" type=\"video/mp4\">" +
          "</video>" +
          "<div class=\"vid-card__top\">" +
            "<span class=\"gal-item__tag\">" + esc(num + " · " + tag) + "</span>" +
            "<span class=\"vid-card__dur\">" + esc(item.dur || "") + "</span>" +
          "</div>" +
          "<span class=\"vid-card__play\" aria-hidden=\"true\">" + playIcon + "</span>" +
        "</div>" +
        "<div class=\"vid-card__cap\">" +
          "<span class=\"gal-item__loc\">" + esc(loc) + "</span>" +
          "<span class=\"gal-item__title\">" + esc(title) + "</span>" +
        "</div>" +
      "</button>"
    );
  }).join("");

  const canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  const dlg = $("#galleryDialog");
  const dlgTag = $("#galDlgTag");
  const dlgTitle = $("#galDlgTitle");
  const dlgVideo = $("#galDlgVideo");
  const dlgLoc = $("#galDlgLoc");
  const dlgDesc = $("#galDlgDesc");
  const prevBtn = $("#galDlgPrev");
  const nextBtn = $("#galDlgNext");
  let activeIdx = 0;

  const stopPreviewVideos = () => {
    $$(".vid-card", grid).forEach((card) => {
      card.classList.remove("is-playing");
      const v = $(".vid-card__video", card);
      if (v) {
        v.pause();
      }
    });
  };

  const stopModalVideo = () => {
    if (!dlgVideo) {
      return;
    }
    dlgVideo.pause();
    dlgVideo.removeAttribute("src");
    dlgVideo.load();
  };

  const updateDialog = (idx) => {
    activeIdx = (idx + GALLERY.length) % GALLERY.length;
    const item = GALLERY[activeIdx];
    if (!item) {
      return;
    }
    if (dlgTag) dlgTag.textContent = localizeField(item, "tag") || "Video";
    if (dlgTitle) dlgTitle.textContent = localizeField(item, "title");
    if (dlgVideo) {
      dlgVideo.pause();
      dlgVideo.poster = item.poster || "";
      dlgVideo.src = item.video || "";
      dlgVideo.load();
      dlgVideo.play().catch(() => {});
    }
    if (dlgLoc) dlgLoc.textContent = localizeField(item, "loc");
    if (dlgDesc) dlgDesc.textContent = localizeField(item, "desc");
  };

  $$("[data-gal-idx]", grid).forEach((btn) => {
    const vid = $(".vid-card__video", btn);

    if (canHover && vid && !prefersReducedMotion()) {
      btn.addEventListener("pointerenter", () => {
        vid.muted = true;
        vid.play().then(() => {
          btn.classList.add("is-playing");
        }).catch(() => {});
      });
      btn.addEventListener("pointerleave", () => {
        btn.classList.remove("is-playing");
        vid.pause();
        vid.currentTime = 0;
      });
    }

    btn.addEventListener("click", () => {
      stopPreviewVideos();
      const idx = Number(btn.getAttribute("data-gal-idx") || 0);
      updateDialog(idx);
      if (dlg && typeof dlg.showModal === "function") {
        dlg.showModal();
      }
    });
  });

  wireMediaDialogNav(dlg, prevBtn, nextBtn, (delta) => updateDialog(activeIdx + delta));
  if (dlg) {
    dlg.addEventListener("close", stopModalVideo);
  }
}

function wireMediaDialogNav(dlg, prevBtn, nextBtn, onStep) {
  if (prevBtn) {
    prevBtn.addEventListener("click", () => onStep(-1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => onStep(1));
  }
  if (dlg) {
    dlg.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        onStep(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        onStep(1);
      }
    });
  }
}

function renderPhotoGallery() {
  const grid = $("#photoGrid");
  if (!grid || !Array.isArray(PHOTO_GALLERY)) {
    return;
  }

  const expandIcon = "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7\"/></svg>";

  grid.innerHTML = PHOTO_GALLERY.map((item, idx) => {
    const title = localizeField(item, "title");
    const loc = localizeField(item, "loc");
    const zoomLabel = (state.lang === "en" ? "Enlarge photo " : "Perbesar foto ") + title;
    const altText = title + (state.lang === "en" ? " in " : " di ") + loc;
    return (
      "<button class=\"photo-card\" type=\"button\" data-photo-idx=\"" + idx + "\" style=\"background:" + bg(item.g) + ";\" aria-label=\"" + esc(zoomLabel) + "\">" +
        "<img class=\"photo-card__img\" src=\"" + esc(item.img) + "\" alt=\"" + esc(altText) + "\" width=\"800\" height=\"600\" loading=\"lazy\">" +
        "<span class=\"photo-card__zoom\" aria-hidden=\"true\">" + expandIcon + "</span>" +
      "</button>"
    );
  }).join("");

  const dlg = $("#photoDialog");
  const dlgTag = $("#photoDlgTag");
  const dlgTitle = $("#photoDlgTitle");
  const dlgImg = $("#photoDlgImg");
  const dlgLoc = $("#photoDlgLoc");
  const dlgDesc = $("#photoDlgDesc");
  const prevBtn = $("#photoDlgPrev");
  const nextBtn = $("#photoDlgNext");
  let activeIdx = 0;

  const updateDialog = (idx) => {
    activeIdx = (idx + PHOTO_GALLERY.length) % PHOTO_GALLERY.length;
    const item = PHOTO_GALLERY[activeIdx];
    if (!item) {
      return;
    }
    const title = localizeField(item, "title");
    const loc = localizeField(item, "loc");
    if (dlgTag) dlgTag.textContent = localizeField(item, "tag") || "Photo";
    if (dlgTitle) dlgTitle.textContent = title;
    if (dlgImg) {
      dlgImg.src = item.img || "";
      dlgImg.alt = title + (state.lang === "en" ? " in " : " di ") + loc;
    }
    if (dlgLoc) dlgLoc.textContent = loc;
    if (dlgDesc) dlgDesc.textContent = localizeField(item, "desc");
  };

  $$("[data-photo-idx]", grid).forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-photo-idx") || 0);
      updateDialog(idx);
      if (dlg && typeof dlg.showModal === "function") {
        dlg.showModal();
      }
    });
  });

  wireMediaDialogNav(dlg, prevBtn, nextBtn, (delta) => updateDialog(activeIdx + delta));
}

function renderTestimonials() {
  const section = $("#testimoni");
  const track = $("#testiTrack");
  const prevBtn = $("#testiPrev");
  const nextBtn = $("#testiNext");
  if (!track || !Array.isArray(TESTI) || TESTI.length === 0) {
    if (section) {
      section.hidden = true;
    }
    return;
  }

  if (section) {
    section.hidden = false;
  }

  const quoteIcon = "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M10 7H5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3v2a2 2 0 0 1-2 2H5v2h1a4 4 0 0 0 4-4V7zm11 0h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h3v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7z\"/></svg>";

  track.innerHTML = TESTI.map((t) => {
    return (
      "<article class=\"testi-card\">" +
        "<div>" +
          "<div class=\"testi-card__top\">" +
            "<div class=\"testi-card__meta\">" +
              "<span class=\"testi-card__quote-mark\" aria-hidden=\"true\">" + quoteIcon + "</span>" +
              "<span class=\"testi-card__tag\">" + esc(t.tag || "Ulasan") + "</span>" +
            "</div>" +
          "</div>" +
          "<p class=\"testi-card__quote\">&ldquo;" + esc(t.quote) + "&rdquo;</p>" +
        "</div>" +
        "<div class=\"testi-card__author\">" +
          "<span class=\"testi-card__avatar\" aria-hidden=\"true\">" + esc(t.initials) + "</span>" +
          "<div>" +
            "<strong class=\"testi-card__name\">" + esc(t.name) + "</strong>" +
            "<span class=\"testi-card__trip\">" + esc(t.trip) + "</span>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }).join("");

  const scrollByCard = (dir) => {
    const firstCard = $(".testi-card", track);
    const step = firstCard ? firstCard.getBoundingClientRect().width + 18 : 320;
    track.scrollBy({
      left: dir * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => scrollByCard(-1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => scrollByCard(1));
  }
  track.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      scrollByCard(-1);
    } else if (ev.key === "ArrowRight") {
      ev.preventDefault();
      scrollByCard(1);
    }
  });
}

function renderFaq() {
  const list = $("#faqList");
  if (!list) {
    return;
  }

  list.innerHTML = FAQ.map((item, idx) => {
    const openAttr = idx === 0 ? " open" : "";
    return (
      "<details class=\"faq-item\"" + openAttr + ">" +
        "<summary>" +
          "<span>" + esc(localizeField(item, "q")) + "</span>" +
          "<span class=\"faq-item__plus\" aria-hidden=\"true\">" +
            "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>" +
          "</span>" +
        "</summary>" +
        "<p class=\"faq-item__ans\">" + esc(localizeField(item, "a")) + "</p>" +
      "</details>"
    );
  }).join("");
}

function initDialogs() {
  $$("[data-dialog]").forEach((opener) => {
    opener.addEventListener("click", () => {
      const id = opener.getAttribute("data-dialog");
      const dlg = id ? document.getElementById(id) : null;
      if (dlg && typeof dlg.showModal === "function") {
        dlg.showModal();
      }
    });
  });

  $$("dialog.modal").forEach((dlg) => {
    $$("[data-close-dialog]", dlg).forEach((btn) => {
      btn.addEventListener("click", () => dlg.close());
    });

    dlg.addEventListener("click", (ev) => {
      const rect = dlg.getBoundingClientRect();
      const clickedOutside =
        ev.clientX < rect.left ||
        ev.clientX > rect.right ||
        ev.clientY < rect.top ||
        ev.clientY > rect.bottom;
      if (clickedOutside) {
        dlg.close();
      }
    });
  });
}

function initContactForm() {
  const form = $("#contactForm");
  const nameEl = $("#cName");
  const serviceEl = $("#cService");
  const noteEl = $("#cNote");
  const msgEl = $("#contactMsg");
  if (!form || !nameEl || !serviceEl || !msgEl) {
    return;
  }

  const showMsg = (text, isOk) => {
    msgEl.hidden = false;
    msgEl.classList.toggle("is-ok", Boolean(isOk));
    msgEl.textContent = text;
  };

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const sender = nameEl.value.trim();
    const service = serviceEl.value.trim();
    const note = noteEl ? noteEl.value.trim() : "";

    const isEn = state.lang === "en";
    if (!sender) {
      showMsg(isEn ? "Please enter your name, institution, or community first." : "Mohon isi nama, instansi, atau komunitas Anda terlebih dahulu.", false);
      nameEl.focus();
      return;
    }

    const lines = isEn
      ? [
          "Hello " + CONFIG.brand + ", I would like to consult:",
          "- Name / institution: " + sender
        ]
      : [
          "Halo " + CONFIG.brand + ", saya ingin berkonsultasi:",
          "- Nama / instansi: " + sender
        ];
    if (service) {
      lines.push((isEn ? "- Service needed: " : "- Kebutuhan layanan: ") + service);
    }
    if (note) {
      lines.push((isEn ? "- Destination, participants & dates: " : "- Tujuan, peserta & tanggal: ") + note);
    }
    lines.push(isEn
      ? "Please share schedule availability, route options, and rate details."
      : "Mohon informasi ketersediaan jadwal, rute, dan penawaran biayanya.");

    showMsg(isEn ? "Message ready. Opening WhatsApp chat..." : "Pesan siap dikirim. Membuka percakapan WhatsApp...", true);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  });
}

function initStateButtons() {
  const resetBtn = $("#resetFilterBtn");
  const retryBtn = $("#retryPkgBtn");
  const toggleBtn = $("#toggleAllPkgBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllFilters);
  }
  if (retryBtn) {
    retryBtn.addEventListener("click", renderPackages);
  }
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      state.showAll = !state.showAll;
      renderPackages();
    });
  }
}

function initFooterYear() {
  const y = $("#yearNow");
  if (y) {
    y.textContent = String(new Date().getFullYear());
  }
}

function applyLanguage(lang, persist = true) {
  state.lang = lang === "en" ? "en" : "id";
  if (persist) {
    try {
      window.localStorage.setItem("barqi_lang", state.lang);
    } catch (_err) {
      /* Abaikan jika storage tidak tersedia */
    }
  }

  document.documentElement.lang = state.lang;
  document.title = t("metaTitle");
  const metaDesc = $("meta[name='description']");
  if (metaDesc) {
    metaDesc.setAttribute("content", t("metaDesc"));
  }

  $$("[data-lang]").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  $$("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) {
      el.innerHTML = t(key);
    }
  });

  $$("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      el.setAttribute("placeholder", t(key));
    }
  });

  $$("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key) {
      el.setAttribute("aria-label", t(key));
    }
  });

  bindStaticWaLinks();
  populateCategorySelect();
  populateDestinations(state.cat);
  syncFilterUI();
  renderPartners();
  renderPackages();
  renderGallery();
  renderPhotoGallery();
  renderFaq();
}

function initLanguageSwitcher() {
  let savedLang = "id";
  try {
    const stored = window.localStorage.getItem("barqi_lang");
    if (stored === "en" || stored === "id") {
      savedLang = stored;
    }
  } catch (_err) {
    /* Gunakan bahasa default ID */
  }

  $$("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.getAttribute("data-lang") || "id";
      if (nextLang !== state.lang) {
        applyLanguage(nextLang, true);
      }
    });
  });

  applyLanguage(savedLang, false);
}

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHeroBgSlideshow();
  initPackageSearchForm();
  initLanguageSwitcher();
  initCategoryJumps();
  initDestinationJumps();
  renderTestimonials();
  initDialogs();
  initContactForm();
  initStateButtons();
  initFooterYear();
});
