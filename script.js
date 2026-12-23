const MATERIALS = [
  { id: "cement", en: "Cement", hi: "सीमेंट", unit: "Per Bag", localImg: "images/cement.png", fallbackSvg: makeMaterialArt("cement") },
  { id: "sariya", en: "Steel Rods", hi: "सरिया", unit: "Per Kg", localImg: "images/sariya.png", fallbackSvg: makeMaterialArt("sariya") },
  { id: "balu", en: "Sand", hi: "बालू", unit: "Per Ton", localImg: "images/balu.png", fallbackSvg: makeMaterialArt("balu") },
  { id: "morang", en: "Coarse Sand", hi: "मोरंग", unit: "Per Ton", localImg: "images/morang.png", fallbackSvg: makeMaterialArt("morang") },
  { id: "gitti", en: "Gravel", hi: "गिट्टी", unit: "Per Ton", localImg: "images/gitti.jpg", fallbackSvg: makeMaterialArt("gitti") },
  { id: "eent", en: "Bricks", hi: "ईंट", unit: "Per 1000", localImg: "images/eent.jpg", fallbackSvg: makeMaterialArt("eent") }
];

const FEATURES = [
  { title: "Daily Rates (ताज़ा भाव)", desc: "Check updated market prices for Cement, Steel Rods, Sand, Coarse Sand, Gravel & Bricks district-wise.", img: makeFeatureArt("rates") },
  { title: "Verified Traders (भरोसेमंद दुकानदार)", desc: "Direct phone numbers of nearby material suppliers—no middlemen or hidden charges.", img: makeFeatureArt("traders") },
  { title: "One-Click Maps (सही लोकेशन)", desc: "Open any trader's shop directly on Google Maps in a single click.", img: makeFeatureArt("maps") },
  { title: "No Login (बिना लॉगिन)", desc: "100% free and open access—search materials and compare prices instantly.", img: makeFeatureArt("nologin") }
];

function svgUrl(svg) {
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 175">${svg}</svg>`);
}

