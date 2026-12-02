const CONFIG = {
  brand: "Puma Tour Lampung",
  waNumber: "6281270000000"
};

const CAT_META = {
  lampung: { label: "Wisata Lampung", desc: "Pulau Pahawang, Teluk Kiluan, Way Kambas, dan pesisir Lampung", icon: "island", g: ["#0a1d37", "#18437a"], img: "" },
  nusantara: { label: "Nusantara Populer", desc: "4D2N Jakarta - Bandung, Bogor, Yogyakarta - Solo, Malang - Bromo, dan Bali", icon: "landmark", g: ["#0c2342", "#1f4f8c"], img: "" },
  private: { label: "Private & Corporate", desc: "Kunjungan industri, studi banding / KKL, gathering, dan wisata rohani", icon: "group", g: ["#07162b", "#143866"], img: "" },
  transport: { label: "Transportasi & Armada", desc: "Sewa bus pariwisata PO Sumex 97 dan armada rombongan Lampung", icon: "bus", g: ["#0b1f3b", "#1c467c"], img: "" }
};

const SERVICES = [
  {
    title: "Paket Wisata ke Seluruh Nusantara",
    desc: "City tour Lampung, Jakarta, Bandung, Bogor, Yogyakarta, Solo, Malang, Bali, dan Lombok lengkap dengan transportasi, penginapan, makan, dan guide.",
    icon: "island",
    g: ["#0a1d37", "#18437a"],
    img: "img/pkg-bali.webp",
    cat: "all",
    cta: "Lihat paket wisata",
    wide: true
  },
  {
    title: "Kunjungan Industri & Kunjungan Kerja",
    desc: "Perjalanan khusus pelajar SMK, perguruan tinggi, dan lembaga ke daftar mitra perusahaan atau instansi sesuai bidang minat.",
    icon: "briefcase",
    g: ["#0c2342", "#1f4f8c"],
    img: "img/srv-industri.webp",
    cat: "private",
    cta: "Lihat paket instansi"
  },
  {
    title: "Studi Banding / Field Trip / KKL",
    desc: "Perjalanan pendidikan terorganisir untuk sekolah dan kampus dengan pilihan instansi tujuan sesuai kota yang dipilih.",
    icon: "group",
    g: ["#07162b", "#143866"],
    img: "img/srv-kkl.webp",
    cat: "private",
    cta: "Lihat paket KKL"
  },
  {
    title: "Penyewaan Bus Pariwisata",
    desc: "Didukung penuh oleh armada bus pariwisata PO Sumex 97 (PT Sumatera Express Erasindo) sesuai kebutuhan kapasitas peserta.",
    icon: "bus",
    g: ["#0b1f3b", "#1c467c"],
    img: "bus-sumex.png",
    cat: "transport",
    cta: "Cek sewa bus"
  },
  {
    title: "Wisata Rohani (Ziarah)",
    desc: "Layanan ziarah ke tempat ibadah dan lokasi spiritual di berbagai wilayah Indonesia dengan pendampingan guide.",
    icon: "landmark",
    g: ["#091d38", "#1b467a"],
    img: "img/srv-ziarah.webp",
    cat: "private",
    cta: "Lihat paket ziarah"
  },
  {
    title: "Voucher Hotel",
    desc: "Kerja sama penginapan di semua kota tujuan wisata mulai dari hotel bintang 2 hingga bintang 5 sesuai anggaran.",
    icon: "bed",
    g: ["#0d223d", "#204b7a"],
    img: "img/srv-voucher.png",
    waMsg: "Halo PT Puma Star Jaya, saya ingin memesan voucher hotel untuk rencana perjalanan kami.",
    cta: "Tanya via WhatsApp"
  },
  {
    title: "Ticketing Pesawat",
    desc: "Layanan pemesanan tiket pesawat dalam negeri yang cepat dan praktis untuk perjalanan wisata maupun bisnis.",
    icon: "plane",
    g: ["#081b36", "#174278"],
    img: "img/srv-pesawat.webp",
    waMsg: "Halo PT Puma Star Jaya, saya ingin menanyakan pemesanan tiket pesawat domestik.",
    cta: "Pesan via WhatsApp"
  }
];

