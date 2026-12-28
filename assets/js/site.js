// 1. The river: it runs through marker points in the page (<i class="lotse">), the ship follows the reader, the board counts the kilometres
(() => {
  const haupt = document.querySelector('main');
  const lauf = document.getElementById('lauf');
  if (!lauf) return;                                      // no river on the Palau pages
  const schiff = document.getElementById('schiff');
  const tafel = document.querySelector('[data-km]');
  const ort = document.querySelector('[data-ort]');
  const umwege = [...document.querySelectorAll('[data-umweg]')];
  const EMMERICH = 852, BONN = 655;
  const orte = [[852, 'Emmerich'], [837, 'Rees'], [814, 'Wesel'], [781, 'Duisburg'], [744, 'Düsseldorf'], [688, 'Köln'], [655, 'Bonn']];
  let punkte = [], bisBonn = 1, hafen = 1e9, winkel = 90, richtung = 1, zuletzt = scrollY, laeuft = false;

  // Draw the river through the marker points
  function zeichne() {
    const m = haupt.getBoundingClientRect();
    const roh = [...document.querySelectorAll('.lotse')].map((el) => { const r = el.getBoundingClientRect(); return [r.left - m.left, r.top - m.top]; }).sort((a, b) => a[1] - b[1]);
    const breit = m.width > 760, e = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;   // e: the page is larger on large monitors
    const bild = document.querySelector('.auftakt figure');
    if (breit && bild) {                                  // start page: the river flows out from under the photo
      const foto = bild.getBoundingClientRect();
      roh.unshift([roh[0][0], Math.min(roh[0][1] - 30 * e, foto.bottom - m.top - 60 * e)]);
    }
    const p = [roh[0]];
    for (let i = 1; i < roh.length; i++) {
      const [x0, y0] = roh[i - 1], [x1, y1] = roh[i];
      if (Math.abs(x1 - x0) < 30 * e) {                   // along a bank: a few gentle bends
        const n = Math.max(1, Math.round((y1 - y0) / ((breit ? 300 : 260) * e)));
        for (let k = 1; k < n; k++) p.push([x0 + (k % 2 ? 1 : -1) * (breit ? 20 : 4) * e, y0 + (y1 - y0) * k / n]);
      }
      p.push([x1, y1]);
    }
    let d = `M${p[0][0]} ${p[0][1]}`;
    for (let i = 1; i < p.length; i++) { const [x0, y0] = p[i - 1], [x1, y1] = p[i], h = (y1 - y0) * (Math.abs(x1 - x0) > 60 * e ? .92 : .5); d += ` C${x0} ${y0 + h} ${x1} ${y1 - h} ${x1} ${y1}`; }
    lauf.setAttribute('d', d);
    const L = lauf.getTotalLength(), N = 500; punkte = [];
    for (let i = 0; i <= N; i++) { const q = lauf.getPointAtLength(L * i / N); punkte.push([q.x, q.y]); }
    const ich = document.getElementById('ueber-mich');     // Bonn is reached at "Über mich", on the other pages at the end of the text
    bisBonn = ich ? ich.offsetTop + ich.offsetHeight * .45 : document.documentElement.scrollHeight - innerHeight * .5;
    const strom = parseFloat(getComputedStyle(lauf).strokeWidth);
    schiff.dataset.gross = Math.max(.7, Math.min(1, strom / 100), strom / 116);
    document.querySelectorAll('.flussname').forEach((t) => t.setAttribute('dy', -strom * .29));
    hafen = document.querySelector('.muendung').offsetTop - (breit ? 54 : 42) * e;
    fahre();
  }

  // Move the ship and count the kilometres
  function fahre() {
    laeuft = false;
    const y = Math.min(scrollY - haupt.offsetTop + innerHeight * .58, hafen);
    if (scrollY !== zuletzt) { richtung = scrollY > zuletzt ? 1 : -1; zuletzt = scrollY; }
    let i = punkte.findIndex((q) => q[1] >= y);
    if (i < 1) i = y < punkte[0][1] ? 1 : punkte.length - 1;
    const a = punkte[i - 1], b = punkte[i];
    const ziel = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + (richtung < 0 ? 180 : 0);
    winkel += (((ziel - winkel) % 360 + 540) % 360 - 180) * .25;
    schiff.removeAttribute('visibility');
    schiff.setAttribute('transform', `translate(${b[0]} ${b[1]}) rotate(${winkel}) scale(${schiff.dataset.gross})`);

    const mitte = scrollY - haupt.offsetTop + innerHeight * .5;
    const anteil = Math.min(1, Math.max(0, scrollY / Math.max(1, bisBonn - innerHeight * .5)));
    const km = Math.round(EMMERICH - (EMMERICH - BONN) * anteil);
    const umweg = umwege.find((s) => mitte > s.offsetTop && mitte < s.offsetTop + s.offsetHeight);
    tafel.textContent = umweg ? umweg.dataset.umweg : km;
    tafel.classList.toggle('wort', !!umweg);
    ort.textContent = umweg ? umweg.dataset.notiz : orte.reduce((n, o) => Math.abs(o[0] - km) < Math.abs(n[0] - km) ? o : n)[1];
    if (Math.abs((((ziel - winkel) % 360 + 540) % 360) - 180) > 1.5) anstossen();
  }
  const anstossen = () => { if (!laeuft) { laeuft = true; requestAnimationFrame(fahre); } };
  addEventListener('scroll', anstossen, { passive: true });
  new ResizeObserver(zeichne).observe(haupt);
  document.fonts.ready.then(zeichne);
})();

