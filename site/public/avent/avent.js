/* Casa Senso · Calendrier de l'Avent 2026 (page /avent, charte du site).
   Option A « La maison aux volets » (choisie le 19.11.2026) ; depuis le 26.11.2026 la maison est un rendu réaliste (voir plus bas).
   Une case s'ouvre chaque jour du 1er au 24 décembre ; une case sans contenu reste fermée.
   Les cases déjà regardées sont mémorisées dans le navigateur (nouvelle / déjà vue). Lien direct : /avent#jour-9.
   Aperçu pour validation : /avent?jour=7 montre la page telle qu'elle sera le 7 décembre (aucun élément visible ne le signale). */
(function () {
  const INSTA = 'https://www.instagram.com/casa_senso.ch/';
  const racine = document.querySelector('.avent');
  /* Contenu des jours : [titre, texte, nombre de photos]. Photos dans public/avent/jours/jNN-K.jpg (+ -t.jpg vignette).
     Titres et textes provisoires (26.11.2026), en attendant ceux de Laetitia. */
  const CONTENU = {
    1: ['La table de la luge', 'Une vieille luge en bois en guise de chemin de table, de la verdure givrée et une vaisselle alpine sur un lin vert sapin.', 5],
    2: ['Terracotta et noir', 'Des sets couleur terre cuite sur un lin anthracite, des serviettes nouées en nœud et des fleurs couleur sable.', 6],
    3: ['Le sapin aux poinsettias dorés', 'Un sapin en pot habillé de poinsettias dorés et de boules champagne, des paquets kraft et une lanterne à son pied.', 4],
    4: ['All you need is Christmas', 'Un lin rouge, des serviettes imprimées, une guirlande de sapin givré au centre et un casse-noisettes qui veille sur la table.', 3],
    5: ['Lilas et pêche', 'Un satin doré qui ondule, des sets lilas et bleu gris, des fleurs couleur pêche et des boules rose poudré. Tout en douceur.', 5],
    6: ['Le buffet aux sapins de papier', 'Des sapins en papier plissé, des lettres « Noël », des bougies et une guirlande de sapin sur le buffet ; au mur, deux vitrines éclairées.', 4],
    7: ['Rotin et bois', 'Un lin chocolat, des sets en rotin, des rennes en bois, des fleurs séchées et la lumière des photophores.', 5],
  };
  const DAYS = Array.from({ length: 24 }, (_, i) => {
    const n = i + 1, c = CONTENU[n], k = String(n).padStart(2, '0');
    const photos = c ? Array.from({ length: c[2] }, (_, j) => '/avent/jours/j' + k + '-' + (j + 1) + '.jpg') : [];
    return {
      n, titre: c ? c[0] : '', texte: c ? c[1] : '', photos, img: photos[0] || '',
      vignettes: photos.map(p => p.replace('.jpg', '-t.jpg')),
      post: INSTA, // à remplacer par l'adresse du post du jour
      date: new Date(2026, 11, n),
    };
  });

  const fmtLong = d => d.toLocaleDateString('fr-CH', { weekday: 'long', day: 'numeric', month: 'long' });
  const fmtShort = d => d.getDate() + ' déc.';

  /* petit constructeur DOM : h('div', {class:'x'}, 'texte', enfant) */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === true) el.setAttribute(k, '');
      else if (v !== false && v != null) el.setAttribute(k, v);
    }
    for (const c of kids.flat()) if (c != null) el.append(c);
    return el;
  }

  function realDay() {
    const now = new Date();
    if (now.getFullYear() > 2026 || (now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() > 24)) return 24;
    if (now.getFullYear() === 2026 && now.getMonth() === 11) return now.getDate();
    return 0;
  }
  const joursAvantOuverture = () => Math.max(0, Math.ceil((new Date(2026, 11, 1) - new Date()) / 864e5));
  const urlJour = parseInt(new URLSearchParams(location.search).get('jour'), 10);
  let today = Number.isFinite(urlJour) ? Math.max(0, Math.min(24, urlJour)) : realDay();

  const KEY = 'casa-avent-2026-vu';
  function readSeen() { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return new Set(); } }
  let seen = readSeen();
  function saveSeen() { try { localStorage.setItem(KEY, JSON.stringify([...seen])); } catch (e) {} }

  const state = n => n > today || !DAYS[n - 1].photos.length ? 'ferme' : (seen.has(n) ? 'vu' : 'nouveau');
  const nonVus = () => DAYS.filter(d => state(d.n) === 'nouveau').map(d => d.n);

  /* ---------- fenêtre de lecture ---------- */
  const el = {
    img: h('img', { alt: '', decoding: 'async' }),
    phPrev: h('button', { class: 'av-ph av-ph--prev', 'data-ph': '-1', 'aria-label': 'Photo précédente' }),
    phNext: h('button', { class: 'av-ph av-ph--next', 'data-ph': '1', 'aria-label': 'Photo suivante' }),
    points: h('div', { class: 'av-points', 'aria-hidden': 'true' }),
    compteur: h('p', { class: 'av-modal__compteur', 'aria-live': 'polite' }),
    serie: h('div', { class: 'av-modal__serie' }),
    num: h('span', { class: 'av-modal__num', 'aria-hidden': 'true' }),
    deco: h('span', { class: 'av-modal__deco', 'aria-hidden': 'true' }, h('i', { class: 'g' }), h('i', { class: 'd' })),
    jour: h('p', { class: 'av-modal__jour' }),
    titre: h('h2', { id: 'av-titre', class: 'av-modal__titre' }),
    desc: h('p', { class: 'av-modal__desc' }),
    post: h('a', { class: 'av-btn av-btn--plein', target: '_blank', rel: 'noopener' }, 'Voir le post sur Instagram'),
    prev: h('button', { 'data-prev': true }, '‹ Jour précédent'),
    next: h('button', { 'data-next': true }, 'Jour suivant ›'),
    fermer: h('button', { class: 'av-modal__fermer', 'data-close': true, 'aria-label': 'Fermer' }, '×'),
    frise: h('div', { class: 'av-modal__frise' }),
  };
  const pastilles = DAYS.map(d => {
    const b = h('button', { class: 'av-pastille', 'data-goto': d.n }, String(d.n));
    el.frise.append(b);
    return b;
  });
  const modal = h('div', { class: 'av-modal', hidden: true },
    h('div', { class: 'av-modal__voile', 'data-close': true }),
    h('article', { class: 'av-modal__carte', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'av-titre' },
      el.fermer,
      h('figure', { class: 'av-modal__img' }, el.img, el.deco),
      h('div', { class: 'av-modal__texte' },
        el.jour, el.titre, el.desc,
        h('div', { class: 'av-modal__defile' }, el.phPrev, el.compteur, el.phNext), el.serie,
        h('div', { class: 'av-modal__actions' }, el.post,
          h('button', { class: 'av-btn av-btn--ligne', 'data-share': true }, 'Partager')),
        h('nav', { class: 'av-modal__nav', 'aria-label': 'Autres jours' }, el.prev, el.next),
        h('p', { class: 'av-modal__frise-titre' }, 'Toutes les fenêtres'),
        el.frise)));
  document.body.appendChild(modal);
  let current = 0, lastFocus = null, suite = false, photo = 0;

  /* série de photos du jour (carrousel) */
  function montrerPhoto(k) {
    const d = DAYS[current - 1], nb = d.photos.length;
    photo = Math.max(0, Math.min(nb - 1, k));
    const src = d.photos[photo];
    if (!el.img.src.endsWith(src)) {
      el.img.classList.add('change');
      const tmp = new Image();
      tmp.onload = tmp.onerror = () => { el.img.src = src; el.img.classList.remove('change'); };
      tmp.src = src;
    }
    el.img.alt = 'Jour ' + d.n + ', photo ' + (photo + 1) + ' sur ' + nb + ' : ' + d.titre;
    modal.toggleAttribute('data-serie', nb > 1);
    el.compteur.textContent = nb > 1 ? 'Photo ' + (photo + 1) + ' sur ' + nb : '';
    el.phPrev.disabled = photo === 0; el.phNext.disabled = photo === nb - 1;
    el.points.replaceChildren(...d.photos.map((_, i) => h('i', { class: i === photo ? 'on' : null })));
    if (el.serie.dataset.jour !== String(d.n)) {
      el.serie.dataset.jour = d.n;
      el.serie.replaceChildren(...(nb > 1 ? d.vignettes.map((v, i) => h('button', { 'data-photo': i, style: 'background-image:url(' + v + ')', 'aria-label': 'Photo ' + (i + 1) + ' sur ' + nb })) : []));
    }
    [...el.serie.children].forEach((b, i) => b.toggleAttribute('aria-current', i === photo));
    d.photos.forEach((p, i) => { if (i !== photo) new Image().src = p; });
  }

  function cibleSuivante() {
    if (suite) { const k = nonVus(); if (k.length) return k[0]; }
    return current < today && state(current + 1) !== 'ferme' ? current + 1 : 0;
  }
  function fill(n) {
    const d = DAYS[n - 1];
    const premiere = !seen.has(n);
    current = n;
    el.img.src = d.photos[0];
    montrerPhoto(fill.photo || 0); fill.photo = 0;
    el.num.textContent = String(n).padStart(2, '0');
    el.jour.textContent = 'Jour ' + n + ' · ' + fmtLong(d.date);
    el.titre.textContent = d.titre;
    el.desc.textContent = d.texte;
    el.post.href = d.post;
    if (premiere) { seen.add(n); saveSeen(); }
    // relance les animations « première ouverture » propres à chaque piste
    modal.removeAttribute('data-premiere'); void modal.offsetWidth;
    if (premiere && !api.reduced) modal.setAttribute('data-premiere', '');
    el.prev.disabled = n <= 1;
    const s = cibleSuivante();
    el.next.disabled = !s;
    el.next.textContent = suite && nonVus().length ? 'Fenêtre suivante pas encore vue ›'
      : s ? 'Jour suivant ›' : (n < 24 ? 'La suite demain matin' : 'C’était la dernière');
    pastilles.forEach((b, i) => {
      const k = i + 1, st = state(k);
      b.className = 'av-pastille ' + st + (k === n ? ' courant' : '');
      b.disabled = st === 'ferme';
      b.setAttribute('aria-label', 'Jour ' + k + (st === 'ferme' ? ', pas encore ouvert' : st === 'nouveau' ? ', pas encore vu' : ''));
      if (k === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    history.replaceState(null, '', '#jour-' + n);
    refresh();
  }
  function open(n, opts) {
    if (state(n) === 'ferme') return locked(n);
    suite = !!(opts && opts.suite);
    if (modal.hasAttribute('hidden')) lastFocus = document.activeElement;
    fill.photo = (opts && opts.photo) || 0;
    fill(n);
    modal.removeAttribute('hidden');
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.documentElement.classList.add('av-lock');
    el.fermer.focus();
  }
  function close() {
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('av-lock');
    setTimeout(() => modal.setAttribute('hidden', ''), 350);
    history.replaceState(null, '', location.pathname + location.search);
    suite = false;
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
    api.onClose && api.onClose();
  }
  function step(k) {
    const n = k > 0 ? cibleSuivante() : current - 1;
    if (n >= 1 && state(n) !== 'ferme') fill(n);
  }
  modal.addEventListener('click', e => {
    const g = e.target.closest('[data-goto]');
    if (e.target.closest('[data-close]')) close();
    else if (g) { suite = false; fill(+g.dataset.goto); }
    else if (e.target.closest('[data-prev]')) step(-1);
    else if (e.target.closest('[data-next]')) step(1);
    else if (e.target.closest('[data-share]')) share(current);
    else if (e.target.closest('[data-ph]')) montrerPhoto(photo + +e.target.closest('[data-ph]').dataset.ph);
    else if (e.target.closest('[data-photo]')) montrerPhoto(+e.target.closest('[data-photo]').dataset.photo);
  });
  document.addEventListener('keydown', e => {
    if (modal.hasAttribute('hidden')) return;
    if (e.key === 'Escape') close();
    const serie = DAYS[current - 1] && DAYS[current - 1].photos.length > 1;
    if (e.key === 'ArrowLeft') serie ? montrerPhoto(photo - 1) : step(-1);
    if (e.key === 'ArrowRight') serie ? montrerPhoto(photo + 1) : step(1);
  });
  /* sur la photo, le balayage fait défiler la série ; ailleurs, il change de jour */
  const fig = modal.querySelector('.av-modal__img');
  fig.addEventListener('click', e => {
    if (DAYS[current - 1].photos.length < 2) return;
    const r = fig.getBoundingClientRect();
    montrerPhoto(photo + (e.clientX - r.left > r.width / 2 ? 1 : -1));
  });
  let fx = null;
  fig.addEventListener('touchstart', e => { fx = e.touches[0].clientX; }, { passive: true });
  fig.addEventListener('touchend', e => {
    if (fx === null || DAYS[current - 1].photos.length < 2) return;
    const dx = e.changedTouches[0].clientX - fx; fx = null;
    if (Math.abs(dx) > 40) montrerPhoto(photo + (dx < 0 ? 1 : -1));
    e.stopPropagation(); sx = null;
  });
  let sx = null; // balayage sur mobile
  modal.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  modal.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (dx > 60) step(-1); if (dx < -60) step(1);
  });

  async function share(n) {
    const url = location.origin + location.pathname + '#jour-' + n;
    try {
      if (navigator.share) await navigator.share({ title: 'La Maison de l’Avent · Casa Senso, jour ' + n, url });
      else { await navigator.clipboard.writeText(url); toast('Lien du jour ' + n + ' copié'); }
    } catch (e) {}
  }

  /* ---------- message pour une case fermée ---------- */
  const tst = h('div', { class: 'av-toast', role: 'status' });
  document.body.appendChild(tst);
  let tt;
  function toast(msg) {
    tst.textContent = msg; tst.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(() => tst.classList.remove('is-on'), 2800);
  }
  function locked(n) {
    const diff = n - today;
    if (n <= today) { toast('Cette fenêtre s’ouvre bientôt.'); return; }
    toast(today === 0 ? 'Patience : le calendrier s’ouvre le 1er décembre.'
      : diff === 1 ? 'Patience : cette case s’ouvre demain matin.'
      : 'Patience : cette case s’ouvre le ' + n + ' décembre, dans ' + diff + ' jours.');
    api.onLocked && api.onLocked(n);
  }

  /* ---------- textes vivants ---------- */
  function rattrapage(box) {
    const k = nonVus();
    box.classList.toggle('a-jour', !k.length);
    if (!k.length) {
      box.replaceChildren(h('span', {}, today === 0 ? 'Rendez-vous le 1er décembre pour la première fenêtre.'
        : today === 24 ? 'Vous avez tout vu. Joyeuses fêtes !' : 'Vous êtes à jour. La prochaine fenêtre s’ouvre demain matin.'));
      return;
    }
    const b = h('button', { class: 'av-rattrapage__btn' }, k.length === 1 ? 'L’ouvrir' : 'Les ouvrir à la suite');
    b.addEventListener('click', () => (api.ouvrir || open)(k[0], { suite: true }));
    box.replaceChildren(
      h('span', { class: 'av-rattrapage__pt', 'aria-hidden': 'true' }),
      h('span', {}, k.length === 1 ? 'Une fenêtre vous attend' : k.length + ' fenêtres vous attendent'), b);
  }
  function refresh() {
    document.querySelectorAll('[data-compte]').forEach(x => {
      const j = joursAvantOuverture();
      x.textContent = today === 0 ? (j > 1 ? 'Première fenêtre le 1er décembre · dans ' + j + ' jours' : 'Première fenêtre le 1er décembre')
        : today === 24 ? 'Les 24 fenêtres sont ouvertes'
        : today + (today > 1 ? ' fenêtres ouvertes' : ' fenêtre ouverte') + ' sur 24 · la suivante demain matin';
    });
    document.querySelectorAll('[data-nouveaux]').forEach(x => {
      const k = nonVus().length;
      x.textContent = k ? (k === 1 ? '1 fenêtre pas encore vue' : k + ' fenêtres pas encore vues') : 'vous êtes à jour';
    });
    document.querySelectorAll('[data-rattrapage]').forEach(rattrapage);
    document.querySelectorAll('[data-progress]').forEach(x => x.style.setProperty('--p', today / 24));
    api.render && api.render();
  }

  const api = {
    DAYS, h, open, toast, state, nonVus, fmtShort, fmtLong, refresh,
    get today() { return today; },
    markSeen(n) { seen.add(n); saveSeen(); },
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    init(o) {
      Object.assign(api, o);
      refresh();
      const m = location.hash.match(/^#jour-(\d+)$/);
      if (m) setTimeout(() => (api.ouvrir || open)(+m[1]), 500);
    },
  };
  window.Avent = api;
})();

