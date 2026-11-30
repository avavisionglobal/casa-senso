# Site casa-senso.ch en code · contrat de projet

Version 1 · 13.11.2026 · stade : reproduction du site Wix actuel.

## Décision et périmètre

- **Demande de Diego (13.11.2026)** : « faire exactement le même site web » que https://www.casa-senso.ch/ (Wix Studio), en code. Suite de la décision du 12.11 (bascule Wix → code, `docs/decisions-strategie.md`).
- **Direction retenue** : le site actuel est la référence unique et dominante. Pas de deux pistes : la direction est fixée par Diego. Aucun texte réécrit, aucune section ajoutée ou retirée.
- **Pages** (mêmes adresses que Wix, pas de redirection) : `/`, `/agence`, `/prestations`, `/realisations`, `/contact`, `/politique-de-confidentialite`.
- **Écarts volontaires avec Wix** (corrections, pas des choix de style) :
  1. Lien téléphone : `tel:+41766150943` (numéro affiché et déclaré dans le balisage LocalBusiness) au lieu de `0041793769512`. Audit du 27.10, P0. **À confirmer par Laetitia.**
  2. Bouton « Prendre rendez-vous » du menu mobile : `studio@casa-senso.ch` au lieu de `hello@re-new.ch`. Audit P0.
  3. Toutes les pages indexables (pas de `noindex`). Audit P0. L'aperçu Vercel, lui, reste en `noindex` tant que le domaine n'est pas basculé.
  4. Tablette (750–1000 px) : Wix affiche des mises en page cassées (mot coupé « Compose r », grands vides). On applique la mise en page mobile, élargie.
  5. Le texte défilant (marquee) masqué dans Wix et les images de modèle Wix inutilisées ne sont pas reproduits.
- **Adresse** : affichée telle quelle (« 2000 Neuchatel » / « 2000 Neuchâtel »). Écart avec Rue de la Cure 18, 2035 Corcelles signalé à Laetitia (audit P1), non corrigé sans sa réponse.

## Stack

