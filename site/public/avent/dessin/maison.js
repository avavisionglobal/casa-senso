/* La Maison de l’Avent · maison aux volets dessinée : façade, volets, planche du jour, ciel. Source : site/proofs/avent-2026/a-maison.html */
(function () {
  const { DAYS, h } = Avent;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const s = (tag, attrs) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

  /* toit : consoles de bois sous l'avant-toit et glaçons, comme sur la bâtisse dessinée */
  const consoles = document.getElementById('consoles'), glacons = document.getElementById('glacons');
  [[44, 300, 500, 46], [956, 300, 500, 46]].forEach(([x0, y0, x1, y1]) => {
    const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    [.16, .38, .6, .8].forEach(t => {
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      consoles.append(s('rect', { x: x - 9, y: y - 2, width: 18, height: 22, fill: '#6B5A45', stroke: '#1E1A17', 'stroke-width': 2, transform: `rotate(${x0 < 500 ? ang + 90 - 90 : ang - 180} ${x} ${y})` }));
    });
  });
  [[6, 306, 500, 34], [994, 306, 500, 34]].forEach(([x0, y0, x1, y1]) => {
    for (let t = .04; t < .9; t += .045) {
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, l = 8 + ((t * 97) % 1) * 18;
      glacons.append(s('path', { d: `M${x - 3.5} ${y - 1} L${x + 3.5} ${y - 1} L${x} ${y + l} Z` }));
    }
  });

  const facade = document.getElementById('facade');
  const pignon = document.getElementById('pignon');
  const g = document.querySelector('.guirlande');
  for (let i = 0; i < 16; i++) g.append(h('span', { style: '--i:' + i }));

  const btns = {};
  function fenetre(d, cls) {
    const b = h('button', { class: 'fen ' + (cls || ''), 'data-n': d.n, role: 'listitem' },
      h('span', { class: 'fen__linteau' }),
      h('span', { class: 'fen__cadre' },
        h('span', { class: 'fen__lueur' }),
        h('span', { class: 'fen__vitre', style: 'background-image:url(' + d.img + ')' }),
        h('span', { class: 'fen__croix' }),
        h('span', { class: 'fen__tag' }, String(d.n))),
      h('span', { class: 'fen__volet g' }), h('span', { class: 'fen__volet d' }),
      h('span', { class: 'fen__num' }, String(d.n)),
      h('span', { class: 'fen__appui' }),
      h('span', { class: 'fen__jardin' }));
    b.addEventListener('click', () => clic(d.n));
    btns[d.n] = b;
    return b;
  }
  pignon.append(fenetre(DAYS[0], 'rond'));
  DAYS.slice(1, 23).forEach(d => facade.append(fenetre(d)));
  const porte = fenetre(DAYS[23], 'porte');
  porte.append(h('span', { class: 'porte__arc' }), h('span', { class: 'porte__cle' }),
    h('span', { class: 'couronne' }, h('i'), h('i'), h('i')), h('span', { class: 'poignee' }),
    h('span', { class: 'lanterne' }), h('span', { class: 'marches' }));
  facade.append(porte);

  /* ouvrir une fenêtre : volets, éclats de lumière, vague dans la guirlande, puis la planche */
  function animerOuverture(n) {
    const b = btns[n];
    b.classList.remove('nouveau'); b.classList.add('vu');
    const r = b.getBoundingClientRect();
    eclats(r.left + r.width / 2, r.top + r.height / 2);
    g.classList.remove('vague'); void g.offsetWidth; g.classList.add('vague');
  }
  function clic(n, opts) {
    const st = Avent.state(n), b = btns[n];
    if (st === 'ferme') { b.classList.remove('secoue'); void b.offsetWidth; b.classList.add('secoue'); return Avent.open(n); }
    if (st === 'nouveau') { animerOuverture(n); setTimeout(() => Avent.open(n, opts), Avent.reduced ? 0 : 900); return; }
    Avent.open(n, opts);
  }
  /* depuis le lien du jour ou le bouton « à la suite » : on amène la fenêtre à l'écran avant de l'ouvrir */
  function ouvrir(n, opts) {
    const b = btns[n]; if (!b) return;
    if (Avent.state(n) !== 'nouveau') return Avent.open(n, opts);
    const r = b.getBoundingClientRect();
    const visible = r.top > 60 && r.bottom < innerHeight - 60;
    if (!visible) b.scrollIntoView({ behavior: Avent.reduced ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => clic(n, opts), visible || Avent.reduced ? 0 : 700);
  }

  /* la planche du jour */
  const J = { sec: document.getElementById('jour'), img: document.getElementById('jour-img'), quand: document.getElementById('jour-quand'),
              titre: document.getElementById('jour-titre'), desc: document.getElementById('jour-desc'), btn: document.getElementById('jour-btn'),
              serie: document.getElementById('jour-serie'), serieTitre: document.getElementById('jour-serie-titre'), vignettes: document.getElementById('jour-vignettes') };
  let serieDe = 0;
  function renderSerie(d, visible) {
    J.serie.hidden = !visible;
    if (!visible || serieDe === d.n) return;
    serieDe = d.n;
    J.serieTitre.textContent = 'La série · ' + d.photos.length + ' photos';
    J.vignettes.replaceChildren(...d.vignettes.map((v, i) => {
      const b = h('button', { style: 'background-image:url(' + v + ')', 'aria-label': 'Voir la photo ' + (i + 1) + ' sur ' + d.photos.length });
      b.addEventListener('click', () => Avent.open(d.n, { photo: i }));
      return b;
    }));
  }
  const INSTA = 'https://www.instagram.com/casa_senso.ch/';
  function renderJour() {
    const t = Avent.today;
    J.sec.classList.toggle('avant', t === 0);
    if (t === 0) J.serie.hidden = true;
    if (t === 0) {
      J.img.src = '/avent/batisse-creme.png'; J.img.alt = '';
      J.quand.textContent = 'Ouverture le 1er décembre';
      J.titre.textContent = 'La première fenêtre s’ouvre bientôt';
      J.desc.textContent = 'Chaque matin, une planche de décoration pour préparer la maison aux fêtes. Suivez Laetitia sur Instagram pour ne pas manquer la première.';
      J.btn.textContent = 'Suivre @casa_senso.ch'; J.btn.href = INSTA; J.btn.target = '_blank'; J.btn.rel = 'noopener';
      return;
    }
    const d = DAYS[t - 1], st = Avent.state(t);
    J.btn.href = '#jour-' + t; J.btn.removeAttribute('target');
    if (!J.img.src.endsWith(d.img)) J.img.src = d.img;
    J.img.alt = st === 'vu' ? 'Planche du jour ' + t + ' : ' + d.titre : '';
    J.quand.textContent = 'Aujourd’hui · ' + Avent.fmtLong(d.date);
    J.sec.classList.toggle('ouvert', st === 'vu');
    if (st === 'nouveau') {
      J.titre.textContent = 'La planche du jour vous attend';
      J.desc.textContent = 'Les volets sont encore fermés. Ouvrez-les pour découvrir l’ambiance du ' + t + ' décembre.';
      J.btn.textContent = 'Ouvrir les volets';
    } else {
      J.titre.textContent = d.titre; J.desc.textContent = d.texte; J.btn.textContent = d.photos.length > 1 ? 'Voir la série en grand' : 'Revoir la planche';
    }
    renderSerie(d, st === 'vu' && d.photos.length > 1);
  }
  J.btn.addEventListener('click', e => {
    const t = Avent.today; if (t === 0) return;
    e.preventDefault();
    if (Avent.state(t) === 'nouveau') {
      J.sec.classList.add('ouvert');
      btns[t].classList.remove('nouveau'); btns[t].classList.add('vu');
      setTimeout(() => Avent.open(t), Avent.reduced ? 0 : 1100);
    } else Avent.open(t);
  });

  Avent.init({
    ouvrir,
    render() {
      renderJour();
      for (const d of DAYS) {
        const b = btns[d.n], st = Avent.state(d.n);
        b.classList.remove('ferme', 'nouveau', 'vu');
        b.classList.add(st);
        b.classList.toggle('est-aujourdhui', d.n === Avent.today);
        b.setAttribute('aria-label', 'Jour ' + d.n + (st === 'ferme' ? ', s’ouvre le ' + d.n + ' décembre' : ' : ' + d.titre + (st === 'nouveau' ? ', pas encore vue' : '')));
      }
      document.querySelector('.avd').classList.toggle('fete', Avent.today === 24 && !Avent.nonVus().length);
    },
  });

  /* ciel : quelques étoiles fixes et une neige rare, lente ; une fine poussière dorée à l'ouverture */
  const c = document.getElementById('ciel'), x = c.getContext('2d');
  let W, H, R, flocons = [], etoiles = [], parts = [];
  function taille() {
    R = Math.min(2, devicePixelRatio || 1);
    const z = c.getBoundingClientRect(); W = c.width = Math.round(z.width * R); H = c.height = Math.round(z.height * R);
    const petit = z.width < 700;
    flocons = Array.from({ length: petit ? 16 : 30 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.2 + .5) * R, v: Math.random() * .22 + .16, o: Math.random() * 7, a: Math.random() * .3 + .25 }));
    etoiles = Array.from({ length: petit ? 28 : 56 }, () => ({ x: Math.random() * W, y: Math.random() * H * .5, r: (Math.random() * .8 + .35) * R, a: Math.random() * .3 + .12 }));
  }
  taille(); addEventListener('resize', taille);
  function eclats(cx, cy) {
    if (Avent.reduced) return;
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, v = (Math.random() * 1.4 + .5) * R;
      const z = c.getBoundingClientRect();
      parts.push({ x: (cx - z.left) * R, y: (cy - z.top) * R, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .5 * R, l: 1, r: (Math.random() * 1.1 + .5) * R });
    }
  }
  function tick() {
    x.clearRect(0, 0, W, H);
    for (const e of etoiles) { x.fillStyle = `rgba(251,248,242,${e.a})`; x.fillRect(e.x, e.y, e.r, e.r); }
    for (const f of flocons) {
      f.o += .004; f.y += f.v * R; f.x += Math.sin(f.o) * .12 * R;
      if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
      x.fillStyle = `rgba(251,248,242,${f.a})`; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
    }
    parts = parts.filter(p => p.l > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += .025 * R; p.vx *= .985; p.l -= .011;
      x.fillStyle = `rgba(233,205,140,${Math.max(0, p.l) * .9})`; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
    }
    requestAnimationFrame(tick);
  }
  if (!Avent.reduced) tick();
  else for (const e of etoiles) { x.fillStyle = `rgba(251,248,242,${e.a})`; x.fillRect(e.x, e.y, e.r, e.r); }
})();