/* ---------- la maison de Noël (26.11.2026) ----------
   Rendu réaliste : la scène panoramique (maison-large, maison d'origine reposée au centre en haute définition) et l'image
   « volets ouverts » (maison-ouvert, 4:5), identique hors fenêtres à la maison du centre.
   Chaque case montre son morceau de l'image ouverte. À l'arrivée, la maquette d'architecte (maquette.jpg) zoome vers la maison.
   Coordonnées des cases relevées sur l'image en 800 × 1000 ; lot outputs/batches/CASA-AVENT-MAISON3D-20261126. */
(function () {
  const { DAYS, h } = Avent;
  const racine = document.querySelector('.avent');
  const nuit = document.getElementById('nuit');
  const zone = document.getElementById('fenetres');
  const decor = document.getElementById('decor');
  const maquette = document.getElementById('calque-maquette');
  const maison = document.getElementById('calque-maison');
  const IMG_OUVERT = '/avent/maison/maison-ouvert.jpg';

  /* les 24 cases [x1, y1, x2, y2] et le jour de chacune (répartis comme sur un vrai calendrier, la porte garde le 24) */
  const CASES = [];
  [[160, 268], [288, 390], [413, 515], [540, 643]].forEach(([a, b]) => CASES.push([a, 122, b, 190]));
  [[252, 338], [380, 468], [513, 603]].forEach(([y1, y2]) =>
    [[133, 237], [245, 345], [355, 455], [462, 563], [570, 670]].forEach(([a, b]) => CASES.push([a, y1, b, y2])));
  [[133, 227], [233, 325], [487, 578], [583, 675]].forEach(([a, b]) => CASES.push([a, 663, b, 772]));
  CASES.push([355, 655, 445, 835]);
  const JOURS = [12, 3, 19, 7, 15, 1, 22, 9, 5, 8, 18, 4, 13, 21, 2, 11, 16, 6, 14, 10, 20, 17, 23, 24];

  const btns = {};
  CASES.forEach(([x1, y1, x2, y2], i) => {
    const n = JOURS[i], w = x2 - x1, ht = y2 - y1, porte = n === 24;
    const im = h('img', { src: IMG_OUVERT, alt: '', loading: 'lazy', decoding: 'async',
      style: `width:${800 / w * 100}%;height:${1000 / ht * 100}%;left:${-x1 / w * 100}%;top:${-y1 / ht * 100}%` });
    const b = h('button', { class: 'fen' + (porte ? ' fen--porte' : ''), 'data-n': n, role: 'listitem',
      style: `left:${x1 / 8}%;top:${y1 / 10}%;width:${w / 8}%;height:${ht / 10}%` },
      h('span', { class: 'fen__ouvert' }, im), h('span', { class: 'fen__lueur' }), h('span', { class: 'fen__num' }, String(n)));
    b.addEventListener('click', () => clic(n));
    zone.append(b);
    btns[n] = b;
  });

  /* guirlandes qui scintillent, lanternes, fumée */
  const points = [];
  function point(x, y) {
    const p = h('i', { class: 'point' });
    p.style.left = (x / 8 - .37) + '%'; p.style.top = (y / 10 - .3) + '%';
    p.style.setProperty('--d', (1.6 + Math.random() * 2.2).toFixed(2) + 's');
    p.style.setProperty('--r', (-Math.random() * 3).toFixed(2) + 's');
    p._x = x; p._y = y; decor.append(p); points.push(p);
  }
  [232, 360, 490, 630].forEach(y => { for (let x = 120; x <= 690; x += 19) point(x + Math.random() * 8, y + Math.random() * 10 - 4); });
  for (let a = 0; a <= Math.PI + .01; a += Math.PI / 12) point(400 - Math.cos(a) * 62, 700 - Math.sin(a) * 55);
  for (let y = 722; y <= 820; y += 22) { point(338, y); point(462, y); }
  [[322, 690], [483, 690], [366, 820], [440, 820], [340, 862], [474, 862]].forEach(([x, y], i) => {
    const l = h('i', { class: 'flamme' });
    l.style.left = (x / 8 - 2.5) + '%'; l.style.top = (y / 10 - 2.5) + '%'; l.style.animationDelay = (-i * .7) + 's';
    decor.append(l);
  });
  for (let i = 0; i < 4; i++) decor.append(h('i', { class: 'fumee', style: 'animation-delay:' + (i * 1.5) + 's' }));

  /* vague de lumière dans les guirlandes, partie de la fenêtre ouverte */
  function vague(n) {
    if (Avent.reduced) return;
    const [x1, y1, x2, y2] = CASES[JOURS.indexOf(n)], cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    points.forEach(p => {
      const d = Math.hypot(p._x - cx, p._y - cy);
      p.animate([{ opacity: .2, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(2.4)' }, { opacity: .2, transform: 'scale(1)' }],
        { duration: 700, delay: d * 1.4, easing: 'ease-out' });
    });
  }

  /* ---------- arrivée : la maquette devient la maison ---------- */
  let introFaite = false, introAnims = [];
  function finIntro() {
    if (introFaite) return;
    introFaite = true;
    introAnims.forEach(a => a.cancel()); // état final = état CSS ; plus de calque composité, l'image redevient nette
    racine.classList.remove('intro');
    racine.classList.add('pret');
    // les fenêtres déjà vues s'ouvrent une à une
    const vues = DAYS.filter(d => Avent.state(d.n) === 'vu').map(d => d.n);
    vues.forEach((n, i) => setTimeout(() => btns[n].classList.add('ouverte'), Avent.reduced ? 0 : 250 + i * 160));
  }
  function jouerIntro() {
    if (introFaite) return; // déjà ouverte (lien direct vers un jour, clic pendant l'attente)
    if (Avent.reduced || !maquette.animate) return finIntro();
    pnCharger(); // la vidéo du Père Noël se charge pendant le zoom
    const opts = { duration: 3000, delay: 500, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'both' };
    introAnims = [
      maquette.animate([
        { transform: 'none', opacity: 1 },
        { opacity: 1, offset: .45 },
        { transform: 'translate(-4.874%, -6.828%) scale(1.10175, 1.03652)', opacity: 0 }], opts),
      maison.animate([
        { transform: 'translate(4.424%, 6.587%) scale(.90765, .96477)', opacity: 0 },
        { opacity: 0, offset: .4 }, { opacity: 1, offset: .85 },
        { transform: 'none', opacity: 1 }], opts),
    ];
    // à la fin du zoom (et seulement s'il n'a pas été interrompu), le Père Noël arrive
    introAnims[0].onfinish = () => { const naturel = !introFaite; finIntro(); if (naturel) setTimeout(pereNoel, 450); };
  }
  if (!Avent.reduced) racine.classList.add('intro');
  if ('IntersectionObserver' in window && !Avent.reduced) {
    // l'arrivée se joue quand la maison est bien à l'écran (au moins 60 % de la hauteur visible)
    const io = new IntersectionObserver(e => {
      const r = e[0];
      if (r.intersectionRect.height >= Math.min(r.boundingClientRect.height, innerHeight) * .6) { io.disconnect(); jouerIntro(); }
    }, { threshold: [0, .2, .4, .6, .8, 1] });
    io.observe(nuit);
  } else finIntro();

  /* ---------- ouvrir une fenêtre ---------- */
  function lumiere(n) {
    const r = btns[n].getBoundingClientRect(), z = nuit.getBoundingClientRect();
    eclats(r.left - z.left + r.width / 2, r.top - z.top + r.height / 2);
    vague(n);
  }
  function animerOuverture(n) {
    btns[n].classList.add('ouverte');
    lumiere(n);
  }
  function clic(n, opts) {
    finIntro();
    const st = Avent.state(n), b = btns[n];
    if (st === 'ferme') {
      b.classList.remove('secoue'); void b.offsetWidth; b.classList.add('secoue');
      if (n === 24) pereNoel(); // la porte : le Père Noël revient toquer
      return Avent.open(n);
    }
    if (st === 'nouveau') { animerOuverture(n); setTimeout(() => Avent.open(n, opts), Avent.reduced ? 0 : 1100); return; }
    Avent.open(n, opts);
  }
  /* depuis le lien du jour ou le bouton « à la suite » : on amène la maison à l'écran avant d'ouvrir */
  function ouvrir(n, opts) {
    const b = btns[n]; if (!b) return;
    finIntro();
    if (Avent.state(n) !== 'nouveau') return Avent.open(n, opts);
    const r = b.getBoundingClientRect();
    const visible = r.top > 60 && r.bottom < innerHeight - 60;
    if (!visible) b.scrollIntoView({ behavior: Avent.reduced ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => clic(n, opts), visible || Avent.reduced ? 0 : 800);
  }

  /* ---------- le Père Noël (27.11.2026) ----------
     Après le zoom, il remonte l'allée, toque à la porte, et la fenêtre du jour s'ouvre, puis il entre dans la maison.
     v2 (27.11.2026) : vidéo HD de 16,8 s en plan fixe, stabilisée au pixel. Elle part de l'image fixe (neige fraîche, sans traces) ;
     il marche lentement, ses traces de pas se forment sous ses bottes, il toque, entre et referme la porte. À la fin, l'image HD
     « avec traces » (#img-traces, faite de la dernière image de la vidéo) prend le relais. La fenêtre s'ouvre en code au moment
     où il toque (PN.toque) ; la fenêtre de lecture s'ouvre PN.lecture plus tard. Rien si l'utilisateur préfère réduire les animations. Un clic sur la porte le fait revenir. */
  const pn = document.getElementById('pere-noel');
  const traces = document.getElementById('img-traces'); // l'image « après son passage », avec ses traces de pas
  // toque : 2e coup à la porte, relevé image par image (11,6 s) ; lecture : la fenêtre du jour s'ouvre en grand 2,6 s plus tard
  const PN = { toque: 11.6, lecture: 2600, base: '/avent/maison/pere-noel' };
  const pnPossible = !!(pn && pn.play) && !Avent.reduced;
  let pnEnCours = false;
  function pnCharger() {
    if (!pnPossible || pn.dataset.charge) return;
    pn.dataset.charge = '1';
    // 1920 px (HD) dès que la vidéo s'affiche sur plus de 1000 pixels réels, sinon 1280 px
    const largeur = pn.getBoundingClientRect().width * Math.min(3, devicePixelRatio || 1);
    const webm = pn.canPlayType('video/webm; codecs="vp9"') === 'probably';
    pn.poster = PN.base + '-poster.jpg';
    pn.src = PN.base + '-' + (largeur > 1000 ? 1920 : 1280) + (webm ? '.webm' : '.mp4');
    if (traces && !traces.srcset) traces.srcset = traces.dataset.srcset; // se charge pendant qu'il marche
    pn.preload = 'auto';
    pn.load();
  }
  /* le jour à ouvrir : celui d'aujourd'hui, ou le dernier jour déjà publié */
  function jourDuPereNoel() {
    let k = Avent.today;
    while (k > 0 && Avent.state(k) === 'ferme') k--;
    return k;
  }
  function quandIlToque(n) {
    if (!n) { Avent.toast(Avent.today === 0 ? 'Toc, toc… Le calendrier s’ouvre le 1er décembre.' : 'Toc, toc… La fenêtre du jour s’ouvre bientôt.'); return 0; }
    if (Avent.state(n) === 'nouveau') { animerOuverture(n); return n; }
    lumiere(n); // déjà vue : elle s'illumine
    return 0;
  }
  function pereNoel() {
    if (!pnPossible || pnEnCours) return false;
    pnCharger();
    pnEnCours = true;
    const n = jourDuPereNoel();
    let toque = false, aLire = 0, fini = false, attente;
    const fin = () => {
      if (fini) return;
      fini = true; clearTimeout(attente);
      // ses traces restent dans la neige : l'image HD « avec traces » prend le relais ; si elle n'est pas encore chargée,
      // la vidéo reste affichée sur sa dernière image (identique)
      const relais = toque && traces && traces.complete && traces.naturalWidth;
      if (relais) traces.classList.add('visible');
      if (relais || !toque) pn.classList.remove('joue');
      racine.classList.remove('pn-joue');
      pnEnCours = false;
      lire();
    };
    function lire() { // la fenêtre de lecture du jour, si personne ne l'a encore ouverte et que la maison est à l'écran
      const z = nuit.getBoundingClientRect(), vue = z.bottom > 80 && z.top < innerHeight - 80;
      if (aLire && vue && document.querySelector('.av-modal[hidden]') && Avent.state(aLire) === 'nouveau') Avent.open(aLire);
    }
    const suivre = () => {
      if (fini) return;
      if (!toque && pn.currentTime >= PN.toque) { toque = true; aLire = quandIlToque(n); if (aLire) setTimeout(lire, PN.lecture); }
      if (pn.ended) return fin();
      requestAnimationFrame(suivre);
    };
    const lancer = () => {
      clearTimeout(attente);
      if (fini) return;
      try { pn.currentTime = 0; } catch (e) {}
      const p = pn.play();
      Promise.resolve(p).then(() => {
        pn.classList.add('joue'); racine.classList.add('pn-joue');
        if (traces) setTimeout(() => traces.classList.remove('visible'), 450); // il repasse : neige fraîche sous la vidéo
        requestAnimationFrame(suivre);
      }, fin);
    };
    pn.addEventListener('ended', fin, { once: true });
    pn.addEventListener('error', fin, { once: true });
    if (pn.readyState >= 4) lancer();
    else {
      pn.addEventListener('canplaythrough', lancer, { once: true });
      attente = setTimeout(() => { pn.removeEventListener('canplaythrough', lancer); fin(); }, 10000); // connexion trop lente : on renonce
    }
    return true;
  }

  /* ---------- la souris : seule la neige réagit (27.11.2026 : la maison ne pivote plus en 3D, ce qui la rendait floue) ---------- */
  const souris = { x: 0, y: 0, active: false, px: -1e4, py: -1e4 };
  if (!Avent.reduced && matchMedia('(hover: hover)').matches) {
    nuit.addEventListener('pointermove', e => {
      const z = nuit.getBoundingClientRect();
      souris.x = (e.clientX - z.left) / z.width - .5; souris.y = (e.clientY - z.top) / z.height - .5;
    });
    nuit.addEventListener('pointerleave', () => { souris.x = souris.y = 0; });
  }
  nuit.addEventListener('pointermove', e => { const z = nuit.getBoundingClientRect(); souris.px = e.clientX - z.left; souris.py = e.clientY - z.top; });
  nuit.addEventListener('pointerleave', () => { souris.px = souris.py = -1e4; });

  /* ---------- la fenêtre du jour (section sous la maison) ---------- */
  const J = { sec: document.getElementById('jour'), img: document.getElementById('jour-img'), quand: document.getElementById('jour-quand'),
              titre: document.getElementById('jour-titre'), desc: document.getElementById('jour-desc'), btn: document.getElementById('jour-btn'), btnTxt: document.getElementById('jour-btn-txt'),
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
  function jourAffiche() { let t = Avent.today; while (t > 0 && !DAYS[t - 1].photos.length) t--; return t; }
  function renderJour() {
    const t = jourAffiche();
    J.sec.classList.toggle('avant', t === 0);
    if (t === 0) {
      J.serie.hidden = true;
      J.img.src = '/avent/maison/maison-ferme.jpg'; J.img.alt = '';
      J.quand.textContent = 'Ouverture le 1er décembre';
      J.titre.textContent = 'La première fenêtre s’ouvre bientôt';
      J.desc.textContent = 'Chaque matin, une table, un sapin ou un buffet de fête pour préparer la maison. Suivez Laetitia sur Instagram pour ne pas manquer la première.';
      J.btnTxt.textContent = 'Suivre @casa_senso.ch'; J.btn.href = INSTA; J.btn.target = '_blank'; J.btn.rel = 'noopener';
      return;
    }
    const d = DAYS[t - 1], st = Avent.state(t);
    J.btn.href = '#jour-' + t; J.btn.removeAttribute('target');
    if (!J.img.src.endsWith(d.img)) J.img.src = d.img;
    J.img.alt = st === 'vu' ? 'Fenêtre du jour ' + t + ' : ' + d.titre : '';
    J.quand.textContent = (t === Avent.today ? 'Aujourd’hui · ' : '') + Avent.fmtLong(d.date);
    J.sec.classList.toggle('ouvert', st === 'vu');
    if (st === 'nouveau') {
      J.titre.textContent = 'La fenêtre du jour vous attend';
      J.desc.textContent = 'Les volets sont encore fermés. Ouvrez-les pour découvrir l’ambiance du ' + t + ' décembre.';
      J.btnTxt.textContent = 'Ouvrir les volets';
    } else {
      J.titre.textContent = d.titre; J.desc.textContent = d.texte; J.btnTxt.textContent = d.photos.length > 1 ? 'Voir la série en grand' : 'Revoir les photos';
    }
    renderSerie(d, st === 'vu' && d.photos.length > 1);
  }
  J.btn.addEventListener('click', e => {
    const t = jourAffiche(); if (t === 0) return;
    e.preventDefault();
    if (Avent.state(t) === 'nouveau') {
      J.sec.classList.add('ouvert');
      finIntro(); btns[t].classList.add('ouverte');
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
        if (st === 'vu' && introFaite) b.classList.add('ouverte');
        if (st !== 'vu' && !b.classList.contains('ouverte')) b.classList.remove('ouverte');
        b.classList.toggle('est-aujourdhui', d.n === Avent.today);
        b.setAttribute('aria-label', 'Jour ' + d.n + (st === 'ferme' ? ', s’ouvre le ' + d.n + ' décembre' : ' : ' + d.titre + (st === 'nouveau' ? ', pas encore vue' : '')));
      }
    },
  });

  /* ---------- neige : trois profondeurs, vent, flocons flous au premier plan, écartés par la souris ou le doigt ---------- */
  const c = document.getElementById('neige'), x = c.getContext('2d');
  let W, H, R, flocons = [], parts = [], t = 0;
  // sprites de flocons, du net au très flou
  function sprite(taille, flou) {
    const s = document.createElement('canvas'), m = Math.ceil(taille * 2 + flou * 4 + 4);
    s.width = s.height = m;
    const g = s.getContext('2d'), r = m / 2, gr = g.createRadialGradient(r, r, 0, r, r, taille + flou * 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(Math.min(.9, taille / (taille + flou * 2) * .8), 'rgba(255,255,255,.85)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(r, r, r, 0, 7); g.fill();
    return s;
  }
  const SPRITES = { loin: sprite(6, .5), milieu: sprite(10, 1.5), pres: sprite(16, 8) };
  const PLANS = [
    { nom: 'loin', densite: 1.1e-4, taille: [1, 2.2], vitesse: [.35, .6], alpha: [.35, .6], parallaxe: 4 },
    { nom: 'milieu', densite: .45e-4, taille: [2.2, 4.2], vitesse: [.7, 1.1], alpha: [.6, .9], parallaxe: 12 },
    // (27.11.2026) plus de flocons flous au premier plan : ils voilaient l'image
  ];
  const alea = ([a, b]) => a + Math.random() * (b - a);
  function nouveau(p, haut) {
    return { p, x: Math.random() * W, y: haut ? -20 * R : Math.random() * H, r: alea(p.taille) * R, v: alea(p.vitesse) * R,
             a: alea(p.alpha), ph: Math.random() * 6.28, f: .4 + Math.random() * 1.2, vx: 0, vy: 0 };
  }
  function taille() {
    R = Math.min(2, devicePixelRatio || 1);
    const z = c.getBoundingClientRect();
    W = c.width = z.width * R; H = c.height = z.height * R;
    const aire = z.width * z.height;
    flocons = PLANS.flatMap(p => Array.from({ length: Math.min(260, Math.round(aire * p.densite)) }, () => nouveau(p)));
  }
  taille(); addEventListener('resize', taille);
  function eclats(cx, cy) {
    if (Avent.reduced) return;
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, v = (Math.random() * 1.6 + .4) * R;
      parts.push({ x: cx * R, y: cy * R, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .6 * R, l: 1, r: (Math.random() * 1.4 + .6) * R });
    }
  }
  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(c);
  function tick() {
    if (visible) {
      t += 1 / 60;
      // vent : une brise qui varie, avec des rafales
      const vent = (Math.sin(t * .23) * .6 + Math.sin(t * .71 + 1.3) * .35 + Math.max(0, Math.sin(t * .13 - 2)) * 1.4) * R;
      const mx = souris.px * R, my = souris.py * R;
      x.clearRect(0, 0, W, H);
      for (const f of flocons) {
        const k = f.v / R; // les gros flocons proches sont plus portés par le vent
        f.ph += .01 * f.f;
        // la souris ou le doigt écarte les flocons
        const dx = f.x - mx, dy = f.y - my, d2 = dx * dx + dy * dy, rayon = 110 * R;
        if (d2 < rayon * rayon && f.p.nom !== 'loin') {
          const d = Math.sqrt(d2) || 1, force = (1 - d / rayon) * 1.6 * R;
          f.vx += dx / d * force; f.vy += dy / d * force * .6;
        }
        f.vx *= .93; f.vy *= .93;
        f.x += vent * k * .55 + Math.sin(f.ph) * .45 * R * f.f + f.vx;
        f.y += f.v + f.vy;
        if (f.y > H + 30 * R) Object.assign(f, nouveau(f.p, true));
        if (f.x > W + 30 * R) f.x = -20 * R; else if (f.x < -30 * R) f.x = W + 20 * R;
        const px = -souris.x * f.p.parallaxe * R, py = -souris.y * f.p.parallaxe * .6 * R;
        const s = SPRITES[f.p.nom], taillePx = f.r * (s.width / (f.p.nom === 'pres' ? 16 : f.p.nom === 'milieu' ? 10 : 6)) * .5;
        x.globalAlpha = f.a;
        x.drawImage(s, f.x + px - taillePx / 2, f.y + py - taillePx / 2, taillePx, taillePx);
      }
      x.globalAlpha = 1;
      parts = parts.filter(p => p.l > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += .022 * R; p.vx *= .985; p.l -= .012;
        x.fillStyle = `rgba(255,214,150,${Math.max(0, p.l) * .85})`; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
      }
    }
    requestAnimationFrame(tick);
  }
  if (!Avent.reduced) tick();
})();
