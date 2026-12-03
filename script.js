const CONFIG = {
  brand: "Watson Tour Lampung",
  waNumber: "6285809910767"
};

const CAT_META = {
  wisata: { label: "Wisata Lampung", desc: "Pulau Pahawang, Teluk Kiluan, dan pesisir Lampung", icon: "island", g: ["#111111", "#3f3f46"], img: "" },
  outbound: { label: "Outbound & Gathering", desc: "Outbound alam terbuka, team building, dan 70++ conceptual gathering", icon: "group", g: ["#18181b", "#3f3f46"], img: "" },
  boardgames: { label: "Board Games Event", desc: "1st Board Games Event Organizer di Lampung (Werewolf Game & fun games)", icon: "dice", g: ["#1f1f23", "#404040"], img: "" },
  nusantara: { label: "Tur Nusantara & B2B", desc: "Paket wisata Bandung, Yogyakarta, Malang - Bromo, dan Bali", icon: "landmark", g: ["#171717", "#404040"], img: "" }
};

const SERVICES = [
  {
    title: "Wisata Pulau Pahawang & Lampung",
    desc: "Wisata bahari Pulau Pahawang, Tanjung Putus, dan Teluk Kiluan lengkap dengan perahu jelajah, snorkeling, dan pemandu Watson Crew.",
    icon: "island",
    g: ["#111111", "#3f3f46"],
    img: "img/pkg-pahawang.webp",
    cat: "wisata",
    cta: "Lihat paket wisata"
  },
  {
    title: "Outbound & Team Building",
    desc: "Program outbound di alam terbuka Lampung untuk membangun komunikasi, kekompakan tim, dan suasana kerja yang segar.",
    icon: "forest",
    g: ["#18181b", "#3f3f46"],
    img: "img/pkg-bogor.webp",
    cat: "outbound",
    cta: "Lihat paket outbound"
  },
  {
    title: "70++ Conceptual Gathering",
    desc: "Event organizer untuk corporate gathering, family gathering, dan outing komunitas dengan konsep acara yang kreatif dan terstruktur.",
    icon: "group",
    g: ["#171717", "#404040"],
    img: "img/gal-gathering.webp",
    cat: "outbound",
    cta: "Lihat paket gathering"
  },
  {
    title: "Board Games & Werewolf Event",
    desc: "Pelopor event board games di Lampung—mulai dari Werewolf Game hingga sesi permainan interaktif bersama Game Master.",
    icon: "dice",
    g: ["#1f1f23", "#404040"],
    img: "img/srv-kkl.webp",
    cat: "boardgames",
    cta: "Cek board games event"
  },
  {
    title: "Tur Nusantara & B2B Travel",
    desc: "Perjalanan wisata domestik ke Bandung, Yogyakarta, Malang - Bromo, dan Bali lengkap dengan akomodasi serta kolaborasi B2B.",
    icon: "landmark",
    g: ["#18181b", "#404040"],
    img: "img/pkg-bali.webp",
    cat: "nusantara",
    cta: "Lihat tur Nusantara"
  },
  {
    title: "Custom Trip & Event Organizer",
    desc: "Susun itinerary, rundown acara, games, hingga kebutuhan rombongan sesuai jumlah peserta, tanggal, dan anggaran instansi Anda.",
    icon: "briefcase",
    g: ["#1f1f23", "#52525b"],
    img: "img/srv-industri.webp",
    waMsg: "Halo Watson Tour Lampung, saya ingin berkonsultasi konsep custom trip atau event organizer untuk rombongan kami.",
    cta: "Diskusi via WhatsApp"
  }
];