function makeBrandLogoSvg() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="24" fill="#0b1f3a"/>
    <path d="M24 62 C24 38, 40 24, 60 24 C80 24, 96 38, 96 62 Z" fill="#f59e0b"/>
    <rect x="55" y="24" width="10" height="38" fill="#fef3c7"/>
    <rect x="18" y="62" width="84" height="11" rx="5" fill="#e2e8f0"/>
    <rect x="26" y="79" width="22" height="14" rx="2" fill="#cbd5e1"/>
    <rect x="51" y="79" width="22" height="14" rx="2" fill="#94a3b8"/>
    <rect x="76" y="79" width="20" height="14" rx="2" fill="#cbd5e1"/>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function makeMaterialArt(type) {
  const scenes = {
    cement: `<defs><linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient></defs>
      <rect width="320" height="175" fill="url(#cbg)"/>
      <rect x="72" y="102" width="176" height="44" rx="7" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
      <rect x="82" y="70" width="176" height="42" rx="7" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
      <rect x="94" y="38" width="176" height="42" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
      <rect x="132" y="47" width="100" height="24" rx="4" fill="#f59e0b"/>
      <text x="182" y="64" text-anchor="middle" fill="#0b1f3a" font-family="Arial,sans-serif" font-size="13" font-weight="900">CEMENT</text>`,
    sariya: `<rect width="320" height="175" fill="#0f172a"/>
      <g stroke="#cbd5e1" stroke-width="8" stroke-linecap="round">
        <line x1="36" y1="48" x2="284" y2="48"/><line x1="36" y1="74" x2="284" y2="74"/>
        <line x1="36" y1="100" x2="284" y2="100"/><line x1="36" y1="126" x2="284" y2="126"/>
      </g>
      <g stroke="#64748b" stroke-width="2" stroke-dasharray="8 8">
        <line x1="36" y1="48" x2="284" y2="48"/><line x1="36" y1="100" x2="284" y2="100"/>
      </g>
      <rect x="86" y="34" width="18" height="106" rx="5" fill="#f59e0b"/>
      <rect x="216" y="34" width="18" height="106" rx="5" fill="#f59e0b"/>`,
    balu: `<defs><linearGradient id="sbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>
      <rect width="320" height="175" fill="url(#sbg)"/>
      <rect x="0" y="138" width="320" height="37" fill="#c29b61"/>
      <path d="M24 144 Q160 24 296 144 Z" fill="#eab308"/>
      <path d="M68 144 Q168 62 262 144 Z" fill="#fde047" opacity=".75"/>`,
    morang: `<rect width="320" height="175" fill="#ffedd5"/>
      <rect x="0" y="138" width="320" height="37" fill="#9a3412"/>
      <path d="M22 144 Q158 28 298 144 Z" fill="#b45309"/>
      <g fill="#451a03">
        <circle cx="96" cy="118" r="5"/><circle cx="132" cy="96" r="6"/><circle cx="164" cy="78" r="5"/>
        <circle cx="198" cy="98" r="6"/><circle cx="232" cy="122" r="5"/><circle cx="146" cy="126" r="4"/>
      </g>`,
    gitti: `<rect width="320" height="175" fill="#e2e8f0"/>
      <rect x="0" y="138" width="320" height="37" fill="#64748b"/>
      <g fill="#334155" stroke="#0f172a" stroke-width="1.5">
        <polygon points="56,136 86,98 124,114 112,140"/><polygon points="112,134 156,64 204,88 188,138"/>
        <polygon points="190,136 228,88 268,112 252,140"/><polygon points="88,146 136,104 178,146"/>
      </g>`,
    eent: `<rect width="320" height="175" fill="#fee2e2"/>
      <rect x="0" y="142" width="320" height="33" fill="#fecaca"/>
      <g fill="#b91c1c" stroke="#7f1d1d" stroke-width="2">
        <rect x="52" y="108" width="68" height="34" rx="4"/><rect x="126" y="108" width="68" height="34" rx="4"/><rect x="200" y="108" width="68" height="34" rx="4"/>
        <rect x="88" y="70" width="68" height="34" rx="4"/><rect x="162" y="70" width="68" height="34" rx="4"/>
        <rect x="126" y="32" width="68" height="34" rx="4"/>
      </g>`
  };
  return svgUrl(scenes[type] || scenes.cement);
}

function makeFeatureArt(type) {
  const icons = {
    rates: `<rect width="320" height="175" fill="#fef3c7"/><path d="M174 28 L96 106 L154 106 L142 148 L224 72 L166 72 Z" fill="#d97706"/>`,
    traders: `<rect width="320" height="175" fill="#dbeafe"/><path d="M160 28 L236 58 V102 C236 134 204 152 160 162 C116 152 84 134 84 102 V58 Z" fill="#1d4ed8"/><path d="M128 104 L150 124 L196 76" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`,
    maps: `<rect width="320" height="175" fill="#dcfce7"/><path d="M160 26 C122 26 96 54 96 90 C96 128 160 160 160 160 C160 160 224 128 224 90 C224 54 198 26 160 26 Z" fill="#15803d"/><circle cx="160" cy="86" r="24" fill="#fff"/>`,
    nologin: `<rect width="320" height="175" fill="#f1f5f9"/><rect x="92" y="76" width="136" height="74" rx="14" fill="#0b1f3a"/><path d="M116 76 V56 A44 44 0 0 1 204 56" fill="none" stroke="#f59e0b" stroke-width="14" stroke-linecap="round"/>`
  };
  return svgUrl(icons[type] || icons.rates);
}

const DEFAULT_RATES = {
  "Ayodhya (अयोध्या)": { cement: "₹ 380 – ₹ 415", sariya: "₹ 58 – ₹ 62", balu: "₹ 1,400 – ₹ 1,550", morang: "₹ 1,300 – ₹ 1,450", gitti: "₹ 1,100 – ₹ 1,250", eent: "₹ 6,500 – ₹ 7,400", updated: "Today, 05:24 PM" },
  "Lucknow (लखनऊ)": { cement: "₹ 390 – ₹ 425", sariya: "₹ 59 – ₹ 63", balu: "₹ 1,480 – ₹ 1,620", morang: "₹ 1,380 – ₹ 1,520", gitti: "₹ 1,180 – ₹ 1,320", eent: "₹ 7,000 – ₹ 7,900", updated: "Today, 05:10 PM" }
};