const PACKAGES = [
  { id: "jkt-bdg-4d2n", name: "4D2N Jakarta - Bandung (Lembang, Ciwidey & City Tour)", country: "Jawa & Bali", dest: "Jakarta - Bandung", days: 4, nights: 2, cat: "nusantara", price: 1850000, unit: "orang", emoji: "🏙️", icon: "landmark", g: ["#0a1d37", "#194780"], img: "img/pkg-jakarta-bandung.webp" },
  { id: "pahawang-1d", name: "1D Wisata Bahari & Snorkeling Pulau Pahawang Lampung", country: "Lampung", dest: "Pulau Pahawang", days: 1, nights: 0, cat: "lampung", price: 275000, unit: "orang", emoji: "🏝️", icon: "island", g: ["#0a1d37", "#194780"], img: "img/pkg-pahawang.webp" },
  { id: "yogya-solo-4d2n", name: "4D2N Yogyakarta - Solo (Borobudur, Malioboro & Merapi)", country: "Jawa & Bali", dest: "Yogyakarta - Solo", days: 4, nights: 2, cat: "nusantara", price: 1750000, unit: "orang", emoji: "🏛️", icon: "landmark", g: ["#102542", "#265185"], img: "img/pkg-yogya.webp" },
  { id: "malang-bromo-5d3n", name: "5D3N Malang - Batu & Sunrise Gunung Bromo", country: "Jawa & Bali", dest: "Malang - Bromo", days: 5, nights: 3, cat: "nusantara", price: 2450000, unit: "orang", emoji: "🌋", icon: "forest", g: ["#0c2342", "#215391"], img: "img/pkg-malang-bromo.webp" },
  { id: "bogor-jkt-4d2n", name: "4D2N Bogor - Puncak - Jakarta (Taman Safari & Ancol)", country: "Jawa & Bali", dest: "Bogor - Jakarta", days: 4, nights: 2, cat: "nusantara", price: 1800000, unit: "orang", emoji: "🌿", icon: "forest", g: ["#081b36", "#174278"], img: "img/pkg-bogor.webp" },
  { id: "bali-6d4n", name: "6D4N Bali (Tanah Lot, Ubud, Pandawa & Nusa Penida)", country: "Jawa & Bali", dest: "Bali", days: 6, nights: 4, cat: "nusantara", price: 3250000, unit: "orang", emoji: "🌺", icon: "island", g: ["#0b213f", "#1d4d88"], img: "img/pkg-bali.webp" },
  { id: "kiluan-2d1n", name: "2D1N Tur Lumba-Lumba Teluk Kiluan & Laguna Gayau", country: "Lampung", dest: "Teluk Kiluan", days: 2, nights: 1, cat: "lampung", price: 690000, unit: "orang", emoji: "🐬", icon: "wave", g: ["#081b36", "#174278"], img: "img/pkg-kiluan.webp" },
  { id: "pahawang-2d1n", name: "2D1N Menginap Pulau Pahawang & Jelajah Tanjung Putus", country: "Lampung", dest: "Pulau Pahawang", days: 2, nights: 1, cat: "lampung", price: 780000, unit: "orang", emoji: "🌊", icon: "island", g: ["#0c2444", "#215391"], img: "img/pkg-pahawang.webp" },
  { id: "kunjungan-industri-4d2n", name: "4D2N Kunjungan Industri & Study Tour SMK / Kampus (Jakarta - Bandung)", country: "Jawa & Bali", dest: "Jakarta - Bandung", days: 4, nights: 2, cat: "private", price: 1750000, unit: "orang", emoji: "🎓", icon: "group", g: ["#0b1f3a", "#194378"], img: "img/hero-bandung.webp" },
  { id: "kkl-gathering-2d1n", name: "2D1N Studi Banding, KKL & Gathering Rombongan di Lampung", country: "Lampung", dest: "Bandar Lampung", days: 2, nights: 1, cat: "private", price: 14500000, unit: "paket", emoji: "🤝", icon: "group", g: ["#07162b", "#123562"], img: "img/pkg-kiluan.webp" },
  { id: "ziarah-4d2n", name: "4D2N Wisata Rohani & Ziarah Wali Nusantara (Jawa Tengah - Jogja)", country: "Jawa & Bali", dest: "Yogyakarta - Solo", days: 4, nights: 2, cat: "private", price: 1650000, unit: "orang", emoji: "🕌", icon: "landmark", g: ["#091d38", "#1b467a"], img: "img/pkg-yogya.webp" },
  { id: "bus-pariwisata-1d", name: "Sewa Bus Pariwisata Medium / Big Bus (PO Sumex 97)", country: "Lampung", dest: "Bandar Lampung", days: 1, nights: 0, cat: "transport", price: 3200000, unit: "hari", emoji: "🚌", icon: "bus", g: ["#071529", "#153a6b"], img: "bus-sumex.png" }
];

