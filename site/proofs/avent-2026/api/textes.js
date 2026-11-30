// Titres et textes des 24 posts de la Maison de l'Avent (page /feed/).
// GET  /api/textes        → { "1": { titre, texte, modifie }, ... }  (lecture libre)
// PUT  /api/textes        → corps { jour, titre, texte }, en-tête x-cle = AVENT_CLE (écriture)
// Chaque enregistrement crée un nouveau fichier daté textes/jNN/<horodatage>.json (jamais de remplacement :
// pas de lecture périmée, et l'historique reste). La lecture renvoie le plus récent de chaque jour.
// Stockage Vercel Blob relié au projet (BLOB_READ_WRITE_TOKEN).
import { put, list, get } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';

const PREFIXE = 'textes/';
const MAX_TITRE = 150;
const MAX_TEXTE = 2200; // limite d'une légende Instagram
let acces = 'private'; // bascule sur 'public' si le stockage est public

const chemin = (n, quand) => PREFIXE + 'j' + String(n).padStart(2, '0') + '/' + quand.replace(/[:.]/g, '-') + '.json';

function cleValide(recue) {
  const attendue = process.env.AVENT_CLE || '';
  if (!attendue || typeof recue !== 'string') return false;
  const a = Buffer.from(recue), b = Buffer.from(attendue);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function lireTexte(pathname) {
  const r = await get(pathname, { access: acces, useCache: false });
  if (!r || r.statusCode !== 200) return null;
  return JSON.parse(await new Response(r.stream).text());
}

async function ecrire(pathname, contenu) {
  const options = { contentType: 'application/json', addRandomSuffix: false, cacheControlMaxAge: 60 };
  try {
    return await put(pathname, contenu, { ...options, access: acces });
  } catch (e) {
    if (acces === 'private' && /access|public/i.test(String(e && e.message))) {
      acces = 'public';
      return await put(pathname, contenu, { ...options, access: acces });
    }
    throw e;
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const blobs = [];
      let cursor;
      do {
        const page = await list({ prefix: PREFIXE, cursor, limit: 1000 });
        blobs.push(...page.blobs); cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      const dernier = {}; // jour → fichier le plus récent (les noms datés se trient dans l'ordre)
      for (const b of blobs) {
        const m = b.pathname.match(/^textes\/j(\d{2})\/[^/]+\.json$/);
        if (m && (!dernier[m[1]] || b.pathname > dernier[m[1]].pathname)) dernier[m[1]] = b;
      }
      const sortie = {};
      await Promise.all(Object.entries(dernier).map(async ([jj, b]) => {
        const m = [null, jj];
        let doc = null;
        try { doc = await lireTexte(b.pathname); }
        catch (e) { if (acces === 'private') { acces = 'public'; doc = await lireTexte(b.pathname); } else throw e; }
        if (doc) sortie[Number(m[1])] = doc;
      }));
      return res.status(200).json(sortie);
    }

    if (req.method === 'PUT') {
      if (!cleValide(req.headers['x-cle'])) return res.status(403).json({ erreur: 'cle' });
      const corps = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const n = Number(corps.jour);
      const titre = corps.titre ?? '';
      const texte = corps.texte ?? '';
      if (!Number.isInteger(n) || n < 1 || n > 24 || typeof titre !== 'string' || typeof texte !== 'string'
        || titre.length > MAX_TITRE || texte.length > MAX_TEXTE) {
        return res.status(400).json({ erreur: 'donnees' });
      }
      const doc = { titre, texte, modifie: new Date().toISOString() };
      await ecrire(chemin(n, doc.modifie), JSON.stringify(doc));
      return res.status(200).json(doc);
    }

    res.setHeader('Allow', 'GET, PUT');
    return res.status(405).json({ erreur: 'methode' });
  } catch (e) {
    console.error('api/textes', e && e.name, e && e.message);
    return res.status(500).json({ erreur: 'stockage' });
  }
}