const PACKAGES = [
  { id: "pahawang-1d", name: "1D Wisata Bahari & Snorkeling Pulau Pahawang", country: "Lampung", dest: "Pulau Pahawang", days: 1, nights: 0, cat: "wisata", price: 275000, unit: "orang", icon: "island", g: ["#111111", "#3f3f46"], img: "img/pkg-pahawang.webp" },
  { id: "outbound-1d", name: "1D Outbound Alam Terbuka & Team Building Lampung", country: "Lampung", dest: "Bandar Lampung", days: 1, nights: 0, cat: "outbound", price: 225000, unit: "orang", icon: "forest", g: ["#18181b", "#404040"], img: "img/pkg-bogor.webp" },
  { id: "werewolf-event", name: "Werewolf Game & Board Games Event Session", country: "Lampung", dest: "Bandar Lampung", days: 1, nights: 0, cat: "boardgames", price: 1500000, unit: "sesi", icon: "dice", g: ["#171717", "#3f3f46"], img: "img/srv-kkl.webp" },
  { id: "gathering-2d1n", name: "2D1N Conceptual & Entertaining Corporate Gathering", country: "Lampung", dest: "Pesawaran", days: 2, nights: 1, cat: "outbound", price: 850000, unit: "orang", icon: "group", g: ["#111111", "#27272a"], img: "img/gal-gathering.webp" },
  { id: "pahawang-2d1n", name: "2D1N Menginap Pulau Pahawang & Tanjung Putus", country: "Lampung", dest: "Pulau Pahawang", days: 2, nights: 1, cat: "wisata", price: 780000, unit: "orang", icon: "island", g: ["#1f1f23", "#404040"], img: "img/gal-pahawang.webp" },
  { id: "kiluan-2d1n", name: "2D1N Tur Lumba-Lumba Teluk Kiluan & Laguna Gayau", country: "Lampung", dest: "Teluk Kiluan", days: 2, nights: 1, cat: "wisata", price: 690000, unit: "orang", icon: "wave", g: ["#18181b", "#3f3f46"], img: "img/pkg-kiluan.webp" },
  { id: "boardgames-gathering", name: "Board Games Night & Ice Breaking Kantor / Kampus", country: "Lampung", dest: "Bandar Lampung", days: 1, nights: 0, cat: "boardgames", price: 2500000, unit: "paket", icon: "dice", g: ["#171717", "#404040"], img: "img/srv-industri.webp" },
  { id: "jkt-bdg-4d2n", name: "4D2N Jakarta - Bandung (Lembang, Ciwidey & City Tour)", country: "Jawa & Bali", dest: "Jakarta - Bandung", days: 4, nights: 2, cat: "nusantara", price: 1850000, unit: "orang", icon: "landmark", g: ["#111111", "#3f3f46"], img: "img/pkg-jakarta-bandung.webp" },
  { id: "yogya-solo-4d2n", name: "4D2N Yogyakarta - Solo (Borobudur, Malioboro & Merapi)", country: "Jawa & Bali", dest: "Yogyakarta - Solo", days: 4, nights: 2, cat: "nusantara", price: 1750000, unit: "orang", icon: "landmark", g: ["#18181b", "#404040"], img: "img/pkg-yogya.webp" },
  { id: "malang-bromo-5d3n", name: "5D3N Malang - Batu & Sunrise Gunung Bromo", country: "Jawa & Bali", dest: "Malang - Bromo", days: 5, nights: 3, cat: "nusantara", price: 2450000, unit: "orang", icon: "forest", g: ["#171717", "#3f3f46"], img: "img/pkg-malang-bromo.webp" },
  { id: "bali-6d4n", name: "6D4N Bali (Tanah Lot, Ubud, Pandawa & Nusa Penida)", country: "Jawa & Bali", dest: "Bali", days: 6, nights: 4, cat: "nusantara", price: 3250000, unit: "orang", icon: "island", g: ["#1f1f23", "#404040"], img: "img/pkg-bali.webp" }
];

const PARTNERS = [
  { name: "70++ Gathering", role: "Conceptual & Entertaining", abbr: "70+" },
  { name: "1st Board Games EO", role: "Pelopor di Lampung", abbr: "BG" },
  { name: "Werewolf Game Event", role: "Interactive Team Play", abbr: "WW" },
  { name: "Outbound Alam Terbuka", role: "Team Building & Fun Games", abbr: "OB" },
  { name: "Pulau Pahawang Trip", role: "Wisata Bahari Lampung", abbr: "PH" },
  { name: "Prodi PW Polinela", role: "Kuliah Tamu Industri 2025", abbr: "PN" },
  { name: "Jakarta Travel Fair", role: "B2B Travel Showcase", abbr: "JF" }
];