const PARTNERS = [
  { name: "SMK Negeri 1 Metro", role: "Instansi Pendidikan", img: "img/logo/SMKN 1 Metro.png", w: 239, h: 239 },
  { name: "SMK Negeri 3 Metro", role: "Instansi Pendidikan", img: "img/logo/SMKN 3 Metro.png", w: 512, h: 624 },
  { name: "SMK Negeri 1 Gedong Tataan", role: "Instansi Pendidikan", img: "img/logo/SMKN 1 Gedong Tataan.png", w: 320, h: 256 },
  { name: "SMK Negeri 3 Terbanggi Besar", role: "Instansi Pendidikan", img: "img/logo/SMKN 3 Terbanggi Besar.png", w: 1043, h: 1019 },
  { name: "Pascasarjana UM Metro", role: "Instansi Pendidikan", img: "img/logo/PASCASARJANA UM Metro.png", w: 768, h: 762 },
  { name: "STAI Darussalam Lampung", role: "Instansi Pendidikan", img: "img/logo/STAI Darussalam.png", w: 84, h: 84 },
  { name: "HIMA Hukum Perdata Unila", role: "Komunitas", img: "img/logo/HIMA Hukum Perdata Unila.png", w: 447, h: 447 }
];

const GALLERY = [
  { tag: "Wisata Bahari", title: "Wisata Bahari Rombongan Pahawang", loc: "Pulau Pahawang, Lampung", desc: "Kegiatan jelajah pulau dan snorkeling bersama pemandu laut serta pelampung keselamatan.", icon: "island", g: ["#081b36", "#1a4882"], img: "img/gal-pahawang.webp", wide: true },
  { tag: "Kunjungan Industri", title: "Kunjungan Industri Pelajar & Instansi", loc: "Jakarta - Bandung", desc: "Pendampingan kunjungan SMK dan perguruan tinggi ke mitra industri dan perusahaan.", icon: "briefcase", g: ["#0a2040", "#1e518f"], img: "img/srv-industri.webp" },
  { tag: "Study Tour", title: "Study Tour Pelajar Yogyakarta", loc: "Candi Prambanan, Yogyakarta", desc: "Perjalanan edukasi sejarah dan budaya untuk rombongan sekolah dengan pendampingan guide.", icon: "landmark", g: ["#0c2342", "#225388"], img: "img/gal-yogya.webp" },
  { tag: "Gathering", title: "Gathering Perusahaan & Keluarga", loc: "Pantai Pesawaran, Lampung", desc: "Acara kebersamaan kantor, instansi, dan keluarga besar dengan susunan kegiatan santai.", icon: "group", g: ["#081b36", "#1a4882"], img: "img/gal-gathering.webp" },
  { tag: "Studi Banding", title: "Studi Banding & Field Trip Kampus", loc: "Yogyakarta - Bandung", desc: "Program belajar luar kelas terorganisir untuk sekolah, kampus, dan lembaga pendidikan.", icon: "group", g: ["#0c2342", "#225388"], img: "img/srv-kkl.webp" },
  { tag: "Tur Nusantara", title: "Rombongan Tur Pegunungan Nusantara", loc: "Malang - Bromo - Dieng", desc: "Perjalanan rombongan keluarga, komunitas, dan instansi menuju destinasi unggulan Nusantara.", icon: "forest", g: ["#07172e", "#174175"], img: "img/gal-nusantara.webp" },
  { tag: "Wisata Rohani", title: "Wisata Rohani & Ziarah Rombongan", loc: "Jawa Tengah - Yogyakarta", desc: "Kunjungan ziarah ke tempat ibadah dan lokasi spiritual dengan bimbingan pendamping perjalanan.", icon: "landmark", g: ["#091d38", "#1b467a"], img: "img/srv-ziarah.webp" },
  { tag: "Armada Bus", title: "Keberangkatan Armada PO Sumex 97", loc: "Lampung - Jawa - Bali", desc: "Armada bus pariwisata PO Sumex 97 (PT Sumatera Express Erasindo) untuk kenyamanan rombongan.", icon: "bus", g: ["#071529", "#153a6b"], img: "bus-sumex.png" }
];

