const CONFIG = {
  brand: "BarqiTour.id (Al Barqi Tour and Travel)",
  waNumber: "6285269374291"
};

const CAT_META = {
  edutrip: { label: "Educational Trip (Edutrip)", desc: "Perjalanan edukasi untuk sekolah, mahasiswa, kampus, dan instansi", icon: "landmark", g: ["#161412", "#452719"], img: "" },
  internasional: { label: "International Tour", desc: "Wisata luar negeri: Thailand, Malaysia, Singapura, Jepang, dan Turki", icon: "plane", g: ["#1c1917", "#572315"], img: "" },
  grouptrip: { label: "Group & Private Trip", desc: "Perjalanan rombongan instansi, komunitas, maupun keluarga privat", icon: "group", g: ["#161412", "#44403c"], img: "" },
  tiket: { label: "Ticketing, Hotel & Dokumen", desc: "Tiket promo, pemesanan hotel, paspor kolektif, dan pengurusan visa", icon: "briefcase", g: ["#1c1917", "#44403c"], img: "" }
};

const PACKAGES = [
  { id: "bangkok-5d", name: "5D Bangkok City & Institutional Tour (B. Lampung – JKT – BKK)", country: "Thailand", dest: "Bangkok, Thailand", days: 5, nights: 4, cat: "internasional", priceLabel: "Jadwal & Tarif", priceText: "Tanya Admin", icon: "plane", g: ["#161412", "#572315"], img: "img/srv-pesawat.webp" },
  { id: "edutrip-kampus", name: "Educational Trip (Edutrip) Sekolah, Kampus & Pascasarjana", country: "Domestik & Luar Negeri", dest: "Bangkok / Custom", days: 5, nights: 4, cat: "edutrip", priceLabel: "Penawaran Grup", priceText: "Sesuai Peserta", icon: "landmark", g: ["#1c1917", "#452719"], img: "img/srv-kkl.webp" },
  { id: "edutrip-instansi", name: "Kunjungan Instansi & Studi Banding Terkoordinasi", country: "Domestik & Luar Negeri", dest: "Jakarta / Luar Negeri", days: 3, nights: 2, cat: "edutrip", priceLabel: "Penawaran Grup", priceText: "Sesuai Peserta", icon: "briefcase", g: ["#161412", "#44403c"], img: "img/srv-industri.webp" },
  { id: "malaysia-singapura", name: "International Tour Malaysia & Singapura", country: "Asia Tenggara", dest: "Malaysia - Singapura", days: 4, nights: 3, cat: "internasional", priceLabel: "Jadwal & Tarif", priceText: "Tanya Admin", icon: "plane", g: ["#1c1917", "#572315"], img: "img/srv-voucher.png" },
  { id: "turki-tour", name: "International Tour Turki (Budaya, Sejarah & City Tour)", country: "Eurasia", dest: "Turki", days: 7, nights: 6, cat: "internasional", priceLabel: "Jadwal & Tarif", priceText: "Tanya Admin", icon: "landmark", g: ["#161412", "#572315"], img: "img/srv-ziarah.webp" },
  { id: "jepang-tour", name: "International Tour Jepang (City Tour & Destinasi Populer)", country: "Asia Timur", dest: "Jepang", days: 6, nights: 5, cat: "internasional", priceLabel: "Jadwal & Tarif", priceText: "Tanya Admin", icon: "plane", g: ["#161412", "#7c2d12"] },
  { id: "group-trip", name: "Group Trip Rombongan Instansi, Komunitas & Keluarga", country: "Domestik & Internasional", dest: "Custom Destinasi", days: 3, nights: 2, cat: "grouptrip", priceLabel: "Penawaran Grup", priceText: "Sesuai Rombongan", icon: "group", g: ["#1c1917", "#44403c"], img: "img/gal-gathering.webp" },
  { id: "private-trip", name: "Private Trip Fleksibel Keluarga & Rekan Kerja", country: "Domestik & Internasional", dest: "Custom Destinasi", days: 2, nights: 1, cat: "grouptrip", priceLabel: "Penawaran Privat", priceText: "Tanya Admin", icon: "island", g: ["#161412", "#452719"], img: "img/pkg-pahawang.webp" },
  { id: "ticketing-hotel", name: "Ticketing, Tiket Promo & Pemesanan Hotel", country: "Domestik & Internasional", dest: "Bandar Lampung / Global", days: 1, nights: 0, durLabel: "Fleksibel", cat: "tiket", priceLabel: "Info Tarif", priceText: "Cek Promo WA", icon: "bed", g: ["#1c1917", "#44403c"], img: "img/srv-voucher.png" },
  { id: "paspor-visa", name: "Fasilitasi Paspor Kolektif & Pengurusan Visa", country: "Dokumen Perjalanan", dest: "Bandar Lampung", days: 1, nights: 0, durLabel: "Fleksibel", cat: "tiket", priceLabel: "Mekanisme", priceText: "Konfirmasi Admin", icon: "briefcase", g: ["#1c1917", "#7c2d12"] }
];