// 2. Menu
(() => {
  // The page leaves exactly as much room at the bottom as the phone menu needs
  const menue = document.querySelector('.menue');
  const platz = () => document.documentElement.style.setProperty('--unten', getComputedStyle(menue).position === 'fixed' ? menue.offsetHeight + 'px' : '0px');
  new ResizeObserver(platz).observe(menue); addEventListener('resize', platz); platz();

  // Book panel in the menu
  const knopf = document.querySelector('[data-panel]'), regal = document.getElementById('regal');
  const zeige = (an) => { regal.hidden = !an; knopf.setAttribute('aria-expanded', String(an)); };
  knopf.addEventListener('click', (e) => { e.preventDefault(); zeige(regal.hidden); });
  regal.addEventListener('click', (e) => { if (e.target.closest('a')) zeige(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.leiste')) zeige(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !regal.hidden) { zeige(false); knopf.focus(); } });

  // Start page only: mark the current entry while scrolling
  if (document.getElementById('ueber-mich')) {
    const eintraege = { rheinkinder: 0, palau: 0, krimis: 0, geschichten: 1, 'ueber-mich': 2, blog: 3, kontakt: 4 };
    const links = [...document.querySelectorAll('.menue a')];
    const waechter = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((l, n) => n === eintraege[e.target.id] ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
    }), { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(eintraege).forEach((id) => waechter.observe(document.getElementById(id)));
  }
})();

// 3. YouTube video: nothing is loaded from Google until the visitor clicks
document.querySelectorAll('[data-video]').forEach((start) => {
  start.addEventListener('click', () => {
    const rahmen = document.createElement('iframe');
    rahmen.src = 'https://www.youtube-nocookie.com/embed/' + start.dataset.video + '?autoplay=1&rel=0';
    rahmen.title = start.getAttribute('aria-label');
    rahmen.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    start.replaceWith(rahmen);
  });
});

// 4. Galleries: click a picture to enlarge it, arrows or arrow keys to move on
const bilder = [...document.querySelectorAll('.galerie img')];
if (bilder.length && window.HTMLDialogElement) {
  const fenster = document.createElement('dialog');
  fenster.className = 'grossbild';
  fenster.innerHTML = '<img alt=""><button type="button" class="zurueck-pfeil" aria-label="Vorheriges Bild">‹</button><button type="button" class="weiter-pfeil" aria-label="Nächstes Bild">›</button><button type="button" class="schliessen" aria-label="Schließen">×</button>';
  document.body.append(fenster);
  const gross = fenster.querySelector('img');
  let nummer = 0;
  const zeige = (n) => {
    nummer = (n + bilder.length) % bilder.length;
    gross.src = bilder[nummer].src;
    gross.alt = bilder[nummer].alt;
  };
  bilder.forEach((bild, n) => {
    bild.tabIndex = 0;
    bild.setAttribute('role', 'button');
    const oeffne = () => { zeige(n); fenster.showModal(); };
    bild.addEventListener('click', oeffne);
    bild.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); oeffne(); }
    });
  });
  fenster.querySelector('.zurueck-pfeil').addEventListener('click', () => zeige(nummer - 1));
  fenster.querySelector('.weiter-pfeil').addEventListener('click', () => zeige(nummer + 1));
  fenster.addEventListener('click', (e) => { if (e.target === fenster || e.target.className === 'schliessen') fenster.close(); });
  fenster.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') zeige(nummer - 1);
    if (e.key === 'ArrowRight') zeige(nummer + 1);
  });
}