- Astro (statique), dossier `site/` du dépôt `~/brandiamemory/casa-senso`. Hébergement prévu : Vercel (racine du projet : `site`).
- Formulaire : fonction Vercel `api/contact.js` → envoi par Resend à studio@casa-senso.ch. Clé `RESEND_API_KEY` à créer ; sans clé, le formulaire affiche un message d'erreur avec le lien e-mail.
- Prévisualisation : `cd site && npm install && npm run dev` (http://localhost:4321).

## Sources

- Relevé du site Wix du 13.11.2026 : `sources/site-wix-2026-11-13/` (captures 1440 et 390 px, HTML rendu, textes, styles calculés, images d'origine, polices).
- Textes : repris mot pour mot de ce relevé (y compris ponctuation et majuscules).
- Images : originaux téléchargés depuis le stockage Wix (`images/`), mêmes cadrages (`object-fit: cover`, centre).

## Typographie (relevée sur le site)

| Rôle | Police Wix | Police utilisée | Licence |
| --- | --- | --- | --- |
| Titres de page, titre accueil | PP Hatton Medium (fichier importé dans Wix) | même fichier | **Commerciale (Pangram Pangram). Licence web à vérifier avant mise en ligne.** |
| « Le plaisir de choisir… » accueil | PP Hatton Ultralight, graissé par le navigateur | même fichier, même graissage | idem |
| Textes, boutons, menu | Wix Madefor Display / Text | mêmes polices, version libre (Fontsource) | OFL |
| « Avant - Après » | Linotype Didot Italic (bibliothèque Wix) | Bodoni Moda Italic | OFL. Didot n'est licenciée que dans Wix |

## Contrat visuel (PASS/FAIL au rendu)

| Critère | PASS | FAIL |
| --- | --- | --- |
| Fidélité de composition | À 1440 et 390 px, chaque section a la même position, la même taille de texte et le même cadrage photo que la capture Wix correspondante (écart de quelques pixels toléré). | Bloc déplacé, texte qui revient à la ligne ailleurs de façon visible, photo recadrée sur un autre sujet. |
| Textes | Identiques au relevé, mot pour mot. | Mot changé, ajouté ou manquant. |
| Interactions | Menu fixe, survols (menu gris, bouton noir ↔ contour), apparitions au défilement, menu mobile plein écran. | Interaction absente ou différente. |
| Lisibilité | Aucun mot coupé, aucun chevauchement de 360 à 1920 px. | Mot coupé, texte sur texte, défilement horizontal. |
| Liens | Téléphone, e-mail, pages, rendez-vous mènent aux bonnes destinations. | Lien mort ou vers une autre adresse. |

## Restes à faire avant bascule

- Licence PP Hatton (Laetitia, Julien Doutaz ou Steve) ; à défaut, acheter la licence web ou choisir une police de remplacement.
- Confirmer le numéro de téléphone et l'adresse.
- Clé Resend et test d'envoi réel du formulaire.
- GA4, Search Console, pixel Meta et suivi du formulaire (décision du 12.11).
- Accès GoDaddy pour les enregistrements A / CNAME (ne pas toucher aux MX).

## Revue du rendu · 13.11.2026 (version 1)

Méthode : captures pleine page du site Wix et du site codé à 1440 px et 390 px, comparées côte à côte, plus mesures pixel (positions des titres, filets, pied de page, cadrages photo).

| Page | Hauteur Wix / code (1440 px) | Hauteur Wix / code (390 px) |
| --- | --- | --- |
| Accueil | 2342 / 2346 | 2540 / 2544 |
| L'agence | 1912 / 1914 | 2521 / 2522 |
| Prestations | 2273 / 2276 | 3396 / 3398 |
| Réalisations | 3614 / 3617 | 3360 / 3362 |
| Contact | 1273 / 1276 | 1891 / 1892 |
| Politique de confidentialité | 1739 / 1745 | 2102 / 2104 |

| Critère | Verdict | Note |
| --- | --- | --- |
| Fidélité de composition | PASS | Mêmes retours à la ligne, mêmes positions à quelques px. Le gras « fabriqué » de Wix (Madefor déclarée en 400) est reproduit. Points focaux Wix appliqués (portrait 34 %, réalisations 100 % / 10 %). |
| Textes | PASS | Repris mot pour mot. Seul changement : texte alternatif « Après » de la chambre d'enfant (Wix indiquait « Avant »). |
| Interactions | PASS | En-tête fixe, survols, menu mobile plein écran (Échap, fermeture à la navigation), apparitions au défilement (fondu, montée, glissé) avec respect de « réduire les animations ». |
| Lisibilité | PASS | Aucun défilement horizontal de 360 à 1920 px ; tablette 768 / 1024 px propre. |
| Liens | PASS | Pages internes 200 ; e-mail studio@ partout ; téléphone +41 76 615 09 43. |
| Formulaire | NON VÉRIFIÉ | Validation et messages testés ; envoi réel impossible sans clé Resend et déploiement Vercel. |
| « Avant - Après » | Écart assumé | Bodoni Moda Italic au lieu de Linotype Didot (licence Wix). |

## Accueil v2 · 13.11.2026 (proposition, à valider par Diego)

- **Demande de Diego** : revoir l'accueil sur l'architecture des sections de https://www.madah.fr/ (référence dominante, fiche `contrast-web-references/fiches/REF-0050-madah.md`), sans toucher à la DA du site ; améliorer le grand visuel, les sections et les images.
- **DA conservée** : PP Hatton et Madefor, noir sur blanc, boutons-pilules à flèche et pilule noire de l'en-tête, en-tête et pied de page inchangés. Seule couleur ajoutée : l'olive #404734, déjà présente dans le site Wix.
- **Ancienne version** : `site/proofs/index-reproduction-wix-2026-11-13.astro`.

| Section | Hésitation du visiteur | Ce qui la lève | Source |
| --- | --- | --- | --- |
| Grand visuel (4 photos de Cannes en fondu, pause possible) | « Est-ce que ce qu'elle fait me plaît ? » | Photos pro HD, nom du lieu et de la pièce | SwissTransfer du 08.11 (HD-30, 28, 23, 7) |
| Intro | « Que fait-elle exactement ? » | Textes du site actuel | site Wix |
| Mes dernières réalisations | « A-t-elle vraiment des projets aboutis ? » | Une ligne par projet : Cannes, maison de famille, avant / après | photos HD Cannes et Corcelles, paires avant/après du site |
| Citation | « Qui est derrière ? » | Les mots de Laetitia | son e-mail du 08.11 (écrit pour la page QLIQ) |
| Vous avez un projet ? | « Comment je commence ? » | Rendez-vous, devis gratuit, lien vers les prestations | « Demander un devis gratuit… » du site ; reste proposé |
| Instagram | « Est-ce qu'elle est active ? » | 4–5 photos, lien vers @casa_senso.ch | photos HD |

**Textes proposés par Contrast (à faire valider par Laetitia)** : « Mes dernières réalisations », « L'appartement de Cannes », « La maison de famille », « Vous avez un projet ? Parlons-en ensemble. », « Une pièce à repenser, une maison à aménager ou des locaux à mettre en valeur : dites-moi en quelques lignes ce que vous imaginez, je vous recontacte rapidement. », « Suivez mes projets sur Instagram », « Suivez-moi », légendes du diaporama.

**Écarté faute de preuve** : avis clients (pas d'avis Google), presse.

**Limites** : « Voir le projet » mène à la page Réalisations, qui ne présente pas encore la maison de famille ni les photos HD de Cannes : pages projet à créer. La citation a été écrite pour QLIQ : demander à Laetitia si elle veut la réutiliser.

Revue du 13.11 : ordinateur 1440, tablette 820, mobile 390 relus visuellement ; aucun défilement horizontal de 360 à 1920 px ; aucune erreur console ; liens internes 200. Lisibilité : titres posés sur un encart blanc (le texte noir directement sur les photos claires ne passait pas).

## Accueil v3 et charte commune · 13.11.2026 (proposition, à valider par Diego)

- **Demande de Diego** : « pas fan », beaucoup plus épuré ; reprendre la DA des réseaux sociaux (l'artefact) comme charte du site ; garder la mise en page de base (ordre madah.fr) mais des sections mieux composées, des animations plus modernes, que ça fasse « décoration d'intérieur » ; le carrousel du grand visuel est bien, mais sans le compteur « 01 / 04 · L'appartement de Cannes · le salon » et il tourne en continu, sans bouton d'arrêt. Références : captures de madah.fr (cartes arrondies, pilules terracotta « Voir le projet », titre avec un mot en couleur).
- **Charte appliquée à tout le site** (variables de `global.css`, les anciennes pointent vers les nouvelles) : Lora pour les titres avec un mot en italique terracotta, League Spartan pour le texte et les menus, fond crème #FAF7F0, encre #1E1A17, accent terracotta #9A5636, olive #404734 pour la citation, cartes beiges #F1EAE0, coins arrondis 16 px, dessins au trait des réseaux sociaux (fauteuil, porte ouverte, bâtisse). **PP Hatton n'est plus utilisée** (licence non confirmée) ; ses fichiers restent dans `public/fonts/` et devront être retirés avant la mise en ligne.
- **Accueil** : grand visuel en fondu continu avec lent zoom, titre « De l'idée à la *réalisation* » posé sur la photo (dégradé doux en bas), plus d'encart blanc, de compteur ni de pause (diaporama arrêté si « réduire les animations » est demandé). Intro centrée avec dessin au trait ; mosaïque de projets arrondie, nom du projet en Lora sur la photo et pilule terracotta ; citation dans un bloc olive arrondi avec dessin ; carte projet beige avec dessin de porte ouverte ; Instagram en vignettes arrondies. Textes inchangés.
- **Animations** : apparition en montée décalée (data-stagger), images qui se découvrent de bas en haut avec léger dézoom (data-anim="reveal"), zoom au survol des projets, soulignés animés, flèche des boutons qui pivote, ombre de l'en-tête au défilement. Tout est désactivé avec « réduire les animations ».
- **En-tête** : crème translucide, menu en capitales espacées avec soulignement animé, bouton « Prendre rendez-vous » terracotta. Pied de page beige.
- **Versions précédentes** : `proofs/index-v2-madah-2026-11-13.astro`, `proofs/index-reproduction-wix-2026-11-13.astro`.

Revue du 13.11 (local, http://localhost:4321) : accueil 1440 et 390 px relu visuellement ; aucun défilement horizontal ; aucune erreur console ; pages L'agence, Prestations, Réalisations, Contact relues à 1440 px avec la nouvelle charte (mises en page Wix conservées, à retravailler page par page si validé). NON VÉRIFIÉ : tablette 820 px, pages intérieures en mobile.

### Retours du 13.11 (2) · Avant / après retiré, 3 grands visuels à comparer
- La rangée « Avant / Après » de l'accueil est retirée (demande de Diego).
- Page de travail `/apercu-heros` (hors index, **à supprimer avant la mise en ligne**) : grand visuel actuel + 3 versions. A · Éditorial partagé (texte sur le crème à gauche, diaporama arrondi à droite avec un grand arrondi en bas à gauche, bouton prestations). B · Couverture de livre (grand titre centré au-dessus, photo encadrée en dessous, arche sur mobile). C · Bande vivante (titre centré, bande de photos arrondies décalées qui défile lentement en continu). Relu à 1440 et 390 px, sans erreur ni défilement horizontal.
- **13.11, Diego : « La B go ! »** Grand visuel B « Couverture de livre » appliqué à l'accueil (mention « Casa Senso · Laetitia Rein », titre centré, sous-titre, diaporama continu encadré à coins arrondis de 40 px, arche sur mobile ; apparition en montée au chargement). Relu à 1440 et 390 px, sans erreur.
- **13.11, Diego : « je souhaite quand même une grande image »** : photo du grand visuel agrandie (marges de 20 px, hauteur d'un écran moins l'en-tête, jusqu'à 1000 px ; 72 % de l'écran sur mobile), titre resserré au-dessus. Relu à 1440 et 390 px.
- **13.11, Diego : « je veux vraiment la photo comme avant en grand avec un texte par-dessus ; pas de texte en haut »** : retour au grand visuel plein écran (diaporama continu, lent zoom, titre et phrase posés en bas à gauche sur un dégradé doux). La version B est abandonnée. Relu à 1440 et 390 px.
- **13.11, Diego : texte du grand visuel pas assez visible, pas fan de sa place** : page `/apercu-heros` refaite avec 4 placements sur la photo plein écran (1 au milieu avec voile léger, 2 au milieu dans un cadre de verre dépoli foncé, 3 à gauche au milieu de la hauteur avec dégradé latéral, 4 en bas au centre très grand sur dégradé plus marqué). Relu à 1440 et 390 px, sans erreur. En attente du choix.

## L'agence v3 · 13.11.2026 (proposition, à valider par Diego)
- **Demande de Diego** : refonte de la page L'agence, garder la photo actuelle de Laetitia, ajouter des iconographies, dans l'esprit de l'artefact réseaux sociaux et de l'accueil v3.
- **Composition** (textes du site inchangés, seulement redistribués) : ouverture (mention « L'agence », titre Lora « Des espaces qui *inspirent*. Des projets sans contraintes. », texte d'intro à droite) · portrait de Laetitia en arche (forme des couvertures des réseaux sociaux) avec son texte et la phrase « Une seule interlocutrice… » mise en avant · « Imaginer. Composer. *Déléguer.* » en 3 cartes numérotées avec dessins au trait (nuancier, console composée, porte ouverte) · bande olive avec la bâtisse et « Parce que chaque détail mérite toute notre attention… », boutons Prendre rendez-vous et Voir mes réalisations.
- **Ajouts de libellés** : mentions « L'agence », « Laetitia Rein · fondatrice », lien « Voir mes réalisations », numéros 01–03.
- **Animations** : montée décalée, photo qui se découvre, cartes qui se soulèvent au survol, dessins qui bougent légèrement.
- Ancienne version : `proofs/agence-reproduction-wix-2026-11-13.astro`.
- Revue : 1440, 820, 390 et 360 px, aucune erreur, aucun défilement horizontal (corrigé : la photo débordait de 15 px sur mobile).
- **13.11, Diego : ouverture de L'agence « trop gros, il faut simple et efficace »** : une seule colonne, titre Lora 48 px sur une ligne (« Des espaces qui *inspirent*. »), « Des projets sans contraintes. » en petit gris, texte d'intro dessous ; marges réduites. Relu à 1440 et 390 px.

## L'agence v4 · 13.11.2026 (proposition, à valider par Diego)
- **Demande de Diego** : « pas fan » de la v3 ; reprendre le système de lignes du site en ligne et la séparation par couleur ; textes et photo mal alignés ; photo de Laetitia pas nette.
- **Structure** : en-tête comme le site en ligne (titre « L'agence » 56 px, sous-titre « Des espaces qui *inspirent*. Des projets sans contraintes. », filet noir pleine largeur qui se trace, texte d'intro) · bande beige « Une approche en *3 temps* » : une ligne par temps séparée par des filets (numéro, dessin au trait, titre, texte), devise · portrait de Laetitia (rectangle arrondi) et son texte, la phrase « Une seule interlocutrice… » sous un filet · bande olive inchangée.
- **Alignement** : tous les blocs partent de la même marge (60 px ordinateur, 20 px mobile), contenu limité à 1320 px. Vérifié par mesure.
- **Photo** : `agence-laetitia-hd.jpg`, recadrage 4:5 de l'original « fairment-8 » (séance pro, 7008 × 4672 px, WeTransfer du 05.11, même décor que l'ancienne photo). Ancienne photo floue non utilisée.
- Revue : 1440 et 390 px, aucune erreur, aucun défilement horizontal.

## Prestations v4 · 13.11.2026 (proposition, à valider par Diego)
- **Décision de Diego** (« ok go ») : pas une page par prestation ; une page d'orientation + deux pages par public. Raisons : les 3 prestations sont les étapes d'un même accompagnement ; volumes faibles (audit 27.10 : « décoration d'intérieur » 140/mois CH, « aménagement intérieur » 90, requêtes « Neuchâtel » sous le seuil) ; particuliers et pros n'ont ni les mêmes attentes, ni les mêmes preuves, ni les mêmes recherches (« aménagement bureau » 110/mois CH) ; campagnes Meta séparées. madah.fr (référence) : une seule page « Missions ».
- **Pages** : `/prestations` (inchangée d'adresse) : en-tête à filet, « Pour *qui* ? » avec deux grandes cartes photo, « Ce que je *fais* pour vous » (3 lignes, dessins au trait), « À chaque envie… » en pastilles, bande olive. `/prestations/particuliers` : espaces (mosaïque photo, « Valorisation de biens après succession » en carte texte sans photo), accompagnement, « Quelques *réalisations* » (Cannes, maison de famille), bande olive. `/prestations/professionnels` : lieux en lignes numérotées avec dessin du comptoir, cas ICHI Ramen Shop (3 photos pro, ses mots du document « projet restaurant »), accompagnement, bande olive.
- **Composants partagés** : `PageTete` (titre, filet qui se trace, texte), `Lignes` (bande à filets), `BandeOlive` ; classe `.conteneur` (une seule marge gauche). Données : `src/data/prestations.ts` (textes du site actuel).
- **Textes** : ceux du site actuel. Ajouts de Contrast : « Pour qui ? », « Découvrir », « Ce que je fais pour vous », « Comment je vous accompagne », « Les espaces que je repense », « Les lieux que j'aménage », « Quelques réalisations », phrases d'introduction des bandes, liens croisés. Corrigé : « Ils m'ont fait confiance » retiré (Cannes est son propre appartement).
- **À obtenir avant mise en ligne** : accord du restaurant ICHI (photos et nom) ; réponses de Laetitia sur le home staging et d'éventuelles formules ; pas de FAQ tant qu'on n'a pas ses réponses.
- Ancienne version : `proofs/prestations-reproduction-wix-2026-11-13.astro`. Menu : « Prestations » actif aussi sur les sous-pages.
- Revue : 3 pages à 1440 et 390 px, statut 200, aucune erreur, aucun défilement horizontal, alignement vérifié par mesure (60 / 20 px).

## Site complet dans la nouvelle DA · 13.11.2026 (proposition, à valider par Diego)
- **Demande de Diego** : « tout refaire dans cette DA, garder la mise en page, je te fais confiance ».
- **Accueil** : texte du grand visuel centré sur la photo (option 1 de `/apercu-heros`, recommandée par Contrast) : mention « Casa Senso · Neuchâtel », titre, phrase, voile radial léger. La page de comparaison `/apercu-heros` reste (hors index) et **doit être supprimée avant la mise en ligne**.
- **Réalisations** : en-tête à filet, trio de photos arrondies, bande beige « Avant · *Après* » (une ligne numérotée par paire : Dressing, Chambre d'enfant, Coin cheminée ; étiquettes Avant / Après), grande photo de la cuisine, bande olive « Et si votre intérieur était le *prochain* ? » (phrase proposée par Contrast).
- **Contact** : en-tête « Me contacter · Parlons de votre *projet* », coordonnées dans une carte beige avec le fauteuil dessiné, formulaire à libellés en capitales, bouton terracotta. Logique d'envoi inchangée (Resend, clé à créer).
- **Politique de confidentialité** : en-tête à filet, titres en Lora séparés par des filets. Texte inchangé.
- **Polices** : seules League Spartan et Lora sont chargées. PP Hatton (licence non confirmée), Madefor et Bodoni sont retirées du projet (fichiers et paquets).
- Anciennes versions : `proofs/*-reproduction-wix-2026-11-13.astro`.
- Revue : 8 pages × 1440 et 390 px : statut 200, aucune erreur console, aucun défilement horizontal, aucune image manquante ; `astro build` OK (9 pages, dont `/apercu-heros`).

## Contact v5 · 13.11.2026
- **Demande de Diego** : améliorer le formulaire ; « Prendre rendez-vous » doit mener au formulaire ; le fauteuil dessiné apparaissait dans un fond clair bizarre.
- **Fauteuil** : détouré (`contact-fauteuil.png`, fond transparent), posé directement sur la carte beige.
- **Formulaire** (`#formulaire`) : titre « Prendre *rendez-vous* » ; « Vous êtes » Particulier / Professionnel (pastilles, obligatoire) ; « Votre projet » en pastilles à choix multiples (les 3 prestations + « Je ne sais pas encore ») ; prénom, nom, e-mail, téléphone facultatif ; « Votre projet en quelques lignes » avec exemple ; bouton « Envoyer ma demande → » et « Demander un devis gratuit et sans engagement ». Le champ « Sujet » est supprimé : il est composé automatiquement (profil · projets). Sur mobile, le formulaire passe avant les coordonnées.
- **API** (`api/contact.js`) : champs obligatoires prénom, nom, e-mail, message ; facultatifs sujet, profil, projet, téléphone (repris dans l'e-mail envoyé à Laetitia).
- **Liens** : tous les « Prendre rendez-vous » (en-tête, menu mobile, accueil, agence, bandes olive) mènent à `/contact#formulaire` ; depuis les pages Particuliers et Professionnels, le profil est présélectionné (`?profil=…`).
- Revue : clic en-tête → formulaire ; lien de la page pros → profil « Professionnel » coché ; validation des champs vides ; 1440 et 390 px sans erreur ni débordement ; build OK. Envoi réel toujours NON VÉRIFIÉ (clé Resend).

## Animation d'entrée, bande de photos, pied de page · 13.11.2026
- **Demande de Diego** : une animation d'entrée sympa ; des photos qui défilent en bas des Réalisations ; un pied de page sur le modèle du site crème (captures fournies).
- **Animation d'entrée** (`Base.astro`, `global.css`) : voile crème, le logo se dévoile de gauche à droite, un filet terracotta se trace, mention « Aménagement & décoration · Neuchâtel », puis le voile se lève comme un rideau et la page monte légèrement (≈ 2,5 s). Une fois par visite (sessionStorage), jamais avec « réduire les animations », un clic la passe.
- **Réalisations** : bande de 9 photos bord à bord qui défile en continu juste avant le pied de page (pause au survol, arrêtée avec « réduire les animations »).
- **Pied de page** (toutes les pages) : grand logo ; colonnes « me contacter ? » (nom, e-mail, téléphone, Prendre rendez-vous), « où me trouver ? » (2000 Neuchâtel, Suisse), « le site » ; badge circulaire qui tourne « aménagement · décoration · clé en main » autour du dessin de la maison ; en bas © et politique à gauche, @casa_senso.ch et icône Instagram ocre à droite. Pas d'horaires (crème en a ; Casa Senso n'a pas de boutique). Ancienne version : `proofs/footer-v3-2026-11-13.astro`.
- **Corrections de débordement** trouvées à cette occasion : badge qui tourne (rogné en cercle), images zoomées avant leur apparition (`[data-anim="reveal"]` en overflow clip), lignes des prestations à 360 px.
- Revue : 8 pages × 360 / 390 / 820 / 1440 px sans débordement ni erreur ; animation d'entrée vérifiée image par image (0,4 / 1,1 / 1,9 / 2,8 s), absente au rechargement ; build OK.

## Pages projet · 13.11.2026 (proposition, à valider par Diego)
- **Demande de Diego** : une page par projet, courte, avec photos et avant / après, sur le modèle de https://www.madah.fr/projets/forbin ; créer les réalisations qu'elle a transmises et qui ne sont pas sur le site.
- **Structure d'une page projet** (`src/pages/realisations/[slug].astro`, données `src/data/projets.ts`) : retour « Réalisations » · titre Lora + missions en lignes + fiche Lieu / Type · 3 photos · bande beige avec une phrase · 4 photos · récit en deux colonnes (ses mots en citation terracotta) · « Avant » en diaporama avec flèches, compteur et vignettes · galerie de 8 photos · carte « Vous avez un *projet* ? » → formulaire · projet précédent / suivant. Pas d'avis clients (aucun avis disponible), pas de crédit photo (photographe inconnu).
- **Projets créés** :
  1. `/realisations/appartement-cannes` : 15 photos pro + 5 « avant » (SwissTransfer 08.11). Écartées : HD-35 et HD-36 (famille), IMG_9102 et IMG_9103 (personnes). Citation : son e-mail du 08.11 ; récit : textes Contrast déjà proposés pour le post Avant / après. Adresse non publiée.
  2. `/realisations/maison-de-famille` : 15 photos pro + 6 photos de chantier (document « mon histoire »). Textes : ses mots (« mon histoire »), raccourcis. Lieu limité à « Canton de Neuchâtel » (maison familiale). Photo de WC écartée.
  3. `/realisations/ichi-ramen-shop` : 15 photos pro (document « projet restaurant »), ses mots. Gros plans d'affiches manga écartés. **Accord du restaurant, ville et mission exacte à obtenir avant mise en ligne** (lieu affiché « À confirmer »).
- **Page Réalisations** : en-tête, grandes cartes projet (Cannes en large, maison et ICHI dessous), « D'autres transformations · *avant / après* » (les 3 paires du site actuel, origine non précisée), bande olive, bande de photos défilantes. Trio et grande photo de cuisine retirés (repris dans les pages projet).
- **Liens** : « Voir le projet » de l'accueil, de Particuliers et de Professionnels mènent aux pages projet.
- Revue : 4 pages × 1440 / 390 / 360 px, statut 200, aucun débordement ni image manquante, diaporama « avant » vérifié ; build OK (12 pages).

## 14.11.2026 · Photos des réalisations à leur format d'origine

Retour de Diego : « les images dans l'onglet réalisation ne sont pas bien optimisées ». Cause : les photos horizontales (Cannes, ICHI, 3:2) étaient forcées dans des cadres verticaux fixes (3:4, 4:5), jusqu'à 56 % de l'image coupée.
- Pages projet : en-tête en mosaïque (une grande, deux superposées) quand les photos sont horizontales ; rangée et galerie en lignes justifiées (même hauteur par ligne, chaque photo garde son format) ; diaporama « avant » en cadre vertical quand les photos le sont. Mobile : photo horizontale pleine largeur, verticales deux par deux.
- Index Réalisations : avant / après et bande défilante au format d'origine, paires à hauteur égale ; grande carte en 16:9.
- Contrôle mesuré (Playwright, 1440 / 820 / 390 / 360) : plus aucune photo coupée de plus de 6 % sur les pages projet ; seule la couverture de la maison (photo verticale dans une carte horizontale) reste recadrée, faute de photo horizontale d'ensemble.
- Versions précédentes : proofs/slug-cadres-fixes-2026-11-14.astro, proofs/realisations-cadres-fixes-2026-11-14.astro

## 14.11.2026 · Animation d'entrée v2 « la fenêtre »

Demande de Diego : « crée-moi une animation d'entrée ». La v1 (logo, trait, rideau crème) est remplacée. Le logo se dévoile, une fenêtre s'ouvre sur trois pièces de Cannes (cuisine, chambre, salon), la dernière s'agrandit jusqu'au plein écran puis la page apparaît (≈ 3,5 s). Une fois par visite, clic pour passer, jamais si « réduire les animations ». Ajouter « ?intro » à l'adresse pour la rejouer. Contrôlé à 1440 et 390 (images clés), sans erreur console ni débordement.
Version 1 : proofs/base-intro-v1-2026-11-14.astro et proofs/intro-v1-css-2026-11-14.css

## 15.11.2026 · Aperçu en ligne pour Laetitia
- Adresse : https://casa-senso-apercu.vercel.app (projet Vercel `casa-senso`, équipe Contrast Workspace). Déployé depuis le dossier local avec `vercel deploy --prod`, pas depuis GitHub (dépôt encore public).
- Pages non indexées (`noindex` tant que `PUBLIC_SITE_LIVE` n'est pas à 1). Le formulaire de contact n'envoie rien tant que la clé Resend n'est pas configurée.
- Mettre à jour : `cd site && vercel deploy --prod`. À la mise en ligne : brancher casa-senso.ch, mettre `PUBLIC_SITE_LIVE=1`, retirer `/apercu-heros`.

## Calendrier de l'Avent · 18.11.2026 (pistes exploratoires, à choisir par Diego)
- **Demande de Diego** : Laetitia ouvre chaque jour sur Instagram une planche d'ambiance ou de décoration (calendrier de l'Avent) ; une page du site, liée depuis la bio et les posts, montre jour par jour ce qui est déjà ouvert. Très interactive, qui fasse Noël. 2 ou 3 variantes peu abouties pour choisir une direction.
- **Pistes** (hors site, `proofs/avent-2026/`, aperçu `python3 -m http.server` dans ce dossier) : A « La maison aux volets » (bâtisse de nuit, 24 fenêtres, porte du 24) · B « Le courrier de l'Avent » (enveloppes, ficelle, cachet de cire « cs ») · C « La guirlande d'atelier » (planches suspendues qui se balancent, étiquette kraft → polaroïd). Socle commun `shared.js` : ouverture jour par jour, cases nouvelles/vues mémorisées, lien direct `#jour-N`, fenêtre de lecture avec lien vers le post, partage, simulateur de date.
- **Provisoire** : 24 thèmes, textes et images d'exemple (photos du site, moodboard salon vert) ; liens vers le profil, pas vers les posts.
- **À savoir** : sur Instagram, un lien dans la légende d'un post n'est pas cliquable. Passer par le lien en bio et l'autocollant « lien » des stories (`/avent#jour-N`).
- Revue : 1440 et 390 px relus sur captures (`proofs/avent-2026/captures/`), aucun défilement horizontal, aucune erreur console ; ouverture d'un jour et fenêtre de lecture testées sur la piste C. NON VÉRIFIÉ : vrai téléphone, Safari.
- **18.11.2026, décision de Diego : options A et C retenues**, à présenter à la cliente. B (courrier) reste dans `proofs/avent-2026/b-courrier.html` mais sort de la présentation (`index.html`, rédigée pour Laetitia : deux options, le commun, le lien depuis Instagram, ce qu'il faudra fournir, la barre de démo).
- **v2 des deux options** :
  - Socle `shared.js` : compte à rebours avant le 1er décembre, bandeau « N planches vous attendent » et lecture à la suite (saute les planches déjà vues), frise des 24 jours dans la fenêtre de lecture, lien rendez-vous sous chaque planche, ouverture animée depuis `#jour-N`, barre « Démo » repliable (30 nov. · 9 déc. · 24 déc.).
  - A : bâtisse plus proche du dessin du site (consoles sous l'avant-toit, glaçons, chaînes d'angle, linteaux enneigés, jardinières de sapin, porte en arc de pierre avec clé, lanterne et marches), arbre d'hiver, muret, traces de pas, lune, étoile filante, éclats de lumière à l'ouverture, volets qui s'ouvrent aussi dans la fenêtre de lecture, maison illuminée le 24 quand tout est vu.
  - C : étiquette kraft avec ficelle, tampon « cs » et brin de sapin pour les nouvelles ; photo qui se révèle comme un instantané (sur le fil et dans la fenêtre de lecture, présentée en instantané pincé) ; planches qu'on attrape et fait balancer ; objets d'atelier sur les fils (velours, nuancier, brin, étoile en laiton) ; le 24 seul et plus grand ; « Comment ça marche » en trois étiquettes.
- Revue v2 : 1440 et 390 px, aucun défilement horizontal, aucune erreur console ; états 30 nov., 9 déc. et 24 déc. testés sur A ; ouverture et fenêtre de lecture testées sur A et C. NON VÉRIFIÉ : vrai téléphone, Safari, glisser au doigt sur C.
- À savoir pour la mise en production : l'ouverture par date se fait dans le navigateur, donc les planches futures seraient lisibles dans le code de la page. Pour garder la surprise, ne publier chaque planche que le jour même (ou filtrer côté serveur).

## 18.11.2026 · Quatre situations dans deux pages
- **Demande de Diego** : Casa Senso a deux publics, chacun en deux situations (particuliers : rénovation, acquéreurs d'un bien neuf ou sur plan ; professionnels : établissements, promoteurs). Simplifier pages et navigation. Recommandation retenue : deux pages, deux sections chacune, quatre adresses partageables.
- **Menu** : L'agence · Particuliers · Professionnels · Réalisations · Contact (pied de page idem). En-tête resserré entre 1000 et 1339 px pour cinq entrées. `/prestations` hors menu, toujours en ligne et liée depuis l'accueil, l'agence et les réalisations ; ses deux portes nomment les quatre situations.
- **Composant `Aiguillage`** : sous l'en-tête des deux pages, deux cartes à la première personne (dessin au trait, flèche vers la section).
- **Particuliers** : `#renovation` (contenu existant) puis `#achat` (fond beige : titre, frise en trois temps Sur plan / Pendant la construction / À la remise des clés, bouton vers `/contact?situation=achat`). La bande « Comment je vous accompagne » passe en fond crème pour ne pas se confondre avec `#achat`.
- **Professionnels** : `#etablissement` (liste des lieux, « Restaurants » devient « Restaurants et cafés », cas ICHI) puis `#promoteurs` (deux cartes : Pour vos acquéreurs, avec le lien vers `/prestations/particuliers#achat` ; Pour vos biens ; bouton vers `/contact?situation=promoteur`).
- **Contact** : « Vous êtes » devient « Votre situation » (4 choix groupés Particulier / Professionnel). Valeur envoyée : « Particulier · rénovation », « Particulier · achat neuf », « Professionnel · établissement », « Professionnel · promoteur ». L'exemple de message change selon la situation. L'e-mail reçu affiche « Situation ».
- **À valider par Laetitia (textes proposés, aucune source client)** : intervention dès les plans et choix des finitions ; appartement témoin et mise en scène de biens pour les promoteurs ; forme du partenariat (commission, service offert aux acquéreurs) ; promoteur déjà partenaire et citable.
- **Revue** : 1440 et 390 px relus sur captures (aiguillage, sections, formulaire présélectionné, menu mobile) ; en-tête mesuré à 1000, 1100, 1140, 1200, 1340, 1440 px sans chevauchement ni retour à la ligne ; aucun défilement horizontal. NON VÉRIFIÉ : vrai téléphone, Safari, envoi réel du formulaire (clé Resend absente).
- **18.11.2026, retour de Diego sur la v2** : A « bouge un peu trop partout » (trop de flocons, étoiles filantes), à rendre plus premium en s'inspirant de Rituals ; C très bien, à rendre un peu plus premium.
- **Référence dominante : Rituals, page « Calendriers de l'Avent »** (rituals.com/fr-ch/lp/calendrier-de-l-avent, captures dans `proofs/avent-2026/references/rituals/`, consultée le 18.11.2026 sans accepter les cookies). Pas encore versée dans la bibliothèque Contrast Web (Drive).
  - Repris : fond profond uni, filet doré fin sous l'en-tête, surtitres en petites capitales très espacées, grands titres sérif, calendrier posé comme un objet dans un halo, bloc éditorial image + texte, quasi-absence de mouvement.
  - Adapté : couleurs et typographies de Casa Senso (Lora, League Spartan, terracotta réservé aux actions) ; le bloc produit devient « La planche du jour ».
  - Écarté : boutons rectangulaires en capitales de Rituals, rouge et rose de leurs coffrets, mise en page boutique (prix, panier).
- **v3** :
  - A : nuit brun chaud au lieu du bleu nuit, filet doré, jauge de 24 crans au lieu de la pastille, plus de lune, d'arbre, de fumée, d'étoile filante ni de clignotements ; 30 flocons lents au lieu de 150 poussés par la souris ; poussière dorée fine à l'ouverture ; « Comment ça marche » en trois colonnes à filet ; section « La planche du jour » (grande image derrière deux volets, bouton « Ouvrir les volets »).
  - C : fond uni sans rayures, filet kraft, ampoules à lumière fixe, étiquettes fermées moins ternes, appel de la planche du jour plus discret, même jauge, étiquette « Aujourd'hui » sobre ; section « La planche du jour » en grande étiquette pincée qu'on retourne.
- Revue v3 : 1440 et 390 px, aucun défilement horizontal, aucune erreur console ; bouton de la planche du jour testé sur A et C. NON VÉRIFIÉ : vrai téléphone, Safari.
- **18.11.2026, aperçu en ligne pour Laetitia** : https://casa-senso-avent.vercel.app (projet Vercel `casa-senso-avent`, équipe Contrast Workspace, déployé en production à la demande de Diego pour qu'il s'ouvre sans compte Vercel). Contient la présentation et les options A et C, sans B ni captures Rituals ; en-tête `noindex`. « Retour au site » et « Prendre rendez-vous » mènent à casa-senso-apercu.vercel.app. Republier : `site/proofs/avent-2026/publier-apercu.sh`.

## 18.11.2026 · Retours de Laetitia (via Diego)
- ICHI Ramen Shop : à Neuchâtel, accord de publication donné. Le champ Lieu affiche « Neuchâtel ».
- Retirés : « Vous pouvez m'appeler dès la signature… » (Particuliers, `#achat`) et le lien « La page à transmettre à vos acquéreurs » (Professionnels, carte Pour vos acquéreurs).

## 18.11.2026 · Typographie française et passe responsive
- **Ponctuation** : `src/middleware.ts` remplace au build l'espace avant « : ; ! ? » et après « « » par une espace fine insécable (U+202F), garde ensemble les numéros de téléphone et « CHF montant ». Texte visible et attributs alt, title, placeholder, aria-label, content, data-aide ; jamais script, style, textarea, pre. `global.css` : titres `text-wrap: balance` et `hyphens: manual`, paragraphes `pretty`, e-mails et téléphones sans coupure.
- **Responsive** (relecture de 187 captures à 360, 768, 1024, 1920, puis corrections) :
  - Tablette 600–999 px : Prestations (2 portes), aiguillages, cartes promoteurs, espaces, réalisations, Instagram (4), carte projet de l'accueil, formulaire (champs par deux, bouton à sa taille), portrait de l'agence et pied de page passent en grilles ; pages projet en lignes justifiées comme sur ordinateur ; photo « avant » verticale plafonnée.
  - Lisibilité : voiles plus sombres sous les titres posés sur photo (accueil, prestations, particuliers, réalisations) ; tuile « Valorisation de biens après succession » en olive avec dessin crème ; lien Instagram du pied de page en olive (contraste).
  - Alignement : en-tête et sections de l'accueil sur la colonne de 1320 px ; « Les lieux que j'aménage » regroupe mention et titre ; tirets de liste en caractère « – ».
  - Pages projet : récit en une colonne de lecture (62 caractères) avec la mention « Le projet » ; galerie limitée à 4 photos par ligne, aucune plus étroite que 200 px sur 1320, la ligne courte en tête ; photo verticale seule en pleine largeur sur téléphone ; vignettes « avant » sur une ligne ; fiche Lieu / Type en lignes ; champ Lieu masqué si vide (ICHI).
  - Réalisations : cartes projet plus hautes sur téléphone et 2 colonnes sur tablette ; espace avant la bande olive ; avant / après à hauteur égale (photos entières), empilés sur téléphone pour les paires en paysage.
  - Textes à 11 px remontés à 12 px ; paragraphes d'introduction et politique de confidentialité limités à 62–66 caractères.
- **Écarté** : recadrer les avant / après (décision du 14.11 : format d'origine) ; redessiner le fauteuil coloré du contact (repris du site Wix).
- **Revue** : audit automatique sur l'aperçu en ligne, 11 pages × 12 largeurs (320 → 1920) : aucun défilement horizontal, aucun texte coupé, aucune ponctuation en début de ligne, aucun texte sous 12 px. Captures de contrôle relues après corrections. NON VÉRIFIÉ : vrai téléphone, Safari.
- **En ligne** : https://casa-senso-apercu.vercel.app (déploiement du 18.11.2026 depuis le MacBook, projet `casa-senso` relié avec `vercel link`).

## 24.11.2026 · Photos du photographe pour le calendrier
- Source : `~/Downloads/Casa Senso (Calendrier de l'Avent 2026)`, 114 JPEG (2 Go, sans métadonnées de prise de vue ; ordre = numéro de fichier). Copies web 1400 px dans `site/proofs/avent-2026/photos/cs-NNN.jpg` (24 Mo).
- Tri proposé en 24 ambiances, dans l'ordre de la séance : 1-6 table de la luge · 7-10 sapin floqué rose · 11-15 sapin floqué gourmand · 16-19 table rouge et verte pull de Noël · 20-23 sapin vert poinsettias dorés · 24-28 table sauge maisons blanches · 29-32 sapin vert poinsettias rouges · 33-38 table terracotta et noir · 39-43 table rotin et bois · 44-47 buffet sapins de papier · 48-50 lettres « Noël » · 51-54 table « All you need is Christmas » · 55-59 pain d'épices sets rouges · 60-64 pain d'épices sets imprimés · 65-69 velours rouge et vert · 70-73 couronne et assiettes casse-noisettes · 74-78 blanc et or chiens ballons · 79-82 noir et or « All I want for Christmas » · 83-88 lilas et pêche · 89-95 lilas rose et noir pop · 96-100 lilas assiettes rayées · 101-105 lilas et noir à pois · 106-109 buffet Père Noël · 110-114 buffet casse-noisettes.
- Séparations incertaines (signalées dans la page) : 44-50, 55-64, 65-73, 74-82, 83-105.
- Page de travail pour Laetitia (artefact claude.ai, privé) : https://claude.ai/artifact/ChsRyNpLWdN7tUvEubdcru. Elle y choisit 3 photos par jour, écrit titre et texte, met un état (à compléter, à relire, validé), échange par jour, déplace une photo ou échange deux jours ; aperçu du post 4:5. Données partagées dans la base de l'artefact (`groupes/gNN`, `calendrier/ordre`, `messages`). Pour qu'elle puisse écrire : l'inviter par e-mail en tant qu'éditrice.
- **24.11.2026, Diego : espacer sapins, buffets et tables proches.** Ordre des jours posé dans la page (`calendrier/ordre`) : rythme table, table, sapin ou buffet en alternance ; familles de couleurs écartées (lilas les 5, 11, 17, 22 ; or les 3, 8, 14, 20 ; pain d'épices les 10 et 19). 1 luge · 2 terracotta et noir · 3 sapin poinsettias dorés · 4 « All you need is Christmas » · 5 lilas et pêche · 6 buffet sapins de papier · 7 rotin et bois · 8 couronne et casse-noisettes · 9 sapin gourmand · 10 pain d'épices imprimé · 11 lilas pop · 12 lettres « Noël » · 13 pull de Noël · 14 blanc et or · 15 sapin rose · 16 sauge · 17 lilas rayé · 18 buffet casse-noisettes · 19 pain d'épices rouge · 20 noir et or · 21 sapin poinsettias rouges · 22 lilas à pois · 23 velours rouge et vert · 24 buffet Père Noël (« Ne pas ouvrir avant Noël »). La page affiche le type de chaque jour et signale deux sapins ou deux buffets à la suite.
- **24.11.2026, contrôle du tri** (une planche par ambiance, photos numérotées) : aucun mélange entre ambiances. À savoir pour le choix des photos : 5 et 6, 44 et 45, 110 et 111 sont presque identiques ; 44, 45, 106, 110 et 111 sont en paysage (recadrées en 4:5) ; la carte « All I want for Christmas » est présente dans la table blanc et or (76) et la table noir et or (79, 81) ; les tables lilas « objets pop » et « assiettes rayées » partagent sapin noir, bougie et nappe. Ces remarques sont dans la page, jour par jour.
- **Page allégée (v3)** : plus de numéro sur les photos, une ligne sobre sous chaque carte (numéro, date, type, point d'état), filtres en texte, aides réduites ; agrandir et déplacer une photo passent dans la vue en grand ; l'échange de jours devient le champ « Placer ce thème le ».
- **24.11.2026, Laetitia n'a pas de compte claude.ai (et n'en veut pas)** : la page devient une galerie seule (v4). Plus de titre, texte, sélection, état, échanges ni déplacement ; base partagée retirée (capacités vidées), ordre des jours écrit dans la page. Chaque jour : les photos de la série (vue en grand) et un aperçu du post avec trois photos d'exemple, légende « Titre et texte à venir ». Bandeau « Rien à remplir pour le moment ». À partager avec un lien public depuis le menu Partager. Si un jour il faut qu'elle saisisse sans compte : refaire la page sur casa-senso-avent.vercel.app avec un petit stockage Vercel.
- **24.11.2026, créatrices de la région** : section ajoutée sous le calendrier dans la galerie (v6) avec l'objectif (travailler avec 2 ou 3 créatrices de la région pendant l'Avent : sets de table envoyés, moment au restaurant) et 12 comptes Instagram cliquables (nom, abonnés quand ils étaient relevés dans la liste de Diego, lieu quand il était indiqué). Abonnés non vérifiés par Contrast ; les idées de collaboration de la liste ne sont pas affichées.
- **19.11.2026, retour de Laetitia par e-mail** (fil « Casa Senso : nouvelle version du site + calendrier de l'Avent ») : « on est fan des deux mais on a une préférence pour la maison » → option A. Elle n'arrivait pas à ouvrir le lien Pastel pour commenter.
- **24.11.2026, ton** : tout ce que Laetitia lit se tutoie, sur le ton des e-mails de Diego (galerie v7 et présentation `proofs/avent-2026/index.html` reprises ; la présentation en ligne n'est pas encore republiée).

## 26.11.2026 · Calendrier de l'Avent, option A avec les vraies photos (jours 1 à 4)
- **Demande de Diego** : peaufiner la page du calendrier (option A, la maison, choisie par Laetitia le 19.11) et y mettre les vraies images, d'abord les quatre premiers jours, pour faire valider la mise en page ; rendu professionnel en desktop et mobile.
- **Fait** (`proofs/avent-2026/`) :
  - jours 1 à 4 = photos du shooting retouchées (lots CASA-AVENT du 25.11), dans `assets/jours/jNN-K.jpg` (1080 × 1350) et vignettes `-t.jpg`. Séries : J1 5 photos (la 6, presque identique à la 5, est écartée), J2 6, J3 4, J4 3 ;
  - titres et textes provisoires écrits d'après les photos (luge, terracotta et noir, sapin aux poinsettias dorés, « All you need is Christmas »), signalés « titre et texte provisoires » dans la fenêtre de lecture ;
  - fenêtre de lecture : carrousel de la série (flèches, points, « Photo k sur N », balayage sur la photo, flèches du clavier) ; photo en 4:5 qui remplit la hauteur de la carte sur ordinateur, 4:5 en haut de la feuille sur mobile ;
  - section « La planche du jour » : vignettes de la série sous le texte (ouvrent la photo choisie), bouton « Voir la série en grand » ;
  - date simulée par défaut : 4 décembre (bouton « 4 déc. » ajouté à la démo) ; jours 5 à 24 encore en exemple.
- Photo 1 du jour 4 (retouche de Laetitia) : liseré clair de 8 px en haut retiré, aussi dans la galerie et dans l'export Instagram du lot J1-5.
- `publier-apercu.sh` copie désormais les sous-dossiers d'`assets/`. Aperçu en ligne non republié (à la demande).
- Revue : 1440 × 900 et 390 × 844 sur captures (maison, fenêtre de lecture jours 1, 2 et 4, planche du jour, vignettes), aucun défilement horizontal, aucune erreur console (hors favicon du serveur local). NON VÉRIFIÉ : vrai téléphone, Safari.
- **26.11.2026, suite : jours 5 à 7 ajoutés** (demande de Diego : les sept premières portes, chaque jour en diaporama avec toutes les photos de la galerie). J5 Lilas et pêche (5 photos), J6 Le buffet aux sapins de papier (4), J7 Rotin et bois (5) ; titres et textes provisoires. Fenêtre de lecture : rangée de vignettes de la série sous le compteur (photo active cerclée). Date simulée par défaut : 7 décembre (bouton « 7 déc. »). Revue 1440 × 900 et 390 × 844 : maison avec 7 fenêtres ouvertes, fenêtre de lecture jours 6 et 7, vignettes testées ; aucun défilement horizontal.
- **26.11.2026, retour de Diego (trop d'informations sur les photos)** : dans la fenêtre de lecture, plus rien sur la photo (flèches, « Fenêtre 01 » et points retirés) ; défilement sous le texte (‹ Photo k sur N ›, puis vignettes), clic à gauche ou à droite de la photo, balayage sur mobile. Fenêtres ouvertes de la maison : plus de croisillons noirs, de voile sombre ni de jardinière devant la photo ; fond clair sous la photo ; numéro en pastille claire.

## 26.11.2026 · Page /avent dans le site (charte Casa Senso)
- **Demande de Diego** : la mise en page lui plaît ; retirer la mention « photos du shooting · titre et texte provisoires », agrandir les vignettes, reprendre vraiment la charte du site puisque la page sera sur casa-senso.ch.
- **Fait** : page `src/pages/avent.astro` (Base : en-tête et menu du site, pied de page), en-tête des pages intérieures (mention, titre Lora avec « fenêtres » en terracotta, filet encre, texte), maison posée dans un bloc olive arrondi avec neige légère, « La fenêtre du jour » (photo arrondie, vignettes 92 px, bouton terracotta à flèche du site), « Comment ça marche » (filets encre, numéros terracotta), `BandeOlive` en fin de page. Vocabulaire : « fenêtre » partout au lieu de « planche ». Fenêtre de lecture élargie (1080 px), vignettes en grille (6 par ligne, 4 sur mobile), sans mention provisoire.
- Script et contenu : `public/avent/avent.js` (objet `CONTENU` : titre, texte, nombre de photos par jour) ; photos `public/avent/jours/jNN-K.jpg` + vignettes `-t.jpg` (jours 1 à 7). Un jour sans contenu reste fermé même si sa date est passée.
- Démo : tant que `PUBLIC_SITE_LIVE` ≠ 1 (aperçu) ou avec `?demo`, barre de démonstration et date simulée au 7 décembre (30 nov., 1er déc., 7 déc.). En ligne : date réelle, sans barre.
- Pas encore dans le menu ni dans le plan du site. La maquette `proofs/avent-2026/a-maison.html` reste la référence de la piste.
- Revue : 1440 × 900 et 390 × 844 sur captures (page entière, fenêtre de lecture jour 7, fenêtre du jour, vignettes), aucun défilement horizontal, aucune erreur console, `astro build` OK. NON VÉRIFIÉ : vrai téléphone, Safari.
- **26.11.2026, Diego : « on va faire simple »** : dans la fenêtre de lecture, seulement « Voir le post sur Instagram » et « Partager » (lien « Cette ambiance chez vous ? » retiré). Toutes les notions de test supprimées : barre Démo, date simulée par défaut, « Remettre à neuf ». La page suit la vraie date (avant le 1er décembre : compte à rebours, aucune fenêtre ouverte). Pour faire valider : `/avent?jour=7` (paramètre invisible, aucun élément à l'écran). Idées d'interactivité proposées le même jour (coup de cœur, partage en story, vote, détail caché…) : non retenues pour l'instant.
- **26.11.2026, Diego** : compteur « N fenêtres ouvertes sur 24 », jauge et bandeau « N fenêtres vous attendent · Les ouvrir à la suite » retirés de l'en-tête ; il reste le texte d'introduction.

## 26.11.2026 · Annonce du calendrier sur tout le site
- **Demande de Diego** : une fenêtre surgissante qui annonce le calendrier, avec une belle image de Noël faite sur Higgsfield (GPT Image 2.5) ; un onglet « Calendrier de l'Avent » dans le menu, qui fasse Noël, avec un petit bonnet ; une touche de Noël sur tout le site ; publication sur Vercel.
- **Image** : lot `outputs/batches/CASA-AVENT-POPUP-20261126` (4 images, Higgsfield `gpt_image_2_5` sunburst, high, 2K, 4:5). Retenue : A1, la bâtisse du site (dessin `batisse-encre.png`) un soir de Noël, gouache et encre, volets verts à cœur, fenêtres allumées. Les 3 autres (fenêtre aquarelle, deux photos) restent dans `exports/` pour les réseaux.
- **Composant `AventAnnonce.astro`** (dans `Base`, toutes les pages) :
  - bandeau olive au-dessus de l'en-tête, texte selon la date (« première fenêtre le 1er décembre », « la fenêtre du N décembre est ouverte », « les 24 fenêtres sont ouvertes »), lien vers /avent ; absent de /avent ;
  - fenêtre surgissante : image A1 avec neige légère animée en CSS, mention, titre « Vingt-quatre *fenêtres* sur les fêtes », phrase selon la date, bouton « Découvrir le calendrier », « Plus tard ». Apparaît 4 s après l'arrivée (après l'animation d'entrée), jamais sur /avent ; fermée ou suivie, elle ne revient pas avant 3 jours (navigateur) ;
  - tout disparaît à partir du 7 janvier 2027.
- **Menu** : 6e entrée « Calendrier de l'Avent » en terracotta, bonnet de Noël dessiné (SVG) posé sur la fin du mot ; « Avent » seul entre 1000 et 1339 px ; menu resserré entre 1340 et 1599 px ; entrée aussi dans le menu mobile. À retirer après les fêtes.
- Revue : 1440, 1200, 1024 et 390 px (en-tête sans retour à la ligne ni chevauchement, fenêtre surgissante desktop et mobile, menu mobile), aucun défilement horizontal, `astro build` OK. NON VÉRIFIÉ : vrai téléphone, Safari.
- **26.11.2026, nom retenu par Diego : « La Maison de l'Avent »**. Page /avent : mention « Le calendrier de l'Avent de Casa Senso · 2026 », titre « La Maison de l'*Avent* », sous-titre italique « Vingt-quatre fenêtres sur les fêtes » ; titre de l'onglet et description mis à jour. Fenêtre surgissante : titre « La Maison de l'*Avent* », phrase « Vingt-quatre fenêtres sur les fêtes : … ». Bandeau : « La Maison de l'Avent : … ». Menu : « La Maison de l'Avent » (« Avent » entre 1000 et 1339 px). Partage : « La Maison de l'Avent · Casa Senso, jour N ».
- **Bande-annonce** (15–20 s, vertical : maison de nuit → fenêtre qui s'éclaire → volets qui s'ouvrent sur les photos → « Du 1er au 24 décembre » → logo et casa-senso.ch/avent) : principe accepté par Diego, **en attente de la validation de la maison par Laetitia** avant production.

## 26.11.2026 · Maison de l'Avent : rendu réaliste à la place de la maison dessinée
- **Demande de Diego** : une « vraie » maison, comme un rendu immobilier sur plan, plus de magie de Noël (sapins, glace, lumières), une neige moins « carton », plus d'interactivité ; la maquette d'architecte d'abord, puis zoom vers la maison.
- **Fait** : page `src/pages/avent.astro` et seconde moitié de `public/avent/avent.js` remplacées (la logique des jours, la fenêtre de lecture et le partage ne changent pas). Images `public/avent/maison/` : `maquette.jpg`, `maison-ferme.jpg`, `maison-ouvert.jpg` (1200 × 1500), générées sur Higgsfield (GPT Image 2.6), lot `outputs/batches/CASA-AVENT-MAISON3D-20261126/` (fiche, job IDs, 28 crédits au devis).
- **Fonctionnement** : arrivée = la maquette zoome vers la maison quand 60 % du bloc est à l'écran ; 24 cases posées sur l'image (coordonnées en 800 × 1000 dans le script), chaque case révèle son morceau de l'image « volets ouverts » ; numéros répartis sur la façade (porte = 24) ; fenêtre du jour qui brille + « Aujourd'hui » ; vague dans les guirlandes et éclats à l'ouverture ; guirlandes qui scintillent, lanternes, fumée ; neige en trois plans avec vent, flocons flous au premier plan, écartés par la souris ou le doigt ; légère inclinaison 3D à la souris (ordinateur).
- **Revue** : 1440 et 390 px relus sur captures (`.playwright-mcp/c2…c6`), zoom en cours et fini, ouverture des jours 1 et 2, fenêtre de lecture, aucune erreur console, pas de défilement horizontal. NON VÉRIFIÉ : vrai téléphone, Safari (masques `-webkit-mask-composite`), fluidité sur un téléphone d'entrée de gamme.
- Pas déployé.
- **26.11.2026, v4 · scène panoramique** (retour de Diego : trop de vide sur les côtés en écran large). Images élargies en 16:9 (`public/avent/maison/maison-large-*.jpg`, `maquette-large-*.jpg`, 1600 et 2400 px), maison d'origine reposée au centre en haute définition. La scène couvre le bloc (`.stage`, unités de conteneur `cqw/cqh`) : 16:9 sur ordinateur (hauteur limitée à l'écran), 5:4 sur tablette, 4:5 recadré sur la maison sur mobile. Cases et décor dans `.cadre` (x 29,578 %, y 3,320 %, 40,894 % × 91,589 %). Revu à 1512 × 860 et 390 px : zoom maquette → maison, état final, aucune erreur console, pas de défilement horizontal. NON VÉRIFIÉ : Safari, vrai téléphone.
- **26.11.2026, prévisualisation Vercel** (demande de Diego) : https://casa-senso-jtcgag7qy-crm-real-estates-projects.vercel.app/avent?jour=7 (protégée par la connexion Vercel). La mise en production a été bloquée par l'agent : `vercel --prod` vise désormais www.casa-senso.ch, pas seulement l'aperçu.

## 27.11.2026 · Répertoire des photos de l'Avent (planche plus homogène)
- **Demande de Diego** : une planche du mois beaucoup plus homogène, pas seulement des tables vues du dessus sur nappes de couleur ; répertorier les images dans ce sens.
- **Constat** : 16 couvertures sur 24 sont des tables vues du dessus, sur 9 couleurs de nappe retouchées.
- **Répertoire** (page privée pour Diego, non partagée) : https://claude.ai/artifact/GNGyrfFwk2dzEeuwUXobe3. Les 114 photos par type de plan : objet de près 41, couvert 15, sapin de près 13, sapin entier 4, buffet de près 11, buffet entier 5, table de côté 9, table vue du dessus 16.
- **Proposition de couvertures** (photos du photographe, nappe blanche, jamais deux plans identiques côte à côte ; 2e choix entre parenthèses) : 1 · 5 (2), 2 · 38 (35), 3 · 23 (20), 4 · 52 (54), 5 · 83 (87), 6 · 46 (44), 7 · 42 (40), 8 · 70 (71), 9 · 12 (14), 10 · 63 (62), 11 · 92 (94), 12 · 48 (49), 13 · 17 (18), 14 · 74 (76), 15 · 9 (7), 16 · 26 (25), 17 · 96 (99), 18 · 112 (114), 19 · 58 (56), 20 · 79 (81), 21 · 29 (31), 22 · 104 (102), 23 · 68 (67), 24 · 109 (107).
- Galerie de Laetitia (ChsRyNpLWdN7tUvEubdcru) non modifiée. En attente du choix de Diego.
- **27.11.2026, retour de Diego** : il manquait des tables vues du dessus ; montrer le résultat à Laetitia dans un feed Instagram.
- **Feed Instagram** (page pour Laetitia, tutoiement ; privée tant que Diego ne la partage pas) : https://claude.ai/artifact/XbCAazaZe4cgnf9uGY3Vw3. Grille 3 colonnes au 24.12 (jour 24 en haut à gauche). Colonne de gauche = sapins et buffets (jours 3, 6, 9…), 7 tables vues du dessus en zigzag (jours 1, 5, 7, 13, 17, 19, 23 ; pas de table sur les lignes des jours 10-12 pour ne pas avoir trois tables lilas), détails entre les deux. Bascule « Nappes blanches » (photos du photographe) / « Tes nappes de couleur » (photos 1 retouchées, en partie par Laetitia).
- Couvertures du feed : 1 · 1, 2 · 35, 3 · 23, 4 · 54, 5 · 88, 6 · 46, 7 · 39, 8 · 70, 9 · photo 1 retouchée, 10 · 62, 11 · 90, 12 · 48, 13 · 16, 14 · 74, 15 · 9, 16 · 26, 17 · 100, 18 · 112, 19 · 55, 20 · 79, 21 · photo 1 de Laetitia, 22 · 104, 23 · 65, 24 · 109. Photos du photographe légèrement réchauffées (même réglage pour toutes, ImageMagick), recadrées 4:5.
- Condition : publier les 24 posts à la suite sans autre post entre deux, sinon le motif se décale.

## 27.11.2026 · Accueil en version Noël
- **Demande de Diego** : passer la page d'accueil en version Noël, avec quelques motifs, puisque le calendrier de l'Avent arrive ; images de saison avec GPT Image 2.5 ou Higgsfield.
- **Direction** : retouche dans la direction retenue (pas de nouvelles pistes). Idée-source : la Maison de l'Avent ; signes : les dessins à l'encre du site passés à Noël, une frise d'objets de fête dessinés, les fenêtres en arche de la maison. Photos de la section = vraies photos du shooting de l'Avent, aucune image générée présentée comme une réalisation.
- **Fait** (`src/pages/index.astro`, `src/layouts/Base.astro`, `src/styles/global.css`) :
  - interrupteur de saison : `Base` pose la classe `noel` sur `<html>` jusqu'au 6 janvier 2027 inclus ; `.si-noel` / `.hors-noel` ; `?noel=0` ou `?noel=1` pour comparer. Après le 7 janvier, l'accueil revient seul à la version normale (à nettoyer ensuite) ;
  - grand visuel : neige lente en CSS, mention « Casa Senso · Noël à Neuchâtel » ;
  - frise de 12 objets de fête à l'encre sous le grand visuel, qui défile lentement (`public/noel/frise-encre.png`) ;
  - intro : fauteuil de Noël (plaid, petit sapin, paquets) ; carte « Votre projet » : porte ouverte avec couronne et sapin ;
  - nouvelle section « La Maison de l'Avent » avant les réalisations : texte à la première personne, ligne de date (première fenêtre, fenêtre du jour, toutes ouvertes), bouton vers /avent, lien Instagram ; trois photos réelles (jours 1, 3 et 6) dans des fenêtres en arche cerclées d'un filet encre ;
  - citation : motif crème (flocons, étoiles, houx) sous un voile olive.
- Images : lot `outputs/batches/CASA-NOEL-ACCUEIL-20261127` (GPT Image 2.5, 6 générations, aucune reprise).
- **Revue** : 1440 × 900 et 390 × 844 en captures pleine page (`.playwright-mcp/noel-1440.png`, `noel-390.png`), aucun défilement horizontal, aucune erreur console, `astro build` OK, `?noel=0` rend la version normale. NON VÉRIFIÉ : vrai téléphone, Safari (cadre `outline` arrondi sur les arches : Safari 16.4 et plus).
- Pas déployé (rappel : `vercel --prod` vise www.casa-senso.ch).
- **27.11.2026, retour de Diego** : neige du grand visuel, frise d'objets et section « La Maison de l'Avent » retirées (« pas fan des images, un peu trop » ; il veut autre chose à la place de la section). Gardés : fauteuil et porte de Noël, motif crème de la citation, mention « Noël à Neuchâtel ». `public/noel/frise-*.png` n'est plus utilisé (copie dans le lot). Revue : 1440 px, aucun défilement horizontal, build OK.
- **27.11.2026, retour de Diego sur le feed** : uniquement les photos retouchées à l'IA (nappes de design, jamais de nappe blanche) ; plus aucun texte autour ; un téléphone posé, rendu premium ; le vrai profil Instagram.
- **Feed v2** (privé tant que Diego ne le partage pas) : https://claude.ai/artifact/WNnXbCanzR1KPvaNJRTn1j. iPhone posé de biais sur la table du jour 17 (lin anthracite, flou léger), aucun texte hors de l'écran. Profil réel : photo de profil, bio, stories à la une et les 3 posts en ligne repris de `social/2026-11-strategie-instagram/apercu-profil-figma.png` (profil « tel qu'il est aujourd'hui ») ; 102 followers et 28 suivis relevés sur la page publique le 27.11.2026 ; 27 publications = 3 + 24. Clic sur un post : fil des publications (légende provisoire « La Maison de l'Avent, fenêtre N »).
- Couvertures (toutes retouchées) : tables vues du dessus = photo 1 retouchée (Laetitia, Contrast pour le jour 1) des jours 1, 5, 7, 11, 13, 17, 23 ; sapins 9 et 21 = photo 1 retouchée ; autres = retouches IA 35, 23, 54, 46, 70, 63, 48, 74, 9, 26, 112, 56, 79, 104, 109.
- **27.11.2026, Diego : la Maison de l'Avent sort du menu et passe dans la barre du haut.** `Header.astro` remis à son état d'avant le 26.11 (plus d'onglet ni de bonnet, menu à 5 entrées et réglages de largeur d'origine). Le bandeau olive devient l'accès au calendrier : cadeau dessiné à la main en SVG (boîte en perspective, couvercle débordant, ruban croisé, nœud plissé ; trait crème, ruban sable, faces légèrement ombrées ; le couvercle se soulève une fois à l'arrivée et au survol), « La Maison de l'Avent » en Lora italique, filet, texte selon la date, « Découvrir → ». Mobile : cadeau, titre et « Découvrir ». Étoile ✦ retirée. Revue : 1440 et 390 px sur captures, cadeau vu agrandi, aucun lien Avent dans les menus, aucun défilement horizontal, build OK.
- **27.11.2026, retour de Diego (« catastrophe »)** : pas d'image de fond ; juste le téléphone et le titre ; sous le feed, Laetitia remplit titre et texte de chaque jour, facilement, avec sauvegarde. Laetitia n'ayant pas de compte claude.ai, Diego a choisi une page Vercel.
- **Page** : https://casa-senso-feed.vercel.app (projet Vercel `casa-senso-feed`, équipe Contrast Workspace, séparé de `casa-senso-avent` pour ne pas republier l'aperçu du calendrier). Sources : `site/proofs/avent-2026/feed/` (page et images), `api/textes.js`, `package.json` (`@vercel/blob` 2.8.2), script `publier-feed.sh`, liaison `.vercel-feed/project.json`. En-tête noindex.
- **Saisie** : 24 cartes (photo, date, thème, titre ≤ 150, texte ≤ 2 200 caractères), enregistrement automatique 0,9 s après la frappe et à la sortie du champ, état « Enregistré à … », brouillon gardé sur l'appareil en cas de coupure ; le texte s'affiche dans la légende du post dans le téléphone. Écriture seulement avec le lien complet `?cle=…` (variable `AVENT_CLE`, Production) ; sans clé, lecture seule.
- **Stockage** : Vercel Blob `casa-senso-avent-textes` (store_Wp73ENhIH72rnPW9, fra1), créé le 27.11.2026, un fichier `textes/jNN.json` par jour. Relecture : `curl https://casa-senso-feed.vercel.app/api/textes`. La clé n'est pas écrite dans le dépôt (dépôt public).
- **27.11.2026, exemples** (demande de Diego : quelques exemples pour que Laetitia se lance ; puis : sans hashtags, plus courts, jours 1 à 4, le jour 1 ne réexplique pas le calendrier puisqu’un teaser le présente avant) : jours 1 à 4 pré-remplis dans la page (objet `EXEMPLES`), carte en pointillés avec la mention « Exemple », bouton « Garder ce texte » ; un exemple n'est enregistré que si elle le garde ou le modifie, et ne compte pas dans « N jours sur 24 écrits ». Voix : Laetitia à la première personne, vouvoiement du public, deux ou trois phrases, une astuce ou une question, aucun hashtag.
- **27.11.2026, voix de Laetitia** (demande de Diego : reprendre sa façon de s'exprimer) : exemples réécrits d'après ses e-mails à Diego (4–19.11 : « c'est vraiment génial », « top », « un vrai coup de cœur », « Belle soirée », émojis ☺️ 😉 ❤️ ✨, exclamations, « on est fan ») et ses phrases du site (« Ce qui m'anime… provoquer une émotion », « un intérieur à votre image », « Des intérieurs qui prennent sens »). Règle : première personne, chaleureuse et spontanée, exclamations, un ou deux émojis, vouvoiement du public, une astuce présentée comme « Mon astuce », sans hashtag, deux ou trois phrases. Sans le registre familier des e-mails (« bcp », fautes de frappe).
- **27.11.2026, répartition** (retour de Diego : trop d'assiettes côte à côte, deux « statues » qui se suivent) : 7 couvertures changées, toujours des retouches IA : 2 → 36 (fleurs séchées, vase noir), 4 → 52 (casse-noisette rouge), 8 → 72 (couronne et orchidées), 14 → 77 (« Merry Christmas » sur la serviette), 18 → 113 (bocal de boules rouges, au lieu des casse-noisettes qui suivaient celui du jour 19), 20 → 81 (carte « All I want for Christmas »), 22 → 102 (sapin noir). Les assiettes ne restent que sur les 7 tables vues du dessus ; aucune figurine n'en touche une autre dans la grille.
- **27.11.2026, mise en page v2** (Diego : minimal, premium, concret ; le feed en bas) : en-tête centré (marque, « La Maison de l'Avent », « Vingt-quatre posts Instagram · du 1er au 24 décembre », une phrase d'explication, compteur « N sur 24 jours écrits », lien « Voir le feed ↓ ») ; les 24 jours sur une colonne de 820 px séparés par un filet (photo 172 px, « Jour N · date » en surtitre, thème en titre Lora, titre souligné, texte sur fond sable) ; le feed en bas (« Le résultat · Ton feed au 24 décembre »). Revu en 1440 et 390 px : pas de défilement horizontal.
- **27.11.2026, jours par deux + enregistrement vérifié** : les 24 jours sur deux colonnes (une seule sous 900 px). Stockage relié au projet `casa-senso-feed` en Production seulement : `casa-senso-feed-posts` (fra1, `BLOB_READ_WRITE_TOKEN`), relié par la commande `vercel blob store add` pilotée avec `expect`. Deux stockages vides créés lors des essais restent à supprimer dans Vercel par Diego : `casa-senso-avent-textes` (store_Wp73ENhIH72rnPW9) et `casa-senso-feed-textes` (store_KLOYIbXadK3L2QTv).
- Contrôles du 27.11.2026 (prouvé par agent) : PUT sans clé et avec mauvaise clé → 403 ; jour 25 → 400 ; PUT avec la clé → 200 puis GET relit le texte (accents et émoji intacts) ; saisie dans Chromium avec le lien `?cle=…` → « Enregistré à 16:16 », texte toujours présent après rechargement et visible par `curl /api/textes`. Entrées de test des jours 23 et 24 vidées ensuite. Non vérifié : Safari, vrai téléphone.
- Pour lire ses textes : ouvrir le même lien (tout s'affiche, avec la date d'enregistrement par jour) ou `curl https://casa-senso-feed.vercel.app/api/textes`.
- **27.11.2026, défaut trouvé au contrôle puis corrigé** : après un remplacement de fichier, la relecture immédiate renvoyait l'ancien texte pendant quelques secondes. Désormais chaque enregistrement crée un fichier daté `textes/jNN/<horodatage>.json` (jamais de remplacement, historique conservé) et la lecture prend le plus récent ; l'appareil garde aussi une copie du dernier texte enregistré et la renvoie si le serveur est en retard. Rejoué : trois écritures à la suite relues aussitôt (A, B, C corrects) ; saisie dans Chromium, rechargement immédiat sans la clé dans l'adresse (la clé est gardée sur l'appareil) : texte présent, champs modifiables. Entrées de test vidées (jours 23 et 24 : fichiers vides restants, sans effet à l'écran).
- **28.11.2026, maison sur la table en ligne** : https://casa-senso-maison-table.vercel.app (projet Vercel `casa-senso-maison-table`, noindex). Photos des 24 jours dans l'ordre du feed (couverture en premier), médailles de laiton agrandies, fenêtres 1 à 5 ouvertes par défaut, les autres bien fermées. Sources et script : `outputs/batches/CASA-AVENT-TABLE24-20261127/` (`publier-vercel.sh`, `FICHE-DE-LOT.md` version 4).
- **28.11.2026, /avent = la maison sur la table** (demande de Diego : l'intégrer au site pour voir le rendu sur Vercel). Page `src/pages/avent.astro` dans la charte du site (en-tête, titre Lora avec « Avent » en italique terracotta, bloc de nuit arrondi, « Comment ça marche », bande olive). Scène, fenêtre photo (crème, deux boutons : « Je veux la même chez moi » → /contact#formulaire, et Instagram), partage, frise des 24 jours : styles de la maquette v6 rangés sous `.avt`. Logique : `public/avent/table/maison.js` ; images : `public/avent/table/` (scènes 4K, intérieurs, 111 photos des 24 jours). Date réelle (heure de Zurich) ; `?jour=N` pour essayer une date, la barre de démo apparaît alors. L'ancienne page (maison de Noël et Père Noël) est gardée sur `/avent-pere-noel` (fichier `avent-pere-noel.astro`, non lié, sans fenêtre d'annonce).
- **Prévisualisation** : https://casa-senso-qitk23o1b-crm-real-estates-projects.vercel.app/avent?jour=6 (protégée par la connexion Vercel, cible « preview » ; production www.casa-senso.ch non touchée). Contrôlée sur le build local (1440 et 390 px) : 5 fenêtres ouvertes avec leur photo, 18 fermées, fenêtre photo et bouton contact, aucune erreur console, pas de défilement horizontal.
- **28.11.2026, choix pour Laetitia** (demande de Diego : intégrer aussi la toute première version et donner un lien pour que Laetitia choisisse). La maison aux volets dessinée (option A du 18.11) est remise dans la charte du site : `src/pages/avent-maison-dessinee.astro`, logique `public/avent/dessin/shared.js` et `maison.js` (source `proofs/avent-2026/a-maison.html`), mêmes 24 jours et photos que /avent, fenêtre photo avec « Je veux la même chez moi » (→ /contact#formulaire) et Instagram, ciel limité au bloc de nuit, barre de démo seulement avec `?jour=N`. Page de choix `src/pages/avent-choix.astro` (tutoiement, **à supprimer avant la mise en ligne**), vignettes `public/avent/choix/`.
- **Lien public pour Laetitia** : https://casa-senso-avent-choix.vercel.app/avent-choix (projet Vercel séparé `casa-senso-avent-choix`, copie statique du site compilé, noindex, la racine redirige vers la page de choix). Republier : `outputs/batches/CASA-AVENT-TABLE24-20261127/publier-choix-site.sh`. Le formulaire de contact n'envoie pas depuis cette copie. Projet `casa-senso` et www.casa-senso.ch non touchés. Contrôlé en ligne : pages 200, version A (5 fenêtres ouvertes avec photo), version B (24 fenêtres), aucune erreur, 1440 et 390 px sans défilement horizontal.
- **28.11.2026, fenêtre photo (retour de Diego)** : bouton plus compact « Parler de mon projet » (48 px, une ligne, → /contact#formulaire) à côté d'un bouton « Instagram » avec son logo (rond, logo seul sur téléphone) ; logo Casa Senso en haut du texte. Appliqué aux deux versions (/avent et /avent-maison-dessinee) et à la maquette casa-senso-maison-table ; lien de choix republié.
- **28.11.2026, textes des 24 posts** (Laetitia : « Tu me fais les textes et je te valide le tout », et le texte d'exemple du jour 4 va au jour 20, où l'on voit la carte « All I want for Christmas is you ») : 24 légendes écrites d'après les photos de chaque jour (titre « Fenêtre N · thème », voix de Laetitia, vouvoiement des abonnés, 5 hashtags), enregistrées sur https://casa-senso-feed.vercel.app (relues identiques). Copie : `social/2026-11-textes-avent/textes.json`. Correctif du feed : les jours 1 à 4 gardaient le statut « Exemple » malgré un texte enregistré (compteur à 20, modifications non enregistrées) ; republié, compteur à 24. L'erreur « stockage » du matin était passagère.
- **30.11.2026, /avent : maison du modèle de Laetitia** (lot `outputs/batches/CASA-AVENT-MAISON-LAETITIA-20261130`) : manoir crème, 24 portes kraft numérotées 1 → 24, rendus Higgsfield 4K (`public/avent/table/maison2-*.jpg`, `interieurs2-*.jpg`), une porte par case, chiffres peints, « volet » → « porte ». Aperçus mis à jour : prévisualisation protégée https://casa-senso-gwzjia8s5-crm-real-estates-projects.vercel.app/avent?jour=6 et copie publique https://casa-senso-avent-choix.vercel.app/avent?jour=6. Production non touchée ; non commité.

## 30.11.2026 · /avent : la vraie page publique (reprise « trop IA, trop template »)
- **Demande de Diego** : « créer la vraie page que les gens vont voir » ; photos des portes ouvertes « plus claires », « un peu mal mises » ; la page « fait un peu trop IA, un peu trop template ». Retouche dans la direction retenue (charte du site + maison du modèle de Laetitia) : pas de nouvelles pistes.
- **État avant (capture `outputs/batches/CASA-AVENT-MAISON-LAETITIA-20261130/qa/avant-page-ordi.png`)** :
  - Univers propre : FAIL. Bloc « nuit » sombre type widget, grille de 24 carrés sombres numérotés (calendrier numérique générique), « Comment ça marche » 01/02/03 en trois colonnes : rien ne vient de la maison ni de Laetitia.
  - Rythme : FAIL. Mention + H1 + sous-titre italique + filet + paragraphe, puis « label + H2 » répété (« Les vingt-quatre jours », « Comment ça marche ») : gabarit de page intérieure.
  - Décision gagnée : FAIL pour « Les vingt-quatre jours » (redit la maison) et « Comment ça marche » (une phrase suffit).
  - Ancrage métier : FAIL. Le travail de Laetitia (ses tables) n'apparaît qu'après un clic, en vignettes sombres.
  - Lisibilité : FAIL sur les portes ouvertes : voile dégradé + ombre intérieure à 55 %, porte à −78° qui couvre le bord gauche, recadrage au centre qui coupe le sujet.
- **Idée-source** : la maison du modèle de Laetitia. **Signes** : (1) la tuile kraft numérotée (porte kraft, chiffre serif crème, petit bouton de laiton) qui marque chaque jour partout ; (2) la guirlande en feston (trait encre et petites lumières) comme séparateur. Terracotta réservée aux actions (règle de la charte du site conservée pour les mots en italique des titres).
- **Sections → décision du visiteur** :
  | Section | Hésitation avant | Décision après | Ce qui la débloque |
  | --- | --- | --- | --- |
  | Tête : titre, une phrase, état du jour + bouton | « Qu'est-ce que c'est, qu'est-ce que je fais ? » | Ouvrir la porte du jour | Date réelle, bouton « Ouvrir la porte du N » |
  | La maison | « Où est la fenêtre du jour ? » | Toucher la porte | La maison, la porte du jour qui brille |
  | Le carnet des fenêtres | « Qu'y avait-il les jours précédents ? Ça vaut le coup de revenir ? » | Regarder une table, revenir demain, suivre sur Instagram | Les vraies photos (format d'origine) et les mots de Laetitia, du plus récent au plus ancien ; les portes à venir en tuiles kraft |
  | Bande olive (composant du site) | « Elle peut faire ça chez moi ? » | Prendre rendez-vous | Phrase et bouton existants |
- **Textes des jours** : légendes Instagram du 28.11 (`social/2026-11-textes-avent/textes.json`, à valider par Laetitia), sans hashtags, sans emojis, sans les phrases propres à Instagram (« rendez-vous demain », questions aux abonnés).
- **Fait (30.11.2026)** :
  - tête : titre sur une ligne (ordinateur), état du jour à droite avec sa tuile kraft et le bouton « Ouvrir la porte N » ; la veille, « La porte 1 s'ouvre demain matin » et un lien Instagram ;
  - maison : plus de bloc sombre autour ; hauteur réglée pour tenir entière dans le premier écran (1440 × 900 : de 243 à 892 px) ; une phrase de mode d'emploi dessous ; guirlande en feston (`src/components/Feston.astro`) ;
  - « Le carnet des fenêtres » (`#carnet`, construit par `maison.js`) : porte du jour (fermée : bouton ; ouverte : sa fenêtre), puis les fenêtres passées du plus récent au plus ancien, 4 visibles puis « Revoir les N fenêtres précédentes » ; chaque entrée : tuile kraft, date, titre, mots de Laetitia, trois photos au format d'origine 4:5 (la 3e porte « +N »), « Voir les N photos » et Instagram ; puis « Les prochaines portes » en tuiles kraft (clic : date d'ouverture) ;
  - retirés : grille sombre des 24 jours, « Comment ça marche », bandeau sous la scène ;
  - portes ouvertes : photo en pleine définition, plus de voile, filet kraft et ombre légère en haut seulement, cadrage à 42 % de la hauteur, porte rabattue à −98° ;
  - textes des 24 jours repris des légendes Instagram (script `outputs/batches/CASA-AVENT-MAISON-LAETITIA-20261130/textes-page.py`) ; espaces fines insécables posées en JS ;
  - image de partage propre à la page (`public/avent/og-maison-avent.jpg`, nouveau paramètre `ogImage` de `Base.astro`).
- **Revue après (1440 × 900 et 390 × 844, `?jour=6` et date réelle du 30.11)** :
  - Univers propre : PASS. Tuile kraft dans la tête, le carnet et les portes à venir ; feston entre maison et carnet ; terracotta seulement sur les actions et l'italique des titres ; pied de page du site inchangé.
  - Rythme : PASS. Une seule introduction « label + titre » (la tête) ; le carnet a sa propre composition (tuile, texte, photos).
  - Décision gagnée : PASS. Tête = action du jour ; maison = ouvrir ; carnet = voir les tables passées et revenir ; bande olive = rendez-vous.
  - Ancrage métier : PASS. Les tables de Laetitia, en grand, dès le défilement.
  - Lisibilité : PASS, sans défilement horizontal ; photos des portes ouvertes claires et entières (`qa/avant-apres-portes.png`).
  - Fonctionnement : clic photo du carnet → fenêtre de lecture sur la bonne photo ; « Revoir… » ; porte à venir → date ; « Ouvrir la porte 6 » → ouverture, fiche, puis entrée ajoutée en tête du carnet ; `astro build` OK.
  - NON VÉRIFIÉ : vrai téléphone, Safari ; textes des jours non validés par Laetitia.
- **Non déployé** : aperçus Vercel à mettre à jour sur demande.
- **30.11.2026, plus tard · « plus simple et efficace, comme une décoration »** (Diego : « trop d'informations ») : carnet des fenêtres, portes à venir et guirlande retirés. La page = tête (titre, état du jour, bouton), la maison, une phrase (« Une porte s'ouvre chaque matin, du 1er au 24 décembre. Touchez celle du jour. »), la bande olive. Les jours passés restent accessibles en touchant leur porte ouverte.
  - **Bug corrigé** : sur les portes 21 et 22, l'arc en pierre de la porte d'entrée traversait les chiffres ; ils sont remontés au-dessus de l'arc (`.case.arche-g/.arche-d .num`).
  - **Fenêtre surgissante** (`AventAnnonce.astro`) : nouvelle image `public/avent/annonce-maison.jpg` (recadrage 4:5 du rendu Higgsfield 4K de la page, aucune génération) ; `?annonce=1` force son affichage pour contrôle. Bandeau olive et décorations de Noël de l'accueil (mode `html.noel` jusqu'au 7 janvier) inchangés et actifs en local.
  - Revue : 1440 × 900 et 390 × 844, accueil avec fenêtre surgissante, bandeau et mode Noël ; /avent sans défilement horizontal ; `astro build` OK. Non déployé.
- **30.11.2026, retours de Diego** : tuile kraft retirée à côté de l'état du jour (« La porte 1 s'ouvre demain matin ») ; sous la maison, bloc « Le calendrier, en bref » (Quand · Derrière chaque porte · Sur Instagram), filets encre. Revu à 1440 et 390 px, build OK, non déployé.
- **30.11.2026, retour de Diego (« évite en bref… reprends le copywriting du site »)** : le bloc devient « Mon calendrier de l'*Avent* », à la première personne comme le reste du site (« Les espaces que je repense », « Suivez mes projets sur Instagram ») : accroche « Une porte chaque matin. Une décoration de fête derrière chacune. », deux phrases, lien « Suivez mes décorations sur Instagram ». Étiquettes et « jusqu'à l'Épiphanie » retirés. Texte proposé par Contrast, à valider par Laetitia.
- **30.11.2026, aperçus mis à jour** (demande de Diego) : https://casa-senso-2a9dbfwz4-crm-real-estates-projects.vercel.app/avent (protégé) et https://casa-senso-avent-choix.vercel.app/avent (public). **Constat** : www.casa-senso.ch sert déjà le site Astro, mais sa page /avent est une ancienne version (titre « Calendrier de l'Avent | Casa Senso, décoration d'intérieur à Neuchâtel », sans la maison de Laetitia) ; production non mise à jour sans accord de Diego.
- **30.11.2026, mise en ligne sur www.casa-senso.ch** (accord de Diego) :
  - **Constat** : la production venait d'une autre machine (commits du 22.11 sur `origin/main` absents d'ici : cookies, mentions légales, schema.org, page 404, plan du site, /avent ancienne version). Déployer ce dossier tel quel les aurait effacés.
  - **Méthode** : copie de travail temporaire de `origin/main`, ajout des fichiers de l'Avent (page /avent, `AventAnnonce.astro`, images de la maison et des 24 jours, décorations de Noël de l'accueil), conflits résolus en gardant le gabarit en ligne (cookies, SEO) + la fenêtre surgissante ; build et test local, puis `vercel deploy --prod`. Le résultat est sur la branche locale **`mise-en-ligne-avent-20261130`** (commit c2e4ad6, non poussé).
  - **Accueil** : nouvelle section de saison « La Maison de l'*Avent* » (classe `si-noel`, visible jusqu'au 6.1.2027), entre la citation et « Votre projet » : image de la maison, texte à la première personne, ligne du jour (« La première porte s'ouvre demain matin. », puis la porte du jour), boutons « Ouvrir le calendrier » et Instagram.
  - **Contrôle en ligne** : /, /avent, mentions légales, confidentialité, réalisations, plan du site en 200 ; /avent avec la nouvelle maison ; robots « index, follow ».
  - **À faire** : ce dossier (`main`) reste en retard de 9 commits sur `origin/main` ; fusionner `mise-en-ligne-avent-20261130` avant tout nouveau déploiement depuis ici, sinon la production repartirait en arrière.
## 22.11.2026 · Calendrier de l'Avent sur le site (`/avent`)
- **Choix de Laetitia** (e-mail du 19.11.2026, fil « Casa Senso : nouvelle version du site + calendrier de l'Avent ») : « on est fan des deux mais on a une préférence pour la maison ». Option A « La maison aux volets » (v3) retenue.
- **Intégration** : `src/pages/avent.astro`, avec l'en-tête et le pied de page du site, sans animation d'entrée (`Base intro={false}`, l'intro est comptée comme vue pour la suite de la visite). Barre de démo retirée ; aperçu d'une date par `?apercu=N`, lien direct `#jour-N`. Mémoire des planches vues : `localStorage` `casa-avent-2026-vu`. Avant le 1er décembre : compte à rebours et dessin de la bâtisse.
- **Contenu** : `src/data/avent.ts`, une ligne par jour (titre, texte, image 4:5, adresse du post), vide pour l'instant. Sans contenu, une fenêtre ouverte montre une lumière chaude, la fiche du jour un grand chiffre et « Voir sur Instagram » vers le profil. Photos d'exemple de la maquette retirées.
- **Surprise** : au build, les jours postérieurs à la date du jour (heure de Zurich) sont publiés sans contenu. Il faut donc remettre le site en ligne chaque matin de décembre après avoir ajouté la planche (`AVENT_JUSQUA=24` pour un aperçu interne complet). Option à décider : un crochet de déploiement Vercel appelé chaque matin à 6 h.
- **Textes** : passés à la première personne (« j'ouvre une planche », « le lien de mon profil »), comme le reste du site.
- **Revue** : 1440 et 390 px, états 30 nov., 9 déc. et 24 déc., fenêtre de lecture ouverte, aucune erreur console, aucun défilement horizontal. Corrigés : légende sur téléphone, étiquette « Aujourd'hui » de la porte sur téléphone, légende avant le 1er décembre. NON VÉRIFIÉ : vrai téléphone, Safari.
- **22.11.2026, v2 « dessin de façade »** (retour de Diego : « le rendu est encore trop IA ») :
  - Retiré : nuit brun-noir, dorures et halos, étoiles et neige animées, guirlande lumineuse, glaçons, sapins, cœurs sur les volets, légende à pictogrammes lumineux, section « Comment ça marche » en trois colonnes numérotées (son contenu passe dans le texte d'introduction).
  - Idée-source : le relevé de façade d'architecte (Laetitia « lit les plans »). Papier crème du site, façade au trait encre 1,5 px, chaînes d'angle et tuiles hachurées, cotation « 24 fenêtres · du 1er au 24 décembre » sous la façade.
  - États : volets blancs au trait (à venir), volets ocre pleins (à découvrir), volets ouverts sur une couleur pleine de la charte en attendant la planche (prune, sauge, rose, olive, encre ; le terracotta reste aux boutons, l'ocre aux volets à découvrir). « aujourd'hui » en Lora italique avec flèche dessinée.
  - Mise en page : textes alignés à gauche, introduction à gauche et façade à droite sur ordinateur ; appel final en bande olive avec la bâtisse au trait crème du site. Avant le 1er décembre, la planche du jour montre les volets fermés du jour 1.
  - Revue : 1440 et 390 px, avant décembre, 9 et 24 décembre, fenêtres vues, fenêtre de lecture ; aucune erreur console, aucun défilement horizontal. NON VÉRIFIÉ : vrai téléphone, Safari. Ancienne version : commit cf55921.
- **22.11.2026, v2 abandonnée** : Diego, en voyant la v2 « dessin de façade » : « c'était mieux avant ». Retour à la version de nuit (commit cf55921) ; la v2 reste dans l'historique (commit 702d722).
- **En ligne** : https://casa-senso-apercu.vercel.app/avent (22.11.2026). L'ancienne page de présentation https://casa-senso-avent.vercel.app reste en ligne (deux options) ; à retirer quand Laetitia a vu la version finale.
- **30.11.2026, fusion et retouches** : branche `mise-en-ligne-avent-20261130` fusionnée dans `main` (commit 72b0760 ; `main` en avance de 4 commits sur `origin/main`, non poussé). Pages de travail `avent-choix`, `avent-maison-dessinee`, `avent-pere-noel` sorties du site publié (`site/proofs/avent-2026/pages-ecartees/`). Bandeau de l'Avent collant avec le menu (`--bandeau-h`), bouton « Passer » retiré (commit 057cb9d). Testé en local 1440 et 390 px ; **en production le 30.11.2026** (accord de Diego), vérifié en ligne : pages en 200, « Passer » absent, bandeau et menu collés (0–42 et 42–119 px), /avent-choix en 404.