const GALLERY = [
  { tag: "Wisata Bahari", title: "Trip Bahari Pulau Pahawang", loc: "Pulau Pahawang, Lampung", desc: "Kegiatan jelajah pulau dan snorkeling bersama pemandu laut serta dokumentasi Watson Crew.", icon: "island", g: ["#111111", "#3f3f46"], img: "img/gal-pahawang.webp" },
  { tag: "Gathering", title: "Conceptual & Entertaining Gathering", loc: "Pantai Pesawaran, Lampung", desc: "Acara kebersamaan perusahaan dan komunitas dengan konsep hiburan interaktif.", icon: "group", g: ["#18181b", "#404040"], img: "img/gal-gathering.webp" },
  { tag: "Board Games", title: "Werewolf Game & Board Games Session", loc: "Bandar Lampung", desc: "Sesi permainan Werewolf dan board games untuk mencairkan suasana tim dan komunitas.", icon: "dice", g: ["#171717", "#3f3f46"], img: "img/srv-kkl.webp" },
  { tag: "Outbound", title: "Outbound & Team Building Alam Terbuka", loc: "Hutan & Alam Terbuka Lampung", desc: "Aktivitas team building, fun games, dan tantangan kolaborasi di alam terbuka.", icon: "forest", g: ["#1f1f23", "#404040"], img: "img/pkg-bogor.webp" },
  { tag: "On Duty", title: "Pendampingan Watson Crew di Lapangan", loc: "Lampung & Sekitarnya", desc: "Koordinasi langsung tim Watson Crew mulai dari persiapan hingga akhir kegiatan.", icon: "briefcase", g: ["#18181b", "#404040"], img: "img/srv-industri.webp" },
  { tag: "B2B & Edukasi", title: "Jakarta Travel Fair & Kuliah Tamu Polinela", loc: "Jakarta & Bandar Lampung", desc: "Partisipasi jejaring B2B industri pariwisata dan kuliah tamu Prodi Perjalanan Wisata Polinela.", icon: "landmark", g: ["#171717", "#3f3f46"], img: "img/gal-yogya.webp" }
];

const TESTI = [];

const FAQ = [
  { q: "Layanan apa saja yang tersedia di Watson Tour Lampung?", a: "Watson Tour Lampung melayani paket wisata (Pulau Pahawang, Teluk Kiluan, hingga rute Nusantara), outbound & team building di alam terbuka, corporate/entertaining gathering (70++ portofolio acara), serta event board games seperti Werewolf Game." },
  { q: "Bagaimana konsep Event Board Games / Werewolf Game dari Watson Tour?", a: "Sebagai 1st Board Games Event Organizer di Lampung, kami menyediakan perlengkapan permainan, moderator/game master, dan skenario permainan (termasuk Werewolf Game) yang cocok untuk ice breaking kantor, komunitas, maupun acara kampus." },
  { q: "Apakah bisa membuat konsep gathering atau outbound khusus sesuai anggaran kantor?", a: "Bisa. Anda cukup menginformasikan perkiraan jumlah peserta, tanggal acara, lokasi pilihan (alam terbuka, pantai, atau indoor), serta kisaran anggaran agar tim Watson Crew menyusun konsep yang sesuai." },
  { q: "Bagaimana jika cuaca laut memburuk saat jadwal wisata ke Pulau Pahawang?", a: "Keselamatan peserta menjadi prioritas utama. Jika ada imbauan resmi penundaan berlayar karena gelombang tinggi, jadwal dapat dijadwalkan ulang atau dialihkan ke aktivitas darat/outbound sesuai kesepakatan bersama." },
  { q: "Di mana lokasi kantor dan jam operasional admin Watson Tour Lampung?", a: "Kantor kami beralamat di Jl. Perintis Kemerdekaan No. 21, Tj. Gading, Kec. Kedamaian, Kota Bandar Lampung, Lampung 35228. Admin melayani konsultasi setiap hari pukul 09.00-17.00 WIB melalui WhatsApp +62 858-0991-0767." },
  { q: "Bagaimana cara memesan atau mengunci tanggal kegiatan?", a: "Setelah konsep acara atau paket wisata dan rincian biaya disepakati lewat WhatsApp, jadwal dikunci dengan pembayaran uang muka (DP) ke rekening resmi yang dikonfirmasi admin Watson Tour Lampung." }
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
    const msg = el.getAttribute("data-wa") || ("Halo " + CONFIG.brand + ", saya ingin bertanya tentang paket wisata dan outbound.");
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
  const prevBtn = $("#heroPrev");
  const nextBtn = $("#heroNext");
  const counterEl = $("#heroCounter");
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
    if (counterEl) {
      counterEl.textContent = (current + 1) + " / " + slides.length;
    }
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

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(current - 1);
      startTimer();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(current + 1);
      startTimer();
    });
  }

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

  $$("[data-chip-cat]").forEach((chip) => {
    const active = chip.getAttribute("data-chip-cat") === state.cat;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", active ? "true" : "false");
  });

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

  $$("[data-chip-cat]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const catKey = chip.getAttribute("data-chip-cat") || "all";
      applyCategoryFilter(catKey, true);
    });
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