const DEFAULT_TRADERS = [
  { name: "Shree Ram Building Material", district: "Ayodhya (अयोध्या)", address: "Naya Ghat Bypass", phone: "+919876511111", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ayodhya+Uttar+Pradesh" },
  { name: "Awadh Traders & Suppliers", district: "Ayodhya (अयोध्या)", address: "Faizabad Cantt Road", phone: "+919876522222", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Faizabad+Ayodhya" },
  { name: "Ganga Construction Hub", district: "Lucknow (लखनऊ)", address: "Transport Nagar", phone: "+919876533333", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lucknow+Uttar+Pradesh" }
];

const KEYS = { rates: "bm_rates_v3", traders: "bm_traders_v3", theme: "bm_theme_v3", loc: "bm_loc_v3" };
const cloneFallback = (fb) => JSON.parse(JSON.stringify(fb));
const readJson = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) || cloneFallback(fb); } catch { return cloneFallback(fb); } };
const writeJson = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const imgTag = (m, cls = "") =>
  `<img class="${cls}" src="${m.localImg}" alt="${m.en} ${m.hi}" onerror="this.onerror=null;this.src='${m.fallbackSvg}';" />`;

function initBrandLogos() {
  const logoSrc = makeBrandLogoSvg();
  ["brandLogoBox", "footerLogoBox"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = `<img src="${logoSrc}" alt="Builder Market Logo" />`;
  });
}

function renderFeatures() {
  const grid = document.getElementById("featuresGrid");
  if (!grid) return;
  grid.innerHTML = FEATURES.map((f) => `
    <div class="feature-card">
      <img class="feat-img" src="${f.img}" alt="${f.title}" />
      <h3>${f.title}</h3>
      <p class="muted">${f.desc}</p>
    </div>
  `).join("");
}

function getTradersForDistrict(district) {
  const all = readJson(KEYS.traders, DEFAULT_TRADERS);
  const local = all.filter(t => t.district === district);
  if (local.length) return local;

  const cleanName = district.split(" (")[0];
  const mapBase = "https://www.google.com/maps/search/?api=1&query=";
  return [
    { name: `${cleanName} Building Material Center`, district, address: `Main Market Road, ${cleanName}`, phone: "+919876500101", mapsUrl: `${mapBase}${encodeURIComponent(cleanName + " Building Material")}` },
    { name: `Shree Ganesh Traders & Hardware`, district, address: `Bypass Crossing, ${cleanName}`, phone: "+919876500202", mapsUrl: `${mapBase}${encodeURIComponent("Hardware and Cement Shop " + cleanName)}` },
    { name: `Jai Hind Cement & Sariya Depot`, district, address: `Station Road, ${cleanName}`, phone: "+919876500303", mapsUrl: `${mapBase}${encodeURIComponent("Cement Sariya Trader " + cleanName)}` }
  ];
}

function getShopRates(district, matId, shopIdx = 0) {
  const base = {
    cement: [380, 415],
    sariya: [58, 62],
    balu: [1400, 1550],
    morang: [1300, 1450],
    gitti: [1100, 1250],
    eent: [6500, 7400]
  };
  const savedRates = readJson(KEYS.rates, DEFAULT_RATES);
  if (shopIdx === 0 && savedRates[district] && savedRates[district][matId]) {
    return { price: savedRates[district][matId], updated: savedRates[district].updated || "Today" };
  }
  const shift = shopIdx === 1 ? 10 : shopIdx === 2 ? -5 : 0;
  const [lo, hi] = base[matId] || [100, 150];
  const step = matId === "sariya" ? (shift === 0 ? 0 : shift > 0 ? 2 : -1) : matId === "eent" ? shift * 15 : shift;
  return {
    price: `₹ ${(lo + step).toLocaleString("en-IN")} – ₹ ${(hi + step).toLocaleString("en-IN")}`,
    updated: "Today"
  };
}

