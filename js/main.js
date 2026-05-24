/* ── Mobile nav ───────────────────────────────────────────── */
const toggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('mobile-nav');
if (toggle && mobileNav) {
  toggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

/* ── Active nav link ─────────────────────────────────────── */
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navbar__nav a, .navbar__mobile a').forEach(a => {
  if (a.getAttribute('href') === path) a.classList.add('active');
});

/* ── Category filter ─────────────────────────────────────── */
function initFilters(containerSel, cardSel, attr) {
  const container = document.querySelector(containerSel);
  if (!container) return;
  const btns  = container.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll(cardSel);
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      cards.forEach(card => {
        const show = cat === 'all' || card.dataset[attr] === cat;
        card.style.display = show ? '' : 'none';
      });
    });
  });
}
initFilters('.clubje-filters', '.card[data-cat]', 'cat');
initFilters('.act-filters', '.act-card[data-cat]', 'cat');

/* ── View toggle (kaarten ↔ kaart) ──────────────────────── */
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('[data-view-group]')?.dataset.viewGroup;
    document.querySelectorAll(`.view-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
    document.querySelectorAll(`.view-panel[data-group="${group}"]`).forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector(`.view-panel[data-group="${group}"][data-panel="${btn.dataset.panel}"]`)?.classList.add('active');
    if (btn.dataset.panel === 'map') window.dispatchEvent(new Event('resize'));
  });
});

/* ── Form tabs ───────────────────────────────────────────── */
document.querySelectorAll('.form-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const group = tab.closest('.form-tabs');
    group.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const panel = tab.dataset.panel;
    document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(panel)?.classList.add('active');
  });
});

/* ── Clubjes map ─────────────────────────────────────────── */
function initClubjesMap() {
  const el = document.getElementById('map-clubjes');
  if (!el || !window.L) return;
  const map = L.map('map-clubjes').setView([52.117, 4.277], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const cats = {
    sport:   { color: '#E07B39', label: 'Sport' },
    buiten:  { color: '#3D7A4F', label: 'Buiten' },
    sociaal: { color: '#3A6FA8', label: 'Sociaal' },
    cultuur: { color: '#7B5EA7', label: 'Cultuur' },
    lezen:   { color: '#C8A526', label: 'Lezen/Leren' },
  };
  function dot(color) {
    return L.divIcon({
      className: '',
      html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)"></div>`,
      iconSize: [16, 16], iconAnchor: [8, 8], popupAnchor: [0, -10]
    });
  }

  const markers = [
    { lat:52.1185, lng:4.2750, cat:'sociaal', name:'Schaakclub De Toren', loc:'Keizerstraat 12', time:'Elke donderdag 14:00' },
    { lat:52.1162, lng:4.2790, cat:'buiten',  name:'Wandelgroep Noord',  loc:'Badhuisstraat 3',  time:'Zaterdag 10:00' },
    { lat:52.1140, lng:4.2730, cat:'lezen',   name:'Leeskring Scheveningen', loc:'Bibliotheek', time:'Woensdag 19:00' },
    { lat:52.1195, lng:4.2810, cat:'sociaal', name:'Bingo Middag',       loc:'Wijkcentrum',     time:'Vrijdag 14:00' },
    { lat:52.1170, lng:4.2760, cat:'cultuur', name:'Schilderclub',       loc:'Goereestraat 5',  time:'Dinsdag 10:00' },
    { lat:52.1155, lng:4.2800, cat:'sport',   name:'Yoga in het Park',   loc:'Hertenkamp',      time:'Maandag 08:30' },
    { lat:52.1200, lng:4.2740, cat:'lezen',   name:'Computerclub Senioren', loc:'Kerkstraat 8', time:'Donderdag 10:00' },
    { lat:52.1178, lng:4.2830, cat:'buiten',  name:'Tuingroep Noord',    loc:'Moestuincomplex', time:'Zaterdag 09:00' },
  ];

  markers.forEach(m => {
    const c = cats[m.cat];
    L.marker([m.lat, m.lng], { icon: dot(c.color) })
      .addTo(map)
      .bindPopup(`<strong>${m.name}</strong><br><small>${m.loc}</small><br><small>${m.time}</small><br><a href="clubjes.html" style="color:#C2621B;font-weight:600">Meer info →</a>`);
  });
}

/* ── Atlas map ───────────────────────────────────────────── */
function initAtlasMap() {
  const el = document.getElementById('map-atlas');
  if (!el || !window.L) return;
  const map = L.map('map-atlas').setView([52.117, 4.277], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const types = {
    welzijn:     { color: '#E07B39' },
    ontspanning: { color: '#3A6FA8' },
    ontmoeting:  { color: '#3D7A4F' },
    zorg:        { color: '#DC2626' },
    huur:        { color: '#7B5EA7' },
  };
  function dot(color) {
    return L.divIcon({
      className: '',
      html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)"></div>`,
      iconSize: [16, 16], iconAnchor: [8, 8], popupAnchor: [0, -10]
    });
  }

  const locs = [
    { lat:52.1185, lng:4.2750, type:'welzijn',     name:'Wijkcentrum De Brug',        addr:'Keizerstraat 45' },
    { lat:52.1162, lng:4.2790, type:'ontspanning', name:'Bibliotheek Scheveningen',    addr:'Badhuisstraat 2' },
    { lat:52.1140, lng:4.2730, type:'zorg',        name:'Huisartsenpraktijk Schev.',   addr:'Goereestraat 10' },
    { lat:52.1195, lng:4.2810, type:'ontmoeting',  name:'Buurthuis Noord',             addr:'Kerkstraat 3' },
    { lat:52.1170, lng:4.2760, type:'ontspanning', name:'Hertenkamp',                  addr:'Westduinweg' },
    { lat:52.1155, lng:4.2800, type:'huur',        name:'Zaal De Meeuw (te huur)',     addr:'Zeekant 22' },
    { lat:52.1200, lng:4.2740, type:'welzijn',     name:'Ouderenhuis De Anjer',        addr:'Neptunusstraat 8' },
    { lat:52.1178, lng:4.2830, type:'zorg',        name:'Apotheek Noord',              addr:'Badhuisstraat 18' },
  ];

  locs.forEach(m => {
    const c = types[m.type];
    L.marker([m.lat, m.lng], { icon: dot(c.color) })
      .addTo(map)
      .bindPopup(`<strong>${m.name}</strong><br><small>${m.addr}</small><br><a href="buurtatlas.html" style="color:#C2621B;font-weight:600">Bekijk info →</a>`);
  });
}

/* ── Init maps when Leaflet ready ─────────────────────────── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { initClubjesMap(); initAtlasMap(); });
} else {
  initClubjesMap(); initAtlasMap();
}

/* ── Form submit feedback ────────────────────────────────── */
document.querySelectorAll('form[data-feedback]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = form.dataset.feedback;
    const btn = form.querySelector('[type=submit]');
    btn.textContent = 'Verstuurd!';
    btn.disabled = true;
    btn.style.background = '#3D7A4F';
    setTimeout(() => {
      btn.textContent = btn.dataset.original || 'Verstuur';
      btn.disabled = false;
      btn.style.background = '';
      form.reset();
    }, 3500);
  });
});