const TESTI = [];

const FAQ = [
  { q: "Apakah peserta bisa dijemput di Kota Metro, Bandar Lampung, atau Bandara Radin Inten II?", a: "Bisa. Penjemputan dapat diatur di area Kota Metro, Bandar Lampung, Bandara Radin Inten II, Stasiun Tanjung Karang, maupun Pelabuhan Bakauheni sesuai kesepakatan paket." },
  { q: "Bagaimana jika cuaca laut memburuk saat jadwal wisata ke Pulau Pahawang atau Teluk Kiluan?", a: "Keselamatan peserta menjadi prioritas utama. Jika ada imbauan resmi penundaan berlayar karena gelombang tinggi, jadwal dapat digeser atau dialihkan ke rute wisata darat sesuai kesepakatan." },
  { q: "Berapa jumlah minimal peserta untuk memesan paket wisata?", a: "Untuk jadwal gabungan (open trip) akhir pekan bisa diikuti mulai dari 1-2 orang. Untuk perjalanan privat keluarga atau kantor, kuota dan kendaraan disesuaikan mulai dari 4 hingga lebih dari 100 peserta." },
  { q: "Bagaimana cara mengunci jadwal keberangkatan dan pembayaran uang muka?", a: "Setelah tanggal dan rincian paket disepakati melalui WhatsApp, jadwal dikunci dengan uang muka (DP) ke rekening resmi Puma Tour Lampung. Bukti konfirmasi tertulis langsung dikirim oleh admin." },
  { q: "Apakah paket snorkeling sudah termasuk alat dan dokumentasi bawah air?", a: "Untuk paket reguler Pulau Pahawang dan sekitarnya sudah termasuk perahu jelajah, pelampung keselamatan, kacamata snorkeling, pemandu laut, serta foto dokumentasi bawah air bersama." },
  { q: "Apakah bisa menyewa bus pariwisata saja tanpa paket wisata penuh?", a: "Bisa. PT Puma Star Jaya didukung penuh oleh PO Sumex 97 (PT Sumatera Express Erasindo). Anda dapat memilih kategori Transportasi & Armada atau langsung menghubungi admin via WhatsApp." }
];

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
  const c1 = Array.isArray(g) && g[0] ? g[0] : "#0a1d37";
  const c2 = Array.isArray(g) && g[1] ? g[1] : "#123562";
  return "linear-gradient(135deg, " + esc(c1) + " 0%, " + esc(c2) + " 100%)";
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Ikon garis relevan terhadap konteks wisata pesisir, budaya, dan transportasi */
function renderSvgIcon(kind, size = 34) {
  const s = Number(size) || 34;
  const paths = {
    island: "<circle cx=\"18\" cy=\"7\" r=\"3\"/><path d=\"M3 18c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0 3-.8 3-.8\"/><path d=\"M5 15l6-6 5 6Z\"/>",
    wave: "<path d=\"M2 13c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0\"/><path d=\"M2 18c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0\"/><path d=\"M14 7c2 0 4 1.5 4.5 3.5-2-.5-4 0-5.5 1.5\"/>",
    forest: "<path d=\"M12 3l6 8h-4l5 7H5l5-7H6l6-8Z\"/><path d=\"M12 18v3\"/>",
    landmark: "<path d=\"M4 20h16\"/><path d=\"M6 20v-7h12v7\"/><path d=\"M4 13l8-7 8 7\"/>",
    group: "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"16\" cy=\"9\" r=\"2.5\"/><path d=\"M3 19c0-3 2.7-5 6-5s6 2 6 5\"/><path d=\"M15 14.5c2.5.3 4.5 2 4.5 4.5\"/>",
    bus: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M3 11h18\"/><circle cx=\"7.5\" cy=\"18.5\" r=\"1.5\"/><circle cx=\"16.5\" cy=\"18.5\" r=\"1.5\"/>",
    briefcase: "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/><path d=\"M3 12h18\"/>",
    bed: "<path d=\"M3 18v-8\"/><path d=\"M3 14h18v4\"/><path d=\"M7 14v-3h5a3 3 0 0 1 3 3\"/><circle cx=\"7\" cy=\"9\" r=\"1.5\"/>",
    plane: "<path d=\"M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z\"/>"
  };
  const body = paths[kind] || paths.island;
  return "<svg width=\"" + s + "\" height=\"" + s + "\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" + body + "</svg>";
}