const PARTNERS = [
  { name: "SD Islam Az Zahra", role: "Mitra Edutrip Sekolah", img: "img/partner/SD Islam Az Zahra.png" },
  { name: "SDIT Fitrah Insani", role: "Langkapura, Bandar Lampung", img: "img/partner/SDIT Fitrah Insani Langkapura.png" },
  { name: "Sekolah Darma Bangsa", role: "Mitra Edutrip Bandar Lampung", img: "img/partner/Sekolah Darma Bangsa.png" },
  { name: "SMAIT Permata Bunda", role: "Mitra Edutrip Sekolah", img: "img/partner/SMAIT Permata Bunda.png" },
  { name: "ASITA", role: "Asosiasi Travel Agen Indonesia", img: "img/partner/asita.png" },
  { name: "Lampung", role: "The Treasure of Sumatra", img: "img/partner/lampung.png" },
  { name: "Wonderful Indonesia", role: "Pesona Pariwisata Indonesia", img: "img/partner/wonderful.png" }
];

const GALLERY = [
  { tag: "Instansi & Sosialisasi", title: "Dokumentasi Kegiatan Instansi & Sosialisasi", loc: "Bandar Lampung & Sekitar", desc: "Cuplikan pendampingan agenda instansi dan sosialisasi program perjalanan bersama BarqiTour.id.", dur: "0:26", video: "video/1.mp4", poster: "img/vid-poster-1.jpg", g: ["#161412", "#452719"] },
  { tag: "Edutrip Sekolah", title: "Educational Trip Perpustakaan Nasional RI", loc: "Jakarta · Program Edutrip", desc: "Keseruan siswa-siswi dalam program wisata edukasi dan kunjungan Perpustakaan Nasional RI.", dur: "0:43", video: "video/2.mp4", poster: "img/vid-poster-2.jpg", g: ["#1c1917", "#572315"] },
  { tag: "International Tour", title: "Visiting & International Colloquium", loc: "Singapura · Agenda Akademik", desc: "Dokumentasi perjalanan internasional dan kolokium luar negeri dengan koordinasi Barqi Travel.", dur: "1:08", video: "video/3.mp4", poster: "img/vid-poster-3.jpg", g: ["#161412", "#44403c"] },
  { tag: "Tur Mancanegara", title: "Hallo Japan! Eksplorasi Wisata Jepang", loc: "Jepang · International Tour", desc: "Sorotan perjalanan wisata ke Jepang menggunakan transportasi kereta perkotaan bersama rombongan.", dur: "0:28", video: "video/4.mp4", poster: "img/vid-poster-4.jpg", g: ["#1c1917", "#7c2d12"] }
];