function initTheme() {
  const saved = localStorage.getItem(KEYS.theme) || "light";
  document.documentElement.setAttribute("data-theme", saved);
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = saved === "dark" ? "☀️ Light" : "🌙 Dark";
}
function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem(KEYS.theme, next);
  initTheme();
}
function toggleNav() { document.getElementById("navLinks")?.classList.toggle("open"); }

function initMatDropdown() {
  const menu = document.getElementById("matMenu");
  if (!menu) return;
  menu.innerHTML = MATERIALS.map(m => `
    <button type="button" class="photo-option" onclick="pickMaterial('${m.id}')">
      ${imgTag(m)}<span><strong>${m.en} • ${m.hi}</strong></span>
    </button>
  `).join("");
  pickMaterial(MATERIALS[0].id, true);
}
function toggleMatMenu() { document.getElementById("matMenu")?.classList.toggle("open"); }
function pickMaterial(id, silent = false) {
  const m = MATERIALS.find(x => x.id === id) || MATERIALS[0];
  document.getElementById("matValue").value = m.id;
  document.getElementById("matSelectedView").innerHTML = `${imgTag(m, "mini-thumb")}<span>${m.en} • ${m.hi}</span>`;
  if (!silent) document.getElementById("matMenu")?.classList.remove("open");
}

function getAllDistricts() {
  const set = new Set(Object.keys(DEFAULT_RATES));
  if (typeof INDIA_STATES_DISTRICTS !== "undefined") {
    Object.values(INDIA_STATES_DISTRICTS).forEach(arr => arr.forEach(d => set.add(d)));
  }
  readJson(KEYS.traders, DEFAULT_TRADERS).forEach(t => set.add(t.district));
  return [...set];
}

function initLocations() {
  const cSel = document.getElementById("countrySel");
  if (!cSel || typeof WORLD_COUNTRIES === "undefined") return;
  const saved = readJson(KEYS.loc, { country: "India (भारत)", state: "Uttar Pradesh (उत्तर प्रदेश)", district: "Ayodhya (अयोध्या)" });
  const labels = WORLD_COUNTRIES.map(([en, hi]) => `${en} (${hi})`);
  cSel.innerHTML = labels.map(c => `<option value="${c}">${c}</option>`).join("");
  cSel.value = labels.includes(saved.country) ? saved.country : labels[0];
  onCountryChange(saved.state, saved.district);
}
function onCountryChange(prefState, prefDist) {
  const cSel = document.getElementById("countrySel");
  const sSel = document.getElementById("stateSel");
  const states = Object.keys(getStatesByCountry(cSel.value));
  sSel.innerHTML = states.map(s => `<option value="${s}">${s}</option>`).join("");
  sSel.value = states.includes(prefState) ? prefState : states[0];
  onStateChange(prefDist);
}
function onStateChange(prefDist) {
  const cSel = document.getElementById("countrySel");
  const sSel = document.getElementById("stateSel");
  const dSel = document.getElementById("districtSel");
  const dists = getStatesByCountry(cSel.value)[sSel.value] || ["Main City"];
  dSel.innerHTML = dists.map(d => `<option value="${d}">${d}</option>`).join("");
  dSel.value = dists.includes(prefDist) ? prefDist : dists[0];
  onDistrictChange();
}
function onDistrictChange() {
  const loc = { country: document.getElementById("countrySel").value, state: document.getElementById("stateSel").value, district: document.getElementById("districtSel").value };
  writeJson(KEYS.loc, loc);
  const top = document.getElementById("topLocText");
  if (top) top.textContent = `📍 ${loc.district}, ${loc.state}`;
  renderHomeRates(loc.district);
  renderHomeTraders(loc.district);
}