function durationLabel(days, nights) {
  if (days <= 1 && nights === 0) {
    return "1 hari";
  }
  if (nights > 0) {
    return days + " hari " + nights + " malam";
  }
  return days + " hari";
}

function matchesDuration(days, bucket) {
  if (!bucket || bucket === "all") {
    return true;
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
  cat: "all",
  country: "all",
  dest: "all",
  dur: "all"
};

function bindStaticWaLinks() {
  $$("[data-wa]").forEach((el) => {
    const msg = el.getAttribute("data-wa") || ("Halo " + CONFIG.brand + ", saya ingin bertanya tentang paket wisata.");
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

  const syncScroll = () => {
    topbar.classList.toggle("is-solid", window.scrollY > 40);
  };
  syncScroll();
  window.addEventListener("scroll", syncScroll, { passive: true });

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      topbar.classList.add("is-solid");
    } else {
      syncScroll();
    }
  });

  $$("a", menu).forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && menu.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener("click", (ev) => {
    if (menu.classList.contains("is-open") && !topbar.contains(ev.target)) {
      closeMenu();
    }
  });
}

function initHeroSlider() {
  const hero = $("#beranda");
  const slides = $$(".slide", hero);
  const dots = $$(".hero__dot", hero);
  if (!hero || slides.length === 0) {
    return;
  }

  let current = 0;
  let timerId = null;
  let pointerInside = false;

  const showSlide = (idx) => {
    current = (idx + slides.length) % slides.length;
    slides.forEach((sl, i) => {
      const active = i === current;
      sl.classList.toggle("is-active", active);
      sl.setAttribute("aria-hidden", active ? "false" : "true");
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });
  };

  const stopTimer = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    if (pointerInside || prefersReducedMotion()) {
      return;
    }
    timerId = window.setInterval(() => {
      showSlide(current + 1);
    }, 6000);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showSlide(i);
      startTimer();
    });

    dot.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
        ev.preventDefault();
        const nextIdx = ev.key === "ArrowRight" ? (i + 1) % dots.length : (i - 1 + dots.length) % dots.length;
        dots[nextIdx].focus();
        showSlide(nextIdx);
        startTimer();
      }
    });
  });

  hero.addEventListener("mouseenter", () => {
    pointerInside = true;
    stopTimer();
  });
  hero.addEventListener("mouseleave", () => {
    pointerInside = false;
    startTimer();
  });
  hero.addEventListener("focusin", () => {
    pointerInside = true;
    stopTimer();
  });
  hero.addEventListener("focusout", (ev) => {
    if (!hero.contains(ev.relatedTarget)) {
      pointerInside = false;
      startTimer();
    }
  });

  showSlide(0);
  startTimer();
}

function populateDestinations(selectedCountry) {
  const destSelect = $("#fDest");
  if (!destSelect) {
    return;
  }

  const filtered = selectedCountry === "all"
    ? PACKAGES
    : PACKAGES.filter((p) => p.country === selectedCountry);

  const uniqueDests = Array.from(new Set(filtered.map((p) => p.dest)));
  const opts = ["<option value=\"all\">Semua destinasi</option>"];
  uniqueDests.forEach((d) => {
    opts.push("<option value=\"" + esc(d) + "\">" + esc(d) + "</option>");
  });
  destSelect.innerHTML = opts.join("");
  destSelect.value = uniqueDests.includes(state.dest) ? state.dest : "all";
  state.dest = destSelect.value;
}