const PHOTO_GALLERY = [
  { tag: "Edutrip Sekolah", title: "Kunjungan Edukasi & Candi Prambanan", loc: "Yogyakarta", desc: "Kegiatan wisata edukasi pelajar mengunjungi situs sejarah dan budaya di Yogyakarta.", img: "img/gal-yogya.webp", g: ["#1c1917", "#452719"] },
  { tag: "Edutrip Kampus", title: "Kunjungan Kampus & Pascasarjana", loc: "Agenda Akademik", desc: "Program kunjungan kampus, studi banding mahasiswa, dan agenda pascasarjana.", img: "img/srv-kkl.webp", g: ["#161412", "#452719"] },
  { tag: "Kunjungan Instansi", title: "Kunjungan Industri & Studi Banding", loc: "Koordinasi Tour Leader", desc: "Pendampingan kunjungan instansi dan industri dengan jadwal terstruktur.", img: "img/srv-industri.webp", g: ["#1c1917", "#44403c"] },
  { tag: "Group Trip", title: "Gathering Rombongan & Komunitas", loc: "Keluarga & Rekan Kerja", desc: "Kebersamaan peserta group trip dan family gathering dalam suasana santai.", img: "img/gal-gathering.webp", g: ["#161412", "#44403c"] },
  { tag: "Wisata Bahari", title: "Eksplorasi Pulau Pahawang", loc: "Pesawaran, Lampung", desc: "Perjalanan wisata bahari menjelajahi perairan jernih dan pulau di Lampung.", img: "img/gal-pahawang.webp", g: ["#161412", "#452719"] },
  { tag: "Private Trip", title: "Eksplorasi Alam & Pegunungan", loc: "Nusantara", desc: "Perjalanan privat menikmati pemandangan pegunungan dan udara sejuk bersama rekan.", img: "img/gal-nusantara.webp", g: ["#1c1917", "#44403c"] },
  { tag: "Domestik Favorit", title: "Panorama Sunrise Gunung Bromo", loc: "Malang & Bromo", desc: "Keindahan matahari terbit dan lanskap kaldera Bromo untuk perjalanan rombongan maupun privat.", img: "img/pkg-malang-bromo.webp", g: ["#161412", "#572315"] },
  { tag: "Wisata Alam", title: "Hamparan Kebun Teh & Perbukitan", loc: "Bogor & Jawa Barat", desc: "Destinasi wisata alam bernuansa hijau untuk agenda outbound dan penyegaran tim.", img: "img/pkg-bogor.webp", g: ["#1c1917", "#44403c"] }
];

const TESTI = [];

const FAQ = [
  { q: "Layanan apa saja yang tersedia di BarqiTour.id (Al Barqi Tour and Travel)?", a: "BarqiTour.id melayani Educational Trip (Edutrip) untuk sekolah, mahasiswa, kampus, dan instansi; International Tour; Group Trip & Private Trip; ticketing dan pemesanan hotel; tiket promo; serta fasilitasi paspor kolektif dan pengurusan visa." },
  { q: "Destinasi International Tour apa saja yang tersedia?", a: "Destinasi luar negeri yang ditampilkan pada profil Barqi Travel meliputi Thailand (Bangkok), Malaysia, Singapura, Jepang, dan Turki. Silakan konfirmasi ketersediaan jadwal terbaru langsung kepada admin." },
  { q: "Bagaimana gambaran program Educational Trip (Edutrip) dari BarqiTour.id?", a: "Salah satu dokumen itinerary publik yang terkait dengan Barqi Tour and Travel adalah perjalanan 5 hari ke Thailand (rute Bandar Lampung – Jakarta – Bangkok – Jakarta – Bandar Lampung) untuk kegiatan instansi dan city tour ke Grand Palace, Wat Phra Kaew, Wat Pho, Asiatique, Chatuchak, MBK Center, dan Siam Paragon." },
  { q: "Apakah bisa membantu tiket promo, hotel, serta paspor kolektif dan visa?", a: "Ya, layanan tersebut tercantum dalam profil Barqi Travel. Untuk cakupan, persyaratan berkas, dan mekanisme pengurusan paspor kolektif maupun visa, tim kami akan menjelaskan detailnya saat konsultasi WhatsApp." },
  { q: "Di mana lokasi BarqiTour.id dan bagaimana cara menghubungi tim?", a: "BarqiTour.id berbasis di kawasan Rajabasa Raya, Bandar Lampung (alamat yang tercantum pada dokumen itinerary: Jl. H. Komarudin, Green Valley Blok A3, Rajabasa Raya, Bandar Lampung). Hubungi WhatsApp 0852-6937-4291 (+62 852-6937-4291) atau Instagram @albarqi_triv." },
  { q: "Mengapa harga paket ditampilkan sebagai konfirmasi admin?", a: "Ketersediaan paket, jadwal keberangkatan, dan tarif tiket/akomodasi dapat berubah sewaktu-waktu. Dengan mengonfirmasi jumlah peserta, rute, dan tanggal rencana melalui WhatsApp, Anda akan mendapatkan rincian penawaran terkini." }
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
  cat: "all",
  dest: "all",
  dur: "all",
  showAll: false
};