function searchMarket() {
  const matId = document.getElementById("matValue")?.value || "cement";
  const dist = document.getElementById("districtSel")?.value || "Ayodhya (अयोध्या)";
  const section = document.getElementById("searchResultsSection");
  if (!section) return;

  const mat = MATERIALS.find(m => m.id === matId) || MATERIALS[0];
  const localTraders = getTradersForDistrict(dist);

  document.getElementById("srHeading").textContent = `Nearby Traders in ${dist}`;
  document.getElementById("srSub").textContent = `Selected: ${mat.en} • ${mat.hi} — Click any trader to view all rates & location.`;

  const listEl = document.getElementById("srTradersList");
  listEl.innerHTML = localTraders.map((t, i) => `
    <button type="button" class="sr-trader-btn" data-idx="${i}" onclick="showTraderDetail(${i})">
      <span class="pill-ok">✓ Verified Trader</span>
      <strong>${t.name}</strong>
      <small>📍 ${t.address}</small>
      <span class="tap-hint">Click for all rates &amp; map →</span>
    </button>
  `).join("");

  window._activeSearchDistrict = dist;
  showTraderDetail(0);
  section.style.display = "block";
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showTraderDetail(idx) {
  const district = window._activeSearchDistrict || document.getElementById("districtSel")?.value || "Ayodhya (अयोध्या)";
  const localTraders = getTradersForDistrict(district);
  const t = localTraders[idx];
  if (!t) return;

  document.querySelectorAll(".sr-trader-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === idx);
  });

  document.getElementById("srDetailTitle").textContent = t.name;
  document.getElementById("srDetailDist").textContent = `District: ${t.district}`;
  document.getElementById("srDetailAddress").textContent = `Address: ${t.address}, ${t.district}`;
  document.getElementById("srDetailMapBox").innerHTML = `
    <a target="_blank" rel="noopener" href="${t.mapsUrl}">📍 ${t.name} — View on Google Maps →</a>
  `;
  document.getElementById("srCallBtn").href = `tel:${t.phone}`;
  document.getElementById("srCallBtn").textContent = `📞 Call ${t.phone}`;
  document.getElementById("srMapBtn").href = t.mapsUrl;

  const tbody = document.getElementById("srDetailRatesBody");
  tbody.innerHTML = MATERIALS.map(m => {
    const r = getShopRates(t.district, m.id, idx);
    return `<tr>
      <td><strong>${m.en}</strong> <span class="mat-hi">• ${m.hi}</span></td>
      <td><strong>${r.price}</strong></td>
      <td>${m.unit}</td>
      <td>${r.updated}</td>
    </tr>`;
  }).join("");

  document.getElementById("srDetailPanel").style.display = "grid";
}

function closeSearchResults() {
  const section = document.getElementById("searchResultsSection");
  if (section) section.style.display = "none";
}

window.searchMarket = searchMarket;
window.showTraderDetail = showTraderDetail;
window.closeSearchResults = closeSearchResults;