function initPackageSearchForm() {
  const countrySelect = $("#fCountry");
  const destSelect = $("#fDest");
  const durSelect = $("#fDur");
  const form = $("#pkgSearchForm");
  if (!countrySelect || !destSelect || !durSelect || !form) {
    return;
  }

  const countries = Array.from(new Set(PACKAGES.map((p) => p.country)));
  const countryOpts = ["<option value=\"all\">Semua wilayah</option>"];
  countries.forEach((c) => {
    countryOpts.push("<option value=\"" + esc(c) + "\">" + esc(c) + "</option>");
  });
  countrySelect.innerHTML = countryOpts.join("");
  populateDestinations("all");

  countrySelect.addEventListener("change", () => {
    state.dest = "all";
    populateDestinations(countrySelect.value);
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    state.cat = "all";
    state.country = countrySelect.value;
    state.dest = destSelect.value;
    state.dur = durSelect.value;
    renderPackages();
    scrollToSection("#paket");
  });
}

function applyCategoryFilter(catKey, shouldScroll) {
  state.cat = CAT_META[catKey] ? catKey : "all";
  state.country = "all";
  state.dest = "all";
  state.dur = "all";
  const countrySelect = $("#fCountry");
  const durSelect = $("#fDur");
  if (countrySelect) countrySelect.value = "all";
  populateDestinations("all");
  if (durSelect) durSelect.value = "all";
  renderPackages();
  if (shouldScroll) scrollToSection("#paket");
}

function resetAllFilters() {
  applyCategoryFilter("all", false);
}

const MAX_HOME_PACKAGES = 6;