function bindStaticWaLinks() {
  $$("[data-wa]").forEach((el) => {
    const msg = el.getAttribute("data-wa") || ("Halo " + CONFIG.brand + ", saya ingin bertanya tentang paket wisata, edutrip, dan layanan perjalanan.");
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

function populateDestinations(selectedCat) {
  const destSelect = $("#fDest");
  if (!destSelect) {
    return;
  }

  const filtered = selectedCat === "all"
    ? PACKAGES
    : PACKAGES.filter((p) => p.cat === selectedCat);

  const uniqueDests = Array.from(new Set(filtered.map((p) => p.dest)));
  const opts = ["<option value=\"all\">Semua destinasi</option>"];
  uniqueDests.forEach((d) => {
    opts.push("<option value=\"" + esc(d) + "\">" + esc(d) + "</option>");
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

  const catOpts = ["<option value=\"all\">Semua layanan</option>"];
  Object.keys(CAT_META).forEach((key) => {
    catOpts.push("<option value=\"" + esc(key) + "\">" + esc(CAT_META[key].label) + "</option>");
  });
  catSelect.innerHTML = catOpts.join("");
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

    const visibleList = state.showAll ? list : list.slice(0, MAX_HOME_PACKAGES);
    countEl.textContent = "Menampilkan " + visibleList.length + " dari " + list.length + " program";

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
      if (state.dest !== "all") {
        parts.push("destinasi " + state.dest);
      }
      if (state.dur !== "all") {
        const durTextMap = { "1-2": "fleksibel / 1-2 hari", "3-4": "3-4 hari", "5+": "5 hari atau lebih" };
        parts.push("durasi " + (durTextMap[state.dur] || (state.dur + " hari")));
      }

      const criteriaText = parts.length > 0 ? parts.join(", ") : "kriteria yang dipilih";
      if (emptyDesc) {
        emptyDesc.textContent = "Belum ada program reguler untuk " + criteriaText + ". Anda dapat menghapus filter atau meminta tim BarqiTour.id menyusun rute khusus.";
      }
      if (emptyWaBtn) {
        emptyWaBtn.setAttribute("href", waLink("Halo " + CONFIG.brand + ", saya mencari program perjalanan untuk " + criteriaText + ". Mohon rekomendasinya."));
        emptyWaBtn.setAttribute("target", "_blank");
        emptyWaBtn.setAttribute("rel", "noopener noreferrer");
      }
      return;
    }

    emptyBox.hidden = true;
    grid.hidden = false;

    grid.innerHTML = visibleList.map((p) => {
      const catLabel = CAT_META[p.cat] ? CAT_META[p.cat].label : p.cat;
      const durText = p.durLabel || durationLabel(p.days, p.nights);
      const waMsg = "Halo " + CONFIG.brand + ", saya ingin menanyakan ketersediaan dan detail program \"" + p.name + "\" (" + durText + ").";
      const thumbMedia = p.img
        ? "<img class=\"card__img\" src=\"" + esc(p.img) + "\" alt=\"Ilustrasi program " + esc(p.name) + "\" width=\"800\" height=\"500\" loading=\"lazy\">"
        : "<span class=\"card__icon-wrap\" aria-hidden=\"true\">" + renderSvgIcon(p.icon || "island", 34) + "</span>";
      const priceBlock = p.priceText
        ? "<span class=\"card__price-label\">" + esc(p.priceLabel || "Penawaran") + "</span>" +
          "<strong class=\"card__price\">" + esc(p.priceText) + "</strong>"
        : "<span class=\"card__price-label\">Mulai dari</span>" +
          "<strong class=\"card__price\">" + esc(rupiah(p.price)) + "</strong> " +
          "<span class=\"card__unit\">/ " + esc(p.unit) + "</span>";

      return (
        "<article class=\"card\">" +
          "<div class=\"card__thumb\" style=\"background:" + bg(p.g) + ";\">" +
            thumbMedia +
          "</div>" +
          "<div class=\"card__body\">" +
            "<p class=\"card__loc\">" + esc(p.dest) + " &middot; " + esc(p.country) + "</p>" +
            "<h3 class=\"card__title\">" + esc(p.name) + "</h3>" +
            "<div class=\"card__badges\">" +
              "<span class=\"card__badge\">" + esc(catLabel) + "</span>" +
              "<span class=\"card__badge card__badge--dur\">" + esc(durText) + "</span>" +
            "</div>" +
            "<div class=\"card__foot\">" +
              "<div>" + priceBlock + "</div>" +
              "<a class=\"btn btn--navy btn--sm\" href=\"" + esc(waLink(waMsg)) + "\" target=\"_blank\" rel=\"noopener noreferrer\">Tanya Detail</a>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    if (moreBox) {
      moreBox.hidden = list.length <= MAX_HOME_PACKAGES;
      if (toggleBtn) {
        toggleBtn.textContent = state.showAll ? "Tampilkan Lebih Sedikit" : "Lihat Semua Program (" + list.length + ")";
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
    countEl.textContent = "Gagal memuat paket";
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

  const playIcon = "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M8 5.14v14l11-7-11-7z\"/></svg>";

  grid.innerHTML = GALLERY.map((item, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    return (
      "<button class=\"vid-card\" type=\"button\" data-gal-idx=\"" + idx + "\" aria-label=\"Putar video " + esc(item.title) + "\">" +
        "<div class=\"vid-card__media\" style=\"background:" + bg(item.g) + ";\">" +
          "<video class=\"vid-card__video\" poster=\"" + esc(item.poster || "") + "\" muted loop playsinline preload=\"none\">" +
            "<source src=\"" + esc(item.video) + "\" type=\"video/mp4\">" +
          "</video>" +
          "<div class=\"vid-card__top\">" +
            "<span class=\"gal-item__tag\">" + esc(num + " · " + (item.tag || "Video")) + "</span>" +
            "<span class=\"vid-card__dur\">" + esc(item.dur || "") + "</span>" +
          "</div>" +
          "<span class=\"vid-card__play\" aria-hidden=\"true\">" + playIcon + "</span>" +
        "</div>" +
        "<div class=\"vid-card__cap\">" +
          "<span class=\"gal-item__loc\">" + esc(item.loc) + "</span>" +
          "<span class=\"gal-item__title\">" + esc(item.title) + "</span>" +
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
    if (dlgTag) dlgTag.textContent = item.tag || "Dokumentasi Video";
    if (dlgTitle) dlgTitle.textContent = item.title;
    if (dlgVideo) {
      dlgVideo.pause();
      dlgVideo.poster = item.poster || "";
      dlgVideo.src = item.video || "";
      dlgVideo.load();
      dlgVideo.play().catch(() => {});
    }
    if (dlgLoc) dlgLoc.textContent = item.loc;
    if (dlgDesc) dlgDesc.textContent = item.desc || "";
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
    return (
      "<button class=\"photo-card\" type=\"button\" data-photo-idx=\"" + idx + "\" style=\"background:" + bg(item.g) + ";\" aria-label=\"Perbesar foto " + esc(item.title) + "\">" +
        "<img class=\"photo-card__img\" src=\"" + esc(item.img) + "\" alt=\"" + esc(item.title + " di " + item.loc) + "\" width=\"800\" height=\"600\" loading=\"lazy\">" +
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
    if (dlgTag) dlgTag.textContent = item.tag || "Dokumentasi Foto";
    if (dlgTitle) dlgTitle.textContent = item.title;
    if (dlgImg) {
      dlgImg.src = item.img || "";
      dlgImg.alt = item.title + " di " + item.loc;
    }
    if (dlgLoc) dlgLoc.textContent = item.loc;
    if (dlgDesc) dlgDesc.textContent = item.desc || "";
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
      showMsg("Mohon isi nama, instansi, atau komunitas Anda terlebih dahulu.", false);
      nameEl.focus();
      return;
    }

    const lines = [
      "Halo " + CONFIG.brand + ", saya ingin berkonsultasi:",
      "- Nama / instansi: " + sender
    ];
    if (service) {
      lines.push("- Kebutuhan layanan: " + service);
    }
    if (note) {
      lines.push("- Tujuan, peserta & tanggal: " + note);
    }
    lines.push("Mohon informasi ketersediaan jadwal, rute, dan penawaran biayanya.");

    showMsg("Pesan siap dikirim. Membuka percakapan WhatsApp...", true);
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

document.addEventListener("DOMContentLoaded", () => {
  bindStaticWaLinks();
  initNavbar();
  initHeroBgSlideshow();
  initPackageSearchForm();
  renderPartners();
  renderPackages();
  initCategoryJumps();
  initDestinationJumps();
  renderGallery();
  renderPhotoGallery();
  renderTestimonials();
  renderFaq();
  initDialogs();
  initContactForm();
  initStateButtons();
  initFooterYear();
});