function getRateRow(district, matId) { return getShopRates(district, matId, 0); }
function renderHome() {
  const grid = document.getElementById("homeMatGrid");
  if (grid) grid.innerHTML = MATERIALS.map(m => `
    <article class="mat-card">
      <a href="rates.html?item=${m.id}">${imgTag(m)}</a>
      <div class="mat-body">
        <strong>${m.en}</strong>
        <span class="mat-hi">${m.hi}</span>
        <div class="mat-actions">
          <a class="btn-amber sm" href="rates.html?item=${m.id}">Rates</a>
          <a class="btn-navy sm" href="traders.html?item=${m.id}">Traders</a>
        </div>
      </div>
    </article>`).join("");
  renderFeatures();
  const loc = readJson(KEYS.loc, { district: "Ayodhya (अयोध्या)" });
  renderHomeRates(loc.district);
  renderHomeTraders(loc.district);
}
function renderHomeRates(district) {
  const sub = document.getElementById("homeRateLoc");
  const body = document.getElementById("homeRatesBody");
  if (!body) return;
  if (sub) sub.textContent = `District: ${district}`;
  body.innerHTML = MATERIALS.slice(0, 4).map(m => {
    const r = getRateRow(district, m.id);
    return `<tr><td><strong>${m.en}</strong> <span class="mat-hi">• ${m.hi}</span></td><td><strong>${r.price}</strong></td><td>${m.unit}</td><td>${r.updated}</td></tr>`;
  }).join("");
}
function renderHomeTraders(district) {
  const box = document.getElementById("homeQuickTraders");
  const mapBox = document.getElementById("homeMapBox");
  if (!box) return;
  const list = getTradersForDistrict(district).slice(0, 2);
  if (mapBox) mapBox.innerHTML = `<a target="_blank" rel="noopener" href="${list[0].mapsUrl}">📍 Open ${district} Traders on Google Maps →</a>`;
  box.innerHTML = list.map(t => `<div class="mini-trader"><strong>${t.name}</strong><small>${t.address}</small><div class="row-gap"><a class="btn-amber sm" href="tel:${t.phone}">Call</a><a class="btn-navy sm" target="_blank" rel="noopener" href="${t.mapsUrl}">Map Link →</a></div></div>`).join("");
}
function renderMaterialsPage() {
  const grid = document.getElementById("materialsPageGrid");
  if (!grid) return;
  grid.innerHTML = MATERIALS.map(m => `
    <article class="mat-card">
      ${imgTag(m)}
      <div class="mat-body">
        <strong>${m.en}</strong>
        <span class="mat-hi">${m.hi}</span>
        <small>${m.unit}</small>
        <div class="mat-actions">
          <a class="btn-amber sm" href="rates.html?item=${m.id}">Rates</a>
          <a class="btn-navy sm" href="traders.html?item=${m.id}">Traders</a>
        </div>
      </div>
    </article>`).join("");
}
function renderRatesPage() {
  const body = document.getElementById("ratesPageBody");
  if (!body) return;
  const dSel = document.getElementById("ratesDistrictFilter");
  const mSel = document.getElementById("ratesMaterialFilter");
  const dists = getAllDistricts();
  const params = new URLSearchParams(location.search);
  if (!dSel.options.length) {
    dSel.innerHTML = dists.map(d => `<option value="${d}">${d}</option>`).join("");
    dSel.value = dists.includes(params.get("district")) ? params.get("district") : "Ayodhya (अयोध्या)";
    mSel.innerHTML = `<option value="all">All Materials</option>` + MATERIALS.map(m => `<option value="${m.id}">${m.en} • ${m.hi}</option>`).join("");
    mSel.value = MATERIALS.some(m => m.id === params.get("item")) ? params.get("item") : "all";
  }
  const dist = dSel.value, mat = mSel.value;
  document.getElementById("ratesHeading").textContent = `Market Rates — ${dist}`;
  const list = mat === "all" ? MATERIALS : MATERIALS.filter(m => m.id === mat);
  body.innerHTML = list.map(m => { const r = getRateRow(dist, m.id); return `<tr><td><strong>${m.en}</strong> <span class="mat-hi">• ${m.hi}</span></td><td>${dist}</td><td><strong>${r.price}</strong></td><td>${m.unit}</td><td>${r.updated}</td></tr>`; }).join("");
}
function renderTradersPage() {
  const grid = document.getElementById("tradersPageGrid");
  if (!grid) return;
  const dSel = document.getElementById("traderDistrictFilter");
  const dists = getAllDistricts();
  const params = new URLSearchParams(location.search);
  if (!dSel.options.length) {
    dSel.innerHTML = `<option value="all">All Districts</option>` + dists.map(d => `<option value="${d}">${d}</option>`).join("");
    dSel.value = dists.includes(params.get("district")) ? params.get("district") : "all";
  }
  const sel = dSel.value;
  const traders = sel === "all" ? readJson(KEYS.traders, DEFAULT_TRADERS) : getTradersForDistrict(sel);
  grid.innerHTML = traders.map(t => `<article class="panel trader-card"><span class="pill-ok">✓ Verified Trader</span><h3>${t.name}</h3><p class="muted">📍 ${t.district} — ${t.address}</p><div class="row-gap mt-auto"><a class="btn-amber sm" href="tel:${t.phone}">Call ${t.phone}</a><a class="btn-navy sm" target="_blank" rel="noopener" href="${t.mapsUrl}">Google Maps →</a></div></article>`).join("");
}
document.addEventListener("click", (e) => { const dd = document.getElementById("matDropdown"); if (dd && !dd.contains(e.target)) document.getElementById("matMenu")?.classList.remove("open"); });
document.addEventListener("DOMContentLoaded", () => { initTheme(); initBrandLogos(); initMatDropdown(); initLocations(); renderHome(); renderMaterialsPage(); renderRatesPage(); renderTradersPage(); });