function renderPackages() {
  const loadingBox = $("#pkgLoading");
  const grid = $("#pkgGrid");
  const moreBox = $("#pkgMore");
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
      if (state.country !== "all" && p.country !== state.country) {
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

    const visibleList = list.slice(0, MAX_HOME_PACKAGES);
    countEl.textContent = "Menampilkan " + visibleList.length + " dari " + list.length + " paket";

    if (list.length === 0) {
      grid.innerHTML = "";
      grid.hidden = true;
      if (moreBox) {
        moreBox.hidden = true;
      }
      emptyBox.hidden = false;

      const parts = [];
      if (state.cat !== "all" && CAT_META[state.cat]) {
        parts.push("kategori " + CAT_META[state.cat].label);
      }
      if (state.country !== "all") {
        parts.push("wilayah " + state.country);
      }
      if (state.dest !== "all") {
        parts.push("destinasi " + state.dest);
      }
      if (state.dur !== "all") {
        parts.push("durasi " + state.dur + " hari");
      }

      const criteriaText = parts.length > 0 ? parts.join(", ") : "kriteria yang dipilih";
      if (emptyDesc) {
        emptyDesc.textContent = "Belum ada paket reguler untuk " + criteriaText + ". Anda dapat menghapus filter atau meminta tim kami menyusun rute khusus.";
      }
      if (emptyWaBtn) {
        emptyWaBtn.setAttribute("href", waLink("Halo " + CONFIG.brand + ", saya mencari paket khusus untuk " + criteriaText + ". Mohon rekomendasinya."));
        emptyWaBtn.setAttribute("target", "_blank");
        emptyWaBtn.setAttribute("rel", "noopener noreferrer");
      }
      return;
    }

    emptyBox.hidden = true;
    grid.hidden = false;

    grid.innerHTML = visibleList.map((p) => {
      const catLabel = CAT_META[p.cat] ? CAT_META[p.cat].label : p.cat;
      const durText = durationLabel(p.days, p.nights);
      const waMsg = "Halo " + CONFIG.brand + ", saya ingin menanyakan detail paket \"" + p.name + "\" (" + durText + ").";
      const thumbMedia = p.img
        ? "<img class=\"card__img\" src=\"" + esc(p.img) + "\" alt=\"Suasana destinasi " + esc(p.name) + "\" width=\"800\" height=\"500\" loading=\"lazy\">"
        : "<span class=\"card__icon-wrap\" aria-hidden=\"true\">" + renderSvgIcon(p.icon || "island", 34) + "</span>";

      return (
        "<article class=\"card\">" +
          "<div class=\"card__thumb\" style=\"background:" + bg(p.g) + ";\">" +
            thumbMedia +
            "<div class=\"card__badges\">" +
              "<span class=\"card__badge\">" + esc(catLabel) + "</span>" +
              "<span class=\"card__badge card__badge--dur\">" + esc(durText) + "</span>" +
            "</div>" +
          "</div>" +
          "<div class=\"card__body\">" +
            "<p class=\"card__loc\">" + esc(p.dest) + " &middot; " + esc(p.country) + "</p>" +
            "<h3 class=\"card__title\">" + esc(p.name) + "</h3>" +
            "<div class=\"card__foot\">" +
              "<div>" +
                "<span class=\"card__price-label\">Mulai dari</span>" +
                "<strong class=\"card__price\">" + esc(rupiah(p.price)) + "</strong> " +
                "<span class=\"card__unit\">/ " + esc(p.unit) + "</span>" +
              "</div>" +
              "<a class=\"btn btn--navy btn--sm\" href=\"" + esc(waLink(waMsg)) + "\" target=\"_blank\" rel=\"noopener noreferrer\">Lihat Detail</a>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    if (moreBox) {
      moreBox.hidden = list.length <= MAX_HOME_PACKAGES;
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
    countEl.textContent = "Gagal memuat paket";
  }
}

function renderCategories() {
  const catGrid = $("#catGrid");
  if (!catGrid || !Array.isArray(SERVICES)) {
    return;
  }

  catGrid.innerHTML = SERVICES.map((srv) => {
    const cls = "cat-card" + (srv.wide ? " cat-card--wide" : "");
    const bgStyle = srv.img
      ? "background-image:url('" + esc(srv.img) + "');background-size:cover;background-position:center;"
      : "background:" + bg(srv.g) + ";";

    const inner =
      "<div class=\"cat-card__inner\">" +
        "<div class=\"cat-card__icon\">" + renderSvgIcon(srv.icon, 28) + "</div>" +
        "<h3 class=\"cat-card__title\">" + esc(srv.title) + "</h3>" +
        "<p class=\"cat-card__desc\">" + esc(srv.desc) + "</p>" +
        "<span class=\"cat-card__count\">" + esc(srv.cta) + "</span>" +
      "</div>";

    if (srv.waMsg) {
      return "<a class=\"" + cls + "\" href=\"" + esc(waLink(srv.waMsg)) + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"" + bgStyle + "\">" + inner + "</a>";
    }

    return "<button class=\"" + cls + "\" type=\"button\" data-cat-card=\"" + esc(srv.cat || "all") + "\" style=\"" + bgStyle + "\">" + inner + "</button>";
  }).join("");

  $$("[data-cat-card]", catGrid).forEach((btn) => {
    btn.addEventListener("click", () => {
      const catKey = btn.getAttribute("data-cat-card") || "all";
      applyCategoryShortcut(catKey);
    });
  });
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

function initCategoryJumps() {
  $$("[data-cat-jump]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      const key = el.getAttribute("data-cat-jump") || "all";
      applyCategoryShortcut(key);
    });
  });
}

function renderPartners() {
  const track = $("#partnersTrack");
  if (!track || !Array.isArray(PARTNERS) || PARTNERS.length === 0) {
    return;
  }

  const cardsHtml = PARTNERS.map((item) => {
    const media = item.img
      ? "<img src=\"" + esc(encodeURI(item.img)) + "\" alt=\"Logo " + esc(item.name) + "\" width=\"" + Number(item.w || 48) + "\" height=\"" + Number(item.h || 48) + "\">"
      : esc(item.abbr || "");

    return (
      "<div class=\"partner-card\">" +
        "<span class=\"partner-card__logo\">" + media + "</span>" +
        "<div class=\"partner-card__info\">" +
          "<strong class=\"partner-card__name\">" + esc(item.name) + "</strong>" +
          "<span class=\"partner-card__role\">" + esc(item.role) + "</span>" +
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

  const expandIcon = "<svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7\"/></svg>";

  grid.innerHTML = GALLERY.map((item, idx) => {
    const cls = "gal-item" + (item.wide ? " gal-item--wide" : "");
    const media = item.img
      ? "<img class=\"gal-item__img\" src=\"" + esc(item.img) + "\" alt=\"" + esc(item.title + " di " + item.loc) + "\" width=\"800\" height=\"600\" loading=\"lazy\">"
      : "<div class=\"gal-item__art\" aria-hidden=\"true\">" + renderSvgIcon(item.icon || "island", 46) + "</div>";

    return (
      "<button class=\"" + cls + "\" type=\"button\" data-gal-idx=\"" + idx + "\" aria-label=\"Perbesar foto " + esc(item.title) + "\">" +
        "<div class=\"gal-item__media\" style=\"background:" + bg(item.g) + ";\">" +
          media +
          "<span class=\"gal-item__badge\">" + esc(item.tag || "Dokumentasi") + "</span>" +
          "<span class=\"gal-item__zoom\" aria-hidden=\"true\">" + expandIcon + "</span>" +
        "</div>" +
        "<div class=\"gal-item__cap\">" +
          "<span class=\"gal-item__title\">" + esc(item.title) + "</span>" +
          "<span class=\"gal-item__loc\">" + esc(item.loc) + "</span>" +
        "</div>" +
      "</button>"
    );
  }).join("");

  const dlg = $("#galleryDialog");
  const dlgTag = $("#galDlgTag");
  const dlgTitle = $("#galDlgTitle");
  const dlgImg = $("#galDlgImg");
  const dlgLoc = $("#galDlgLoc");
  const dlgDesc = $("#galDlgDesc");
  const prevBtn = $("#galDlgPrev");
  const nextBtn = $("#galDlgNext");
  let activeIdx = 0;

  const updateDialog = (idx) => {
    activeIdx = (idx + GALLERY.length) % GALLERY.length;
    const item = GALLERY[activeIdx];
    if (!item) {
      return;
    }
    if (dlgTag) dlgTag.textContent = item.tag || "Dokumentasi";
    if (dlgTitle) dlgTitle.textContent = item.title;
    if (dlgImg) {
      dlgImg.src = item.img || "";
      dlgImg.alt = item.title + " di " + item.loc;
    }
    if (dlgLoc) dlgLoc.textContent = item.loc;
    if (dlgDesc) dlgDesc.textContent = item.desc || "";
  };

  $$("[data-gal-idx]", grid).forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-gal-idx") || 0);
      updateDialog(idx);
      if (dlg && typeof dlg.showModal === "function") {
        dlg.showModal();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => updateDialog(activeIdx - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => updateDialog(activeIdx + 1));
  }
  if (dlg) {
    dlg.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        updateDialog(activeIdx - 1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        updateDialog(activeIdx + 1);
      }
    });
  }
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
          "<span>" + esc(item.q) + "</span>" +
          "<span class=\"faq-item__plus\" aria-hidden=\"true\">" +
            "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>" +
          "</span>" +
        "</summary>" +
        "<p class=\"faq-item__ans\">" + esc(item.a) + "</p>" +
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

    if (!sender) {
      showMsg("Mohon isi nama atau instansi Anda terlebih dahulu.", false);
      nameEl.focus();
      return;
    }

    const lines = [
      "Halo " + CONFIG.brand + ", saya ingin berkonsultasi:",
      "- Nama / instansi: " + sender,
      "- Kebutuhan layanan: " + service
    ];
    if (note) {
      lines.push("- Detail peserta & tanggal: " + note);
    }
    lines.push("Mohon informasi jadwal dan estimasi biayanya.");

    showMsg("Pesan siap dikirim. Membuka percakapan WhatsApp...", true);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  });
}

function initStateButtons() {
  const resetBtn = $("#resetFilterBtn");
  const retryBtn = $("#retryPkgBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllFilters);
  }
  if (retryBtn) {
    retryBtn.addEventListener("click", renderPackages);
  }
}

function initFooterYear() {
  const y = $("#yearNow");
  if (y) {
    y.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  bindStaticWaLinks();
  initNavbar();
  initHeroSlider();
  initPackageSearchForm();
  renderPartners();
  renderPackages();
  renderCategories();
  initCategoryJumps();
  renderGallery();
  renderTestimonials();
  renderFaq();
  initDialogs();
  initContactForm();
  initStateButtons();
  initFooterYear();
});
