/* La Maison de l’Avent · maison sur la table (24 portes). Mécanique : lot CASA-AVENT-TABLE24-20261127 (v6, 28.11.2026) ; maison du modèle de Laetitia : lot CASA-AVENT-MAISON-LAETITIA-20261130. */
(() => {
  /* la couche fenêtre + message passe directement dans <body> (aucun parent animé ne gêne la position fixe) */
  const couche = document.getElementById('avt-couche'); if (couche) document.body.append(couche);
  /* date : le vrai jour (heure de Zurich) ; ?jour=N pour essayer une autre date, et la barre de démo apparaît */
  const reglage = new URLSearchParams(location.search).get('jour');
  function dateDuJour() {
    if (reglage != null && /^\d{1,2}$/.test(reglage)) return Math.min(24, +reglage);
    const [a, m, j] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
    if (a < 2026 || (a === 2026 && m < 12)) return 0;
    if (a === 2026 && m === 12) return Math.min(24, j);
    return 24;
  }
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- contenu : légendes Instagram du 28.11.2026 (social/2026-11-textes-avent/textes.json, à valider par Laetitia), nettoyées pour la page par textes-page.py ----------
     photos : les retouches de chaque jour, dans l'ordre du feed (la couverture du post en premier) */
  const CONTENU = {
    1: ["La table de la luge", "Et voilà, la première fenêtre s’ouvre !\n\nUne vieille luge en bois en guise de centre de table, du lin vert sapin, des branches givrées et une vaisselle brodée de petits rennes. J’adore quand un objet chargé d’histoire donne le ton à toute la table.", 6],
    2: ["Terracotta et noir", "Qui a dit que Noël devait forcément être rouge et vert ?\n\nUn lin anthracite, des sets couleur terre cuite, des serviettes noires nouées en petit nœud papillon et un grand bouquet couleur pêche dans un vase noir. Un petit renne et un sapin en bois noir pour la touche graphique.\n\nChaleureuse et élégante à la fois : un vrai coup de cœur.", 6],
    3: ["Le sapin aux poinsettias dorés", "Aujourd’hui, on passe de la table au sapin.\n\nUn sapin en pot tout simple, habillé de poinsettias dorés, de boules champagne et d’un grand nœud en lin. À ses pieds, quelques paquets kraft et une lanterne.\n\nPour moi, une déco de Noël doit d’abord créer une émotion… et celui-ci me fait fondre.", 4],
    4: ["« All you need is Christmas »", "Il veille sur la table comme un vrai gardien des fêtes : voici mon grand casse-noisette.\n\nUn lin rouge profond, une guirlande de sapin givré au centre, des sucres d’orge posés çà et là et des serviettes qui disent tout haut ce qu’on pense tout bas : « All you need is Christmas ».\n\nUne table qui sent bon l’enfance et la magie de Noël.", 3],
    5: ["Lilas et pêche", "Une table tout en douceur pour cette cinquième fenêtre.\n\nUn satin doré qui ondule, des sets lilas et bleu gris, des fleurs couleur pêche, des boules rose poudré et la lumière d’une bougie rose.\n\nLa preuve qu’on peut célébrer Noël sans rouge ni vert… et que les couleurs tendres créent une ambiance incroyablement chaleureuse.", 5],
    6: ["Le buffet aux sapins de papier", "Pas besoin d’une grande table pour faire entrer Noël chez soi.\n\nSur le buffet : des sapins en papier plissé, des lettres « Noël », un petit renne, des bougies et une guirlande de sapin. Au mur, une vitrine en verre avec une pomme de pin, un sapin de papier et une bougie : un tout petit décor qui fait beaucoup d’effet.\n\nMon astuce : jouer sur les hauteurs, pour que le regard voyage d’un objet à l’autre.", 4],
    7: ["Rotin et bois", "Une table nature et chaleureuse pour bien commencer la semaine.\n\nUn lin chocolat, des sets en rotin tressé, des sapins en papier kraft, des fleurs séchées et des rennes en bois au sourire craquant (je les adore !). Quelques boules blanches et la lumière des photophores, et le tour est joué.\n\nLes matières naturelles, c’est la garantie d’une table qui réchauffe.", 5],
    8: ["Couronne et casse-noisettes", "Une table digne d’un conte de Noël.\n\nUn lin vert bouteille, une couronne dorée garnie d’orchidées blanches, des assiettes aux casse-noisettes sur des sous-assiettes festonnées, et de petits nœuds rouges posés tout autour.\n\nUn brin royal, un brin joueur… exactement comme j’aime les fêtes.", 4],
    9: ["Le sapin floqué gourmand", "Attention, sapin gourmand.\n\nUn sapin floqué comme sous la neige, des sucettes, des petits gâteaux, des patins roses et des poinsettias blancs glissés entre les branches. À ses pieds, des paquets rouges et blancs.\n\nUn sapin qui fait sourire petits et grands. Lequel de ses ornements est votre préféré ?", 5],
    10: ["Pain d’épices", "Ça sent bon la cannelle par ici.\n\nUn lin naturel, des sets imprimés de bonshommes en pain d’épices, une cloche remplie de sucres d’orge, des boîtes rouges et un grand bonhomme en pain d’épices qui accueille les invités.\n\nUne table gourmande et pleine de tendresse, parfaite pour un goûter de Noël en famille.", 5],
    11: ["Lilas, rose et noir", "Aujourd’hui, on ose !\n\nUn lin vieux rose, des sets bleu gris, des fleurs couleur pêche et des touches de noir : un petit renne, un sapin, un casse-noisette. Et pour la note pop, une petite voiture rose qui transporte son cadeau.\n\nNoël peut aussi être joyeux, décalé et plein de personnalité.", 7],
    12: ["Les lettres « Noël »", "Quand le buffet s’illumine, c’est que Noël n’est plus très loin.\n\nDes lettres lumineuses « Noël », un cerf blanc, une petite luge et des photophores posés dans la neige. Un décor tout simple, qui donne envie de rester au chaud à la maison.", 3],
    13: ["L’esprit pull de Noël", "Petit clin d’œil à nos pulls de Noël préférés.\n\nUn lin rouge, du vert sapin, des marque-places en forme de bonnet tricoté, des assiettes illustrées d’une petite luge et une guirlande givrée au centre de la table.\n\nUne table qui ne se prend pas au sérieux… et c’est ce qui la rend si chaleureuse.", 4],
    14: ["Blanc et or", "Place à l’élégance.\n\nUn satin couleur champagne, des assiettes à pois noirs sur des sous-assiettes dorées, des orchidées blanches et… des petits chiens ballons dorés, pour la touche d’humour. Sur chaque serviette, un ruban « Merry Christmas ».\n\nChic, lumineuse et un brin espiègle : tout ce que j’aime pour un réveillon.", 5],
    15: ["Le sapin floqué rose", "Un sapin tout en douceur pour cette quinzième fenêtre.\n\nDes branches floquées comme après une nuit de neige, des boules rose poudré, des fleurs séchées et une guirlande lumineuse. À ses pieds, des paquets roses et kraft et une lanterne.\n\nLa preuve qu’un sapin peut être romantique sans en faire trop.", 4],
    16: ["Sauge et petites maisons blanches", "Bienvenue dans mon petit village d’hiver.\n\nUn lin sauge, des sets en forme de feuille, des petites maisons en céramique éclairées de l’intérieur, des sapins blancs et de grands chandeliers en bois. Une guirlande givrée relie le tout.\n\nUne table apaisante, qui donne envie de prendre son temps.", 5],
    17: ["Lilas et anthracite", "Un duo que j’adore : le lilas et l’anthracite.\n\nUn lin anthracite, des sets lilas tressés, des assiettes rayées violet et jaune, des gerberas couleur pêche, quelques boules roses et la lumière d’une grosse bougie.\n\nDes couleurs inattendues pour Noël… et pourtant, quelle douceur.", 5],
    18: ["Le buffet des casse-noisettes", "Ils montent la garde sur le buffet.\n\nDe grands casse-noisettes rouges, un bocal rempli de boules rouges, une guirlande de sapin lumineuse et des bougies. Un décor tout simple à reproduire, qui fait entrer la magie de Noël dès l’entrée.\n\nMon astuce : regrouper les objets par famille, pour un effet « collection ».", 5],
    19: ["Pain d’épices et rouge", "Le retour du pain d’épices, version rouge passion.\n\nUn lin rouge, des sets rouges bordés de blanc, un petit bonhomme en pain d’épices sur chaque assiette, des poinsettias, des sucres d’orge et un casse-noisette pâtissier au centre de la table.\n\nUne table gourmande qui donne envie de passer à table tout de suite.", 4],
    20: ["Ivoire, noir et or", "Un petit mot posé sur la table, et vos invités sourient avant même de s’asseoir.\n\nIci, une carte « All I want for Christmas is you » sur un satin ivoire, avec du noir et de l’or : des assiettes à pois, un sapin en bois noir, des boules noires et un petit chien ballon doré.\n\nMon astuce : une vaisselle sobre, et la fantaisie dans les petits détails.", 4],
    21: ["Le sapin aux poinsettias rouges", "Le grand classique, celui qu’on ne se lasse jamais de voir.\n\nUn sapin en pot habillé de poinsettias rouges, de boules rouges et vertes, de branches dorées et de petites lumières. Un grand nœud rouge sur le pot et des paquets kraft à ses pieds.", 4],
    22: ["Anthracite et étoiles", "Une table pour les soirs d’hiver étoilés.\n\nUn lin anthracite, des sets lilas et bleu gris, des assiettes à pois décorées d’un petit sapin, des étoiles violettes et des fleurs couleur pêche. Un sapin noir, un casse-noisette en verre et une lanterne pour la touche magique.\n\nSobre et mystérieuse à la fois, je l’adore.", 5],
    23: ["Velours rouge et vert", "L’avant-dernière fenêtre, et on sort le grand jeu.\n\nUn lin rouge, des sous-assiettes vert sapin, des serviettes nouées en nœud, des boules en velours, des orchidées blanches et un casse-noisette en velours rouge. Une boule à neige et un petit tambour pour les souvenirs d’enfance.", 5],
    24: ["Le buffet du Père Noël", "Ça y est, la dernière fenêtre s’ouvre… et le Père Noël est déjà passé !\n\nSur le buffet : son grand sac « Ne pas ouvrir avant Noël », des poinsettias rouges, des bougies et une guirlande lumineuse.\n\nMerci d’avoir ouvert ces 24 fenêtres avec moi. Je vous souhaite un merveilleux Noël, entourés de ceux que vous aimez.", 4],
  };
  const photo = (n, k, t) => '/avent/table/jours/j' + String(n).padStart(2, '0') + '-' + k + (t ? '-t' : '') + '.jpg';
  const date = n => n + (n === 1 ? 'er' : '') + ' décembre';

  /* ---------- les 24 portes kraft (6 × 4), en pixels de chaque image, relevées par la teinte kraft et contrôlées par superposition ----------
     maison du modèle de Laetitia (30.11.2026), lot outputs/batches/CASA-AVENT-MAISON-LAETITIA-20261130 (cases.py, releve-large.py).
     Comme sur sa référence, les jours se suivent dans l'ordre, rangée par rangée ; l'arche de la porte d'entrée entame les portes 21 et 22. */
  const grille = (cols, rangs) => rangs.flatMap(([y1, y2]) => cols.map(([x1, x2]) => [x1, y1, x2, y2]));
  const MODES = {
    paysage: { img: '/avent/table/maison2-large.jpg', W: 3840, H: 2160, zoom: 1.3, centre: [0.5, 0.42], focus: 2.2,
      boites: grille([[1328, 1479], [1538, 1689], [1747, 1898], [1956, 2108], [2166, 2317], [2377, 2531]], [[604, 728], [788, 898], [955, 1065], [1120, 1223]]),
      /* les intérieurs : image « portes ouvertes » recadrée */
      int: { src: '/avent/table/interieurs2-large.jpg', x0: 1290, y0: 570, w: 1280, h: 690 },
      /* guirlandes : [hauteur, début, fin] */
      guirlandes: [[548, 1460, 2340], [746, 1305, 2575], [918, 1305, 2575], [1088, 1305, 2575]],
      flammes: [] },
    portrait: { img: '/avent/table/maison2-haute.jpg', W: 2336, H: 3504, zoom: 1.12, centre: [0.5, 0.43], focus: 2.1,
      boites: grille([[473, 643], [716, 887], [955, 1128], [1198, 1371], [1439, 1612], [1679, 1852]], [[1112, 1275], [1356, 1501], [1580, 1722], [1804, 1938]]),
      int: { src: '/avent/table/interieurs2-haute.jpg', x0: 400, y0: 1050, w: 1550, h: 950 },
      guirlandes: [[1036, 620, 1640], [1314, 440, 1900], [1535, 440, 1900], [1762, 440, 1900]],
      flammes: [] },
  };
  const JOURS = Array.from({ length: 24 }, (_, i) => i + 1);

  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const stage = $('stage'), tilt = $('tilt'), camera = $('camera'), fond = $('fond');
  let today = dateDuJour(), mode = null, elements = [], ampoules = [], flammes = [], introFaite = false, minuteurs = [];
  const vus = new Set();
  const statut = n => (n < today || vus.has(n)) ? 'vu' : n === today ? 'auj' : 'ferme';
  const plus_tard = (fn, ms) => { const t = setTimeout(fn, reduit ? 0 : ms); minuteurs.push(t); return t; };

  let tt;
  function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 2600); }

  /* ---------- cadrage ---------- */
  const borne = (c, s) => Math.min(1 - .5 / s, Math.max(.5 / s, c));
  function cadre(cx, cy, s) {
    cx = borne(cx, s); cy = borne(cy, s);
    return `translate(${(0.5 - cx * s) * 100}%, ${(0.5 - cy * s) * 100}%) scale(${s})`;
  }
  const cadreFinal = () => { const m = MODES[mode]; return cadre(m.centre[0], m.centre[1], m.zoom); };
  let tBouge;
  function bouger(ms) { stage.classList.add('bouge'); clearTimeout(tBouge); tBouge = setTimeout(() => stage.classList.remove('bouge'), ms + 120); }
  function viser(o, duree) {
    bouger(duree);
    const m = MODES[mode];
    camera.style.transitionDuration = duree + 'ms';
    camera.style.transform = cadre((o.x + o.w / 2) / m.W, (o.y + o.h / 2) / m.H, m.focus);
    stage.classList.add('focus');
  }
  function revenir() { bouger(1400); camera.style.transitionDuration = '1400ms'; camera.style.transform = cadreFinal(); stage.classList.remove('focus'); }

  /* ---------- construction de la scène ---------- */
  function construire() {
    const m = MODES[mode];
    stage.classList.toggle('portrait', mode === 'portrait'); stage.classList.toggle('paysage', mode === 'paysage');
    fond.src = m.img; fond.width = m.W; fond.height = m.H;
    camera.querySelectorAll('.case, .flamme, .etiquette, .ampoule').forEach(n => n.remove());
    const pc = (v, t) => (v / t * 100) + '%';
    const X = x => x, Y = y => y;

    flammes = m.flammes.map(([x, y, t]) => {
      const f = el('span', 'flamme ' + t); Object.assign(f.style, { left: pc(x, m.W), top: pc(y, m.H) }); camera.append(f); return f;
    });

    ampoules = [];
    m.guirlandes.forEach(([gy, g1, g2], rang) => {
      const pas = (g2 - g1) / 40;
      for (let gx = g1; gx <= g2; gx += pas) {
        const a = el('span', 'ampoule');
        const x = X(gx + (Math.random() - .5) * pas * .4), y = Y(gy + Math.sin(gx / pas / 1.7) * pas * .2 + (Math.random() - .5) * pas * .3);
        Object.assign(a.style, { left: pc(x, m.W), top: pc(y, m.H) });
        a.style.setProperty('--d', (1.6 + Math.random() * 2.6).toFixed(2) + 's');
        a.style.setProperty('--r', (-Math.random() * 3).toFixed(2) + 's');
        a.style.setProperty('--o', (.55 + Math.random() * .4).toFixed(2));
        a._x = x; a._y = y; a._rang = rang; camera.append(a); ampoules.push(a);
      }
    });

    elements = m.boites.map(([x1, y1, x2, y2], i) => {
      const n = JOURS[i], x = X(x1), y = Y(y1), w = x2 - x1, h = y2 - y1, arche = n === 21 ? ' arche-g' : n === 22 ? ' arche-d' : '';
      const b = el('button', 'case' + arche); b.dataset.n = n;
      Object.assign(b.style, { left: pc(x, m.W), top: pc(y, m.H), width: pc(w, m.W), height: pc(h, m.H) });
      const halo = el('span', 'halo');
      const niche = el('span', 'niche');
      const I = m.int;
      const interieur = { backgroundImage: 'url(' + I.src + ')', backgroundSize: (I.w / w * 100) + '% ' + (I.h / h * 100) + '%',
        backgroundPosition: ((x1 - I.x0) / (I.w - w) * 100) + '% ' + ((y1 - I.y0) / (I.h - h) * 100) + '%' };
      Object.assign(niche.style, interieur);
      b.append(halo, niche);
      /* une seule porte, charnière à gauche (le bouton de laiton est à droite) ; le chiffre est peint sur la porte, comme sur la référence */
      const bat = el('span', 'battant g u'), face = el('span', 'face'), dos = el('span', 'dos');
      const rw = w / m.W, rh = h / m.H;
      Object.assign(face.style, { backgroundImage: 'url(' + m.img + ')', backgroundSize: (100 / rw) + '% ' + (100 / rh) + '%',
        backgroundPosition: (x / m.W / (1 - rw) * 100) + '% ' + (y / m.H / (1 - rh) * 100) + '%' });
      const num = el('span', 'num', n); face.append(num);
      bat.append(face, dos); b.append(bat);
      b.addEventListener('click', () => clic(n));
      camera.append(b);
      return { n, b, num, niche, interieur, x, y, w, h, ty: y, rang: Math.floor(i / 6) };
    });
    if (introFaite) allumerTout(); else rendre();
  }

  /* ---------- états ---------- */
  /* derrière une porte ouverte : la première photo du jour ; sinon (fenêtre du jour entrouverte au survol) l'intérieur illustré */
  function garnir(o, ouverte) {
    const avecPhoto = ouverte && !!CONTENU[o.n];
    if (avecPhoto === o.niche.classList.contains('photo')) return;
    o.niche.classList.toggle('photo', avecPhoto);
    if (avecPhoto) Object.assign(o.niche.style, { backgroundImage: 'url(' + photo(o.n, 1) + ')', backgroundSize: '', backgroundPosition: '' });
    else Object.assign(o.niche.style, o.interieur);
  }
  function rendre() {
    const m = MODES[mode];
    camera.querySelectorAll('.etiquette').forEach(e => e.remove());
    elements.forEach(o => {
      const st = statut(o.n);
      o.b.classList.remove('vu', 'auj', 'ferme', 'invite'); o.b.classList.add(st);
      if (st !== 'auj') o.b.classList.remove('ouvre');
      if (st === 'vu' && !introFaite) o.b.classList.remove('vu');
      o.num.classList.remove('vu', 'auj', 'ferme'); o.num.classList.add(st);
      garnir(o, st === 'vu');
      o.b.setAttribute('aria-label', 'Jour ' + o.n + (st === 'ferme' ? ', s’ouvre le ' + date(o.n) : st === 'auj' ? ', à ouvrir aujourd’hui' : ' : ' + (CONTENU[o.n] ? CONTENU[o.n][0] : 'planche à venir')));
      if (st === 'auj') {
        const e = el('span', 'etiquette' + (introFaite ? ' on' : ''), 'Aujourd’hui');
        Object.assign(e.style, { left: (o.x + o.w / 2) / m.W * 100 + '%', top: (o.ty / m.H * 100 - (mode === 'portrait' ? 2.3 : 2.45)) + '%' });
        camera.append(e); o.etiq = e;
      }
    });
    bandeau(); carnet();
  }
  /* espaces fines insécables de la typographie française (le texte inséré en JS échappe au middleware du site) */
  const typo = t => t.replace(/ ([!?;:»])/g, ' $1').replace(/« /g, '« ');
  const INSTA = 'https://www.instagram.com/casa_senso.ch';
  const jourSemaine = n => new Intl.DateTimeFormat('fr-CH', { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 11, n)));
  const vers = n => { stage.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'center' }); setTimeout(() => clic(n), reduit ? 0 : 500); };

  /* ---------- tête : l'état du jour ---------- */
  function bandeau() {
    const bt = $('b-bouton');
    bt.hidden = today === 0; $('b-lien').hidden = today !== 0;
    if (today === 0) {
      /* la veille (30 novembre, heure de Zurich, ou ?jour=0) : « demain matin » */
      const veille = reglage === '0' || new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich' }).format(new Date()) === '2026-11-30';
      $('b-quand').textContent = 'Ouverture · ' + jourSemaine(1) + ' 1er décembre';
      $('b-titre').textContent = veille ? 'La porte 1 s’ouvre demain matin' : 'La porte 1 s’ouvre le ' + jourSemaine(1) + ' matin';
      return;
    }
    const c = CONTENU[today], ouvert = vus.has(today);
    $('b-quand').textContent = 'Aujourd’hui · ' + jourSemaine(today) + ' ' + date(today);
    $('b-titre').replaceChildren(...(ouvert && c ? titreAvecEm(typo(c[0])) : [typo('La porte ' + today + ' vous attend')]));
    bt.textContent = ouvert ? 'Revoir la fenêtre ' + today : 'Ouvrir la porte ' + today;
    bt.onclick = () => vers(today);
  }

  /* ---------- le carnet des fenêtres : du plus récent au plus ancien, puis les portes à venir ---------- */
  let carnetTout = false;
  function tuile(n, cls) { const t = el('span', 'tuile' + (cls ? ' ' + cls : ''), n); t.setAttribute('aria-hidden', 'true'); return t; }
  function repere(n, mention) {
    const r = el('div', 'entree__repere');
    r.append(tuile(n, statut(n) === 'auj' ? 'tuile--jour' : ''), el('p', 'mention', mention));
    return r;
  }
  function entree(n) {
    const c = CONTENU[n], art = el('article', 'entree'); art.id = 'carnet-' + n;
    const tx = el('div', 'entree__texte');
    const h = el('h3', 'titre-serif'); h.append(...titreAvecEm(typo(c[0])));
    const mots = el('div', 'entree__mots');
    c[1].split('\n\n').forEach(par => mots.append(el('p', '', typo(par))));
    const act = el('div', 'entree__actions');
    const voir = el('button', 'lien-fleche', c[2] > 1 ? 'Voir les ' + c[2] + ' photos' : 'Voir la photo'); voir.type = 'button';
    voir.onclick = () => lire(n, 0);
    const ig = el('a', 'lien-insta', 'Sur Instagram'); ig.href = INSTA; ig.target = '_blank'; ig.rel = 'noopener';
    act.append(voir, ig);
    tx.append(h, mots, act);
    const ph = el('div', 'entree__photos');
    for (let k = 0; k < Math.min(3, c[2]); k++) {
      const b = el('button', 'entree__photo'); b.type = 'button';
      b.setAttribute('aria-label', c[0] + ', photo ' + (k + 1) + ' sur ' + c[2]);
      const im = new Image(); im.src = photo(n, k + 1); im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; im.width = 760; im.height = 950;
      b.append(im);
      if (k === 2 && c[2] > 3) b.append(el('span', 'entree__plus', '+' + (c[2] - 3)));
      b.onclick = () => lire(n, k);
      ph.append(b);
    }
    art.append(repere(n, jourSemaine(n) + ' ' + date(n)), tx, ph);
    return art;
  }
  function entreeFermee(n, titre, texte, action) {
    const art = el('article', 'entree entree--fermee'); art.id = 'carnet-' + n;
    const tx = el('div', 'entree__texte');
    tx.append(el('h3', 'titre-serif', typo(titre)), el('div', 'entree__mots'));
    tx.lastChild.append(el('p', '', typo(texte)));
    if (action) tx.append(action);
    art.append(repere(n, n === today ? 'Aujourd’hui' : jourSemaine(n) + ' ' + date(n)), tx);
    return art;
  }
  function carnet() {
    if (!$('carnet')) return; /* 30.11.2026 : carnet retiré de la page (« le plus simple possible, comme une décoration ») */
    const kids = [];
    if (today === 0) {
      const a = el('a', 'bouton bouton--action', 'Suivre @casa_senso.ch'); a.href = INSTA; a.target = '_blank'; a.rel = 'noopener';
      kids.push(entreeFermee(1, 'Le carnet commence avec la porte 1', 'Chaque matin, la fenêtre du jour viendra s’ajouter ici, avec ses photos et quelques mots de Laetitia. Elle est aussi publiée sur Instagram le jour même.', a));
    } else {
      const jours = [];
      for (let n = today; n >= 1; n--) jours.push(n);
      jours.forEach((n, i) => {
        let e;
        if (statut(n) === 'auj') {
          const b = el('button', 'bouton bouton--action', 'Ouvrir la porte ' + n); b.type = 'button'; b.onclick = () => vers(n);
          e = entreeFermee(n, 'La porte ' + n + ' est encore fermée', 'Ouvrez-la dans la maison : derrière, la table du jour et quelques mots de Laetitia.', b);
        } else if (CONTENU[n]) e = entree(n);
        else return;
        if (i > 3 && !carnetTout) e.hidden = true;
        kids.push(e);
      });
      const caches = kids.filter(k => k.hidden).length;
      if (caches) {
        const plus = el('button', 'carnet__plus', 'Revoir les ' + caches + ' fenêtres précédentes'); plus.type = 'button';
        plus.onclick = () => { carnetTout = true; carnet(); };
        kids.push(plus);
      }
    }
    $('carnet').replaceChildren(...kids);
    /* les portes à venir, en tuiles kraft */
    const av = $('a-venir'), suivants = [];
    for (let n = today + 1; n <= 24; n++) suivants.push(n);
    if (!suivants.length) return av.replaceChildren();
    const grille = el('div', 'a-venir__tuiles');
    suivants.forEach(n => {
      const b = el('button', 'a-venir__porte'); b.type = 'button';
      b.setAttribute('aria-label', 'Porte ' + n + ', s’ouvre le ' + date(n));
      b.append(tuile(n), el('span', 'a-venir__date', n + (n === 1 ? 'er' : '') + ' déc.'));
      b.onclick = () => toast(typo('La porte ' + n + ' s’ouvre le ' + jourSemaine(n) + ' ' + date(n) + '.'));
      grille.append(b);
    });
    av.replaceChildren(el('h3', 'a-venir__titre', suivants.length === 24 ? 'Les vingt-quatre portes' : 'Les prochaines portes'), grille);
  }

  /* ---------- arrivée : la pièce dans le noir, les bougies, les fenêtres étage par étage, puis la lumière ---------- */
  function allumerTout() {
    flammes.forEach(f => f.classList.add('on'));
    ampoules.forEach(a => a.classList.add('on'));
    elements.forEach(o => { o.b.classList.add('lit'); o.num.classList.add('on'); });
    stage.classList.add('bougies', 'lumiere'); stage.classList.remove('intro');
    rendre();
    elements.forEach(o => { if (statut(o.n) === 'vu') o.b.classList.add('vu'); });
    const auj = elements.find(o => statut(o.n) === 'auj');
    if (auj && auj.etiq) auj.etiq.classList.add('on');
  }
  /* lien partagé (#fenetre-6) : la fenêtre s'ouvre d'elle-même à la fin de l'arrivée, si sa date est passée */
  let lienFait = false;
  function ouvrirLien() {
    if (lienFait) return; lienFait = true;
    const m = location.hash.match(/^#fenetre-(\d{1,2})$/), n = m ? +m[1] : 0;
    if (n < 1 || n > 24) return;
    if (statut(n) === 'ferme') return toast('La fenêtre ' + n + ' s’ouvre le ' + date(n) + '.');
    plus_tard(() => clic(n), 900);
  }
  function finIntro() {
    if (introFaite) return;
    introFaite = true;
    minuteurs.forEach(clearTimeout); minuteurs = [];
    bouger(900); camera.style.transitionDuration = '900ms'; camera.style.transform = cadreFinal();
    allumerTout();
    ouvrirVus(0);
    ouvrirLien();
  }
  function ouvrirVus(delai) {
    const vues = elements.filter(o => statut(o.n) === 'vu').sort((a, b) => a.n - b.n);
    vues.forEach(o => o.b.classList.remove('vu'));
    vues.forEach((o, i) => plus_tard(() => o.b.classList.add('vu'), delai + 220 + i * 150));
  }
  function jouerIntro() {
    if (reduit) return finIntro();
    introFaite = false; occupe = false; minuteurs.forEach(clearTimeout); minuteurs = [];
    $('modal').hidden = true;
    stage.classList.add('intro'); stage.classList.remove('bougies', 'lumiere', 'focus');
    flammes.forEach(f => f.classList.remove('on'));
    ampoules.forEach(a => a.classList.remove('on'));
    elements.forEach(o => { o.b.classList.remove('lit', 'vu', 'ouvre', 'invite'); o.num.classList.remove('on'); });
    rendre();
    const m = MODES[mode];
    camera.style.transitionDuration = '0ms';
    camera.style.transform = cadre(m.centre[0], m.centre[1] + 0.02, Math.max(1, m.zoom * 0.86));
    void camera.offsetWidth;
    // 1. les bougies, une à une
    flammes.forEach((f, i) => plus_tard(() => f.classList.add('on'), 500 + i * 230));
    plus_tard(() => stage.classList.add('bougies'), 700);
    // 2. les fenêtres s'allument, du rez vers les lucarnes, puis les guirlandes
    const ordre = [3, 2, 1, 0];
    ordre.forEach((rang, k) => {
      elements.filter(o => o.rang === rang).forEach((o, j) => plus_tard(() => o.b.classList.add('lit'), 1500 + k * 420 + j * 70));
      ampoules.filter(a => a._rang === 3 - k + 0).forEach((a, j) => plus_tard(() => a.classList.add('on'), 1700 + k * 420 + j * 12));
    });
    // 3. la lumière revient, la caméra s'approche
    plus_tard(() => {
      stage.classList.add('lumiere');
      bouger(2800); camera.style.transitionDuration = '2800ms'; camera.style.transform = cadreFinal();
    }, 3700);
    // 4. les pastilles apparaissent dans l'ordre des jours
    for (let n = 1; n <= 24; n++) { const o = elements.find(e => e.n === n); plus_tard(() => o.num.classList.add('on'), 4600 + n * 45); }
    plus_tard(() => {
      introFaite = true; stage.classList.remove('intro');
      ampoules.forEach(a => a.classList.add('on'));
      rendre(); const a = elements.find(o => statut(o.n) === 'auj'); if (a && a.etiq) a.etiq.classList.add('on');
      ouvrirVus(0);
      ouvrirLien();
    }, 5900);
  }
  /* bouton « Passer » retiré le 30.11.2026 (demande de Diego) ; un clic sur une porte termine toujours l'arrivée */
  if ($('rejouer')) $('rejouer').addEventListener('click', () => { stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(jouerIntro, 400); });

  /* ---------- ouvrir une fenêtre ---------- */
  function vague(o) {
    if (reduit) return;
    const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
    ampoules.forEach(a => {
      const d = Math.hypot(a._x - cx, a._y - cy);
      a.animate([{ transform: 'translate(-50%, -50%) scale(1)', opacity: .5 }, { transform: 'translate(-50%, -50%) scale(2.6)', opacity: 1 }, { transform: 'translate(-50%, -50%) scale(1)', opacity: .5 }],
        { duration: 800, delay: d * 1.1, easing: 'ease-out' });
    });
  }
  let occupe = false;
  function clic(n) {
    if (occupe) return;
    if (!introFaite) finIntro();
    const o = elements.find(e => e.n === n), st = statut(n);
    if (st === 'ferme') {
      o.b.classList.remove('refus'); void o.b.offsetWidth; o.b.classList.add('refus');
      return toast('Patience : cette fenêtre s’ouvre le ' + date(n) + '.');
    }
    occupe = true;
    if (st === 'auj' && !vus.has(n)) {
      viser(o, 1200);
      plus_tard(() => {
        garnir(o, true);
        o.b.classList.add('ouvre', 'eclat');
        const r = o.b.getBoundingClientRect(), z = stage.getBoundingClientRect();
        eclats(r.left - z.left + r.width / 2, r.top - z.top + r.height / 2);
        vague(o);
        plus_tard(() => o.b.classList.remove('eclat'), 700);
      }, 1260);
      plus_tard(() => { occupe = false; lire(n); }, 2900);
    } else {
      viser(o, 900);
      plus_tard(() => { occupe = false; lire(n); }, 960);
    }
  }
  let mJour = 1, mK = 0, retourFocus = null;
  /* le titre : son dernier mot en italique terracotta, comme sur le site */
  function titreAvecEm(t) {
    const m = t.match(/^(.*?)(\S+?)([\s»!?.]*)$/);
    if (!m || !m[1]) return [t];
    return [m[1], el('em', '', m[2]), m[3]];
  }
  const ADRESSE = location.origin + location.pathname;
  function partage(n) {
    const c = CONTENU[n], url = ADRESSE + '#fenetre-' + n;
    const texte = 'Fenêtre ' + n + ' du calendrier de l’Avent Casa Senso' + (c ? ' : ' + c[0].replace(/[«»]/g, '').trim() : '');
    $('p-whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(texte + ' ' + url);
    $('p-facebook').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    $('p-pinterest').href = 'https://pinterest.com/pin/create/button/?url=' + encodeURIComponent(url) + '&description=' + encodeURIComponent(texte) + (c ? '&media=' + encodeURIComponent(new URL(photo(n, 1), location.href).href) : '');
    $('p-pinterest').hidden = !c;
    $('p-natif').hidden = !navigator.share;
    $('p-natif').onclick = () => navigator.share({ title: 'Casa Senso · fenêtre ' + n, text: texte, url }).catch(() => {});
    $('p-copier').onclick = () => {
      const ok = () => toast('Lien copié : collez-le où vous voulez.');
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, () => toast(url)); else toast(url);
    };
  }
  function lire(n, k = 0) {
    retourFocus = document.activeElement; mJour = n; mK = k;
    vus.add(n);
    const c = CONTENU[n];
    $('m-quand').textContent = 'Fenêtre ' + n + ' · ' + date(n);
    $('m-titre').replaceChildren(...titreAvecEm(c ? typo(c[0]) : 'Planche à venir'));
    $('m-texte').textContent = c ? typo(c[1]) : 'Les photos de ce jour arriveront le ' + date(n) + '.';
    $('m-insta').setAttribute('aria-label', 'Voir la fenêtre ' + n + ' sur Instagram');
    const nb = c ? c[2] : 0;
    $('m-vignettes').replaceChildren(...Array.from({ length: nb }, (_, i) => {
      const v = el('button', 'vignette'); v.type = 'button'; v.setAttribute('aria-label', 'Photo ' + (i + 1) + ' sur ' + nb);
      const im = new Image(); im.src = photo(n, i + 1, true); im.alt = ''; v.append(im);
      v.onclick = () => { mK = i; photoModal(); };
      return v;
    }));
    $('m-defile').hidden = $('m-compte').hidden = nb < 2;
    partage(n);
    photoModal();
    $('modal').hidden = false; $('m-fermer').focus();
  }
  function photoModal() {
    const c = CONTENU[mJour], box = $('m-photo');
    if (!c) { box.replaceChildren(el('p', 'vide', 'La planche du ' + date(mJour) + ' arrivera ici.')); return; }
    const nb = c[2], img = new Image(); img.src = photo(mJour, mK + 1); img.alt = c[0] + ', photo ' + (mK + 1) + ' sur ' + nb;
    box.replaceChildren(img);
    $('m-compte').textContent = 'Photo ' + (mK + 1) + ' sur ' + nb;
    const vs = [...$('m-vignettes').children];
    vs.forEach((v, i) => v.setAttribute('aria-current', String(i === mK)));
    const v = vs[mK], bande = $('m-vignettes');
    if (v) bande.scrollTo({ left: v.offsetLeft - (bande.clientWidth - v.offsetWidth) / 2, behavior: reduit ? 'auto' : 'smooth' });
    for (let k = 1; k <= nb; k++) if (k !== mK + 1) new Image().src = photo(mJour, k);
  }
  const pas = d => { const c = CONTENU[mJour]; if (!c) return; mK = (mK + d + c[2]) % c[2]; photoModal(); };
  $('m-prec').onclick = () => pas(-1);
  $('m-suiv').onclick = () => pas(1);
  function fermer() {
    $('modal').hidden = true;
    const o = elements.find(e => e.n === mJour);
    if (o) { o.b.classList.remove('ouvre'); o.b.classList.add('vu'); }
    rendre(); revenir();
    if (retourFocus) retourFocus.focus({ preventScroll: true });
  }
  $('m-fermer').onclick = fermer;
  $('modal').addEventListener('click', e => { if (e.target.id === 'modal') fermer(); });
  document.addEventListener('keydown', e => {
    if ($('modal').hidden) return;
    if (e.key === 'Escape') fermer();
    const c = CONTENU[mJour]; if (!c) return;
    if (e.key === 'ArrowRight') pas(1);
    if (e.key === 'ArrowLeft') pas(-1);
  });
  let x0 = null;
  $('m-photo').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  $('m-photo').addEventListener('touchend', e => {
    const c = CONTENU[mJour]; if (x0 == null || !c) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) pas(dx < 0 ? 1 : -1);
  });

  /* ---------- démo ---------- */
  document.querySelectorAll('.demo button[data-d]').forEach(b => {
    b.addEventListener('click', () => {
      today = +b.dataset.d; vus.clear();
      document.querySelectorAll('.demo button[data-d]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      elements.forEach(o => o.b.classList.remove('vu', 'ouvre'));
      rendre();
      if (introFaite) ouvrirVus(0);
    });
  });

  /* barre de démo : seulement avec ?jour=N dans l'adresse (pour essayer une date avant décembre) */
  if (reglage != null) {
    $('demo').hidden = false;
    document.querySelectorAll('.demo button[data-d]').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.d === today)));
  }

  /* ---------- relief : la scène suit doucement la souris ---------- */
  const souris = { x: -1e4, y: -1e4 };
  if (!reduit && matchMedia('(hover: hover)').matches) {
    stage.addEventListener('pointermove', e => {
      const z = stage.getBoundingClientRect(), u = (e.clientX - z.left) / z.width - .5, v = (e.clientY - z.top) / z.height - .5;
      tilt.style.transform = `translate(${-u * .5}%, ${-v * .4}%) scale(1.012)`;
    });
    stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }
  stage.addEventListener('pointermove', e => { const z = stage.getBoundingClientRect(); souris.x = e.clientX - z.left; souris.y = e.clientY - z.top; });
  stage.addEventListener('pointerleave', () => { souris.x = souris.y = -1e4; });

  /* ---------- poussières dorées : elles flottent dans la lumière, s'écartent sous la souris, jaillissent à l'ouverture ---------- */
  const cv = $('poussiere'), cx = cv.getContext('2d');
  let W = 0, H = 0, R = 1, grains = [], etincelles = [];
  function tailleCanvas() {
    R = Math.min(2, devicePixelRatio || 1);
    const z = stage.getBoundingClientRect(); W = cv.width = Math.round(z.width * R); H = cv.height = Math.round(z.height * R);
    const nb = Math.round(Math.min(45, z.width * z.height / 18000));
    grains = Array.from({ length: nb }, () => nouveauGrain(false));
  }
  function nouveauGrain(bas) {
    return { x: Math.random() * W, y: bas ? H + 10 * R : Math.random() * H, r: (Math.random() * 1.3 + .4) * R, v: (Math.random() * .18 + .05) * R,
      a: Math.random() * .3 + .08, ph: Math.random() * 6.28, f: Math.random() * .8 + .3, vx: 0, vy: 0 };
  }
  function eclats(px, py) {
    if (reduit) return;
    for (let i = 0; i < 46; i++) {
      const an = Math.random() * Math.PI * 2, v = (Math.random() * 2.2 + .5) * R;
      etincelles.push({ x: px * R, y: py * R, vx: Math.cos(an) * v, vy: Math.sin(an) * v - .9 * R, l: 1, r: (Math.random() * 1.6 + .6) * R });
    }
  }
  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(stage);
  function tick() {
    if (visible) {
      cx.clearRect(0, 0, W, H);
      const lum = stage.classList.contains('bougies') ? 1 : .25, mx = souris.x * R, my = souris.y * R;
      for (const g of grains) {
        g.ph += .01 * g.f;
        const dx = g.x - mx, dy = g.y - my, d2 = dx * dx + dy * dy, ray = 90 * R;
        if (d2 < ray * ray) { const d = Math.sqrt(d2) || 1, fo = (1 - d / ray) * .9 * R; g.vx += dx / d * fo; g.vy += dy / d * fo; }
        g.vx *= .94; g.vy *= .94;
        g.x += Math.sin(g.ph) * .25 * R + g.vx; g.y -= g.v - g.vy;
        if (g.y < -10 * R) Object.assign(g, nouveauGrain(true));
        if (g.x < -10 * R) g.x = W + 5 * R; else if (g.x > W + 10 * R) g.x = -5 * R;
        const scint = .6 + .4 * Math.sin(g.ph * 3);
        cx.fillStyle = `rgba(255, 214, 150, ${g.a * scint * lum})`;
        cx.beginPath(); cx.arc(g.x, g.y, g.r, 0, 6.283); cx.fill();
      }
      etincelles = etincelles.filter(p => p.l > 0);
      for (const p of etincelles) {
        p.x += p.vx; p.y += p.vy; p.vy += .03 * R; p.vx *= .982; p.l -= .011;
        cx.fillStyle = `rgba(255, 220, 160, ${Math.max(0, p.l) * .9})`;
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------- mode (ordinateur / téléphone) et démarrage ---------- */
  const mq = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1)');
  function choisirMode() {
    const nouveau = mq.matches ? 'portrait' : 'paysage';
    if (nouveau === mode) return;
    mode = nouveau; construire();
    camera.style.transitionDuration = '0ms'; camera.style.transform = cadreFinal();
    tailleCanvas();
  }
  mq.addEventListener ? mq.addEventListener('change', choisirMode) : mq.addListener(choisirMode);
  addEventListener('resize', () => { clearTimeout(tailleCanvas._t); tailleCanvas._t = setTimeout(tailleCanvas, 200); });
  mode = mq.matches ? 'portrait' : 'paysage';
  construire();
  camera.style.transitionDuration = '0ms';
  camera.style.transform = cadre(MODES[mode].centre[0], MODES[mode].centre[1] + 0.02, Math.max(1, MODES[mode].zoom * 0.86));
  tailleCanvas();
  if (!reduit) tick();
  // l'arrivée se joue quand l'image est chargée et la scène bien à l'écran
  let pret = false, vu = false, lance = false;
  const go = () => { if (lance || !pret || !vu) return; lance = true; jouerIntro(); };
  const charge = () => { pret = true; go(); };
  if (fond.complete && fond.naturalWidth) charge(); else { fond.addEventListener('load', charge, { once: true }); setTimeout(charge, 3000); }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(e => { if (e[0].intersectionRatio >= .5) { io.disconnect(); vu = true; go(); } }, { threshold: [0, .25, .5, .75, 1] });
    io.observe(stage);
  } else { vu = true; go(); }
  [MODES.paysage.img, MODES.portrait.img, MODES.paysage.int.src, MODES.portrait.int.src].forEach(s => { new Image().src = s; });
})();