// 5. Bibliographie: a click on a book opens a card with its details, arrows lead along the shelf
(() => {
  const buecher = [...document.querySelectorAll('.reihe a')];
  if (!buecher.length || !window.HTMLDialogElement) return;     // without cards the links lead to the list at the end
  const liste = document.querySelector('.liste');
  if (!location.hash) liste.open = false;
  const karte = document.createElement('dialog');
  karte.className = 'karte';
  karte.setAttribute('aria-labelledby', 'karte-titel');
  karte.innerHTML = '<div class="auf"><div class="vorschaubild" aria-hidden="true"></div><div class="eintrag"></div></div><div class="leistchen"><button type="button">‹ Voriges</button><button type="button" class="zu" aria-label="Schließen" autofocus><span>×</span><b>Schließen</b></button><button type="button">Nächstes ›</button></div>';
  document.querySelector('main').append(karte);
  const bild = karte.querySelector('.vorschaubild'), text = karte.querySelector('.eintrag'), auf = karte.querySelector('.auf');
  const [zurueck, zu, vor] = karte.querySelectorAll('.leistchen button');
  let nummer = 0;

  function zeige(n) {
    nummer = (n + buecher.length) % buecher.length;
    const buch = buecher[nummer], eintrag = document.getElementById(buch.hash.slice(1));
    text.replaceChildren(...[...eintrag.children].map((e) => e.cloneNode(true)));
    text.querySelector('h3').id = 'karte-titel';
    // The picture: a real cover, an object, or a front drawn in the colours of the spine
    const kopie = document.createElement('div');
    const foto = buch.querySelector('img'), ding = buch.matches('.ding') && buch.querySelector('svg');
    if (foto) { kopie.className = 'umschlag'; kopie.append(foto.cloneNode()); }
    else if (ding) { kopie.className = 'brett'; kopie.append(ding.cloneNode(true)); }
    else {
      kopie.className = buch.matches('.kursiv') ? 'vorn kursiv' : 'vorn'; kopie.style.cssText = buch.style.cssText;
      const breite = Math.max(...buch.querySelector('.titel').innerHTML.split('<br>').map((z) => z.length));
      kopie.style.setProperty('--g', Math.min(1.7, 15.2 / breite));   // the longest line fills the front
      kopie.append(...[...buch.children].filter((e) => !e.matches('.jahr')).map((e) => e.cloneNode(true)));
      const jahr = buch.querySelector('.jahr');
      if (jahr) { const fuss = document.createElement('span'); fuss.className = 'fusszeile'; fuss.textContent = jahr.textContent; kopie.append(fuss); }
    }
    bild.replaceChildren(kopie);
    auf.scrollTop = 0;
  }
  buecher.forEach((buch, n) => {
    buch.setAttribute('aria-haspopup', 'dialog');
    buch.addEventListener('click', (e) => { e.preventDefault(); zeige(n); karte.showModal(); });
  });
  zu.addEventListener('click', () => karte.close());
  zurueck.addEventListener('click', () => zeige(nummer - 1));
  vor.addEventListener('click', () => zeige(nummer + 1));
  karte.addEventListener('click', (e) => { if (e.target === karte) karte.close(); });
  karte.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') zeige(nummer - 1);
    if (e.key === 'ArrowRight') zeige(nummer + 1);
  });
  karte.addEventListener('close', () => buecher[nummer].focus());
})();