const MAX_HOME_PACKAGES = 6;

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
      if (state.dest !== "all") {
        parts.push("destinasi " + state.dest);
      }
      if (state.dur !== "all") {
        const durTextMap = { "1": "1 hari / sesi", "2": "2 hari" };
        parts.push("durasi " + (durTextMap[state.dur] || (state.dur + " hari")));
      }

      const criteriaText = parts.length > 0 ? parts.join(", ") : "kriteria yang dipilih";
      if (emptyDesc) {
        emptyDesc.textContent = "Belum ada paket reguler untuk " + criteriaText + ". Anda dapat menghapus filter atau meminta Watson Crew menyusun konsep khusus.";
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
        ? "<img class=\"card__img\" src=\"" + esc(p.img) + "\" alt=\"Suasana kegiatan " + esc(p.name) + "\" width=\"800\" height=\"500\" loading=\"lazy\">"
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
      if (toggleBtn) {
        toggleBtn.textContent = state.showAll ? "Tampilkan Lebih Sedikit" : "Lihat Semua Paket (" + list.length + ")";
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
        "<span class=\"cat-card__count\">" + esc(srv.cta) + " <span aria-hidden=\"true\">&rarr;</span></span>" +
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

  const buildGalCard = (item, idx, isClone) => {
    const num = String(idx + 1).padStart(2, "0");
    const media = item.img
      ? "<img class=\"gal-item__img\" src=\"" + esc(item.img) + "\" alt=\"" + (isClone ? "" : esc(item.title + " di " + item.loc)) + "\" width=\"800\" height=\"600\" loading=\"lazy\">"
      : "<div class=\"gal-item__art\" aria-hidden=\"true\">" + renderSvgIcon(item.icon || "island", 46) + "</div>";
    const tabAttr = isClone ? " tabindex=\"-1\"" : "";
    const ariaAttr = isClone ? "" : " aria-label=\"Perbesar foto " + esc(item.title) + "\"";

    return (
      "<button class=\"gal-item\" type=\"button\" data-gal-idx=\"" + idx + "\"" + tabAttr + ariaAttr + ">" +
        "<div class=\"gal-item__media\" style=\"background:" + bg(item.g) + ";\">" +
          media +
          "<span class=\"gal-item__zoom\" aria-hidden=\"true\">" + expandIcon + "</span>" +
        "</div>" +
        "<div class=\"gal-item__cap\">" +
          "<div class=\"gal-item__meta\">" +
            "<span class=\"gal-item__tag\">" + esc(num + " — " + (item.tag || "Dokumentasi")) + "</span>" +
            "<span class=\"gal-item__loc\">" + esc(item.loc) + "</span>" +
          "</div>" +
          "<span class=\"gal-item__title\">" + esc(item.title) + "</span>" +
        "</div>" +
      "</button>"
    );
  };

  const leftCol = GALLERY.map((item, idx) => ({ item, idx })).filter((entry) => entry.idx % 2 === 0);
  const rightCol = GALLERY.map((item, idx) => ({ item, idx })).filter((entry) => entry.idx % 2 === 1);

  const renderCol = (entries, dirClass) => {
    const primaryHtml = entries.map((e) => buildGalCard(e.item, e.idx, false)).join("");
    const cloneHtml = entries.map((e) => buildGalCard(e.item, e.idx, true)).join("");
    return (
      "<div class=\"gal-col " + dirClass + "\">" +
        "<div class=\"gal-track\">" +
          "<div class=\"gal-group\">" + primaryHtml + "</div>" +
          "<div class=\"gal-group\" aria-hidden=\"true\">" + cloneHtml + "</div>" +
        "</div>" +
      "</div>"
    );
  };

  grid.innerHTML = renderCol(leftCol, "gal-col--up") + renderCol(rightCol, "gal-col--down");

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
      showMsg("Mohon isi nama, instansi, atau komunitas Anda terlebih dahulu.", false);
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
    lines.push("Mohon informasi konsep, jadwal, dan estimasi biayanya.");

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
