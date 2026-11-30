# Prompt Codex · besoins des consommateurs suisses à Noël (décoration) et mots-clés

Rédigé le 26.11.2026 pour Codex, à lancer depuis `~/brandiamemory/casa-senso`.

---

Tu travailles dans le dépôt du client Casa Senso (`~/brandiamemory/casa-senso`). Avant de commencer, lis `CLAUDE.md`, `docs/decisions-strategie.md`, `veille/influence-avent-2026.md` et `site/public/avent/avent.js` (contenu des jours du calendrier). Si le skill `marketing-campaign-system` est disponible, suis ses modules 1 (marché), 3 (client) et 6 (angles).

## Contexte
Casa Senso est une décoratrice d'intérieur indépendante à Corcelles (Neuchâtel), qui travaille pour des particuliers et des professionnels de la région. Du 1er au 24 décembre 2026, elle publie un calendrier de l'Avent : chaque jour, une table de fête, un sapin ou un buffet de Noël tiré de son shooting, sur Instagram et sur la page `/avent` de son site. On prépare une petite campagne Meta de visibilité locale (Neuchâtel et environs, environ CHF 200 à 300 sur trois semaines, à partir du 1er décembre) qui envoie vers cette page. Pour choisir les angles et les accroches, on a besoin de savoir ce que les gens cherchent et ressentent à Noël en matière de décoration, en Suisse et surtout en Suisse romande.

## Ce que tu dois produire
Un fichier `veille/besoins-noel-deco-2026.md`, en français, lisible en 10 minutes, avec :

1. **Mots-clés recherchés** (Suisse, langue française en priorité ; allemand en complément s'il reste du temps), regroupés par thème : table de Noël, déco de Noël maison, sapin, couronne de l'Avent, idées et tendances, déco extérieure, « pas cher », DIY, décoratrice ou conseil. Tableau : mot-clé · volume mensuel moyen en Suisse · pic saisonnier (mois) · intention (inspiration, achat, service, DIY) · source et date de la mesure. Vise 40 à 80 mots-clés, puis mets en avant les 15 plus utiles pour nous.
2. **Besoins et tensions**, classés par fréquence. Pour chacun : la phrase type en mots de consommateur, 2 ou 3 citations exactes avec leur lien et leur date, le nombre d'occurrences relevées, et s'il s'agit d'une envie (recevoir, faire beau, faire différent, transmettre) ou d'un stress à éviter (manque de temps ou d'idées, budget, peur du kitsch, petite surface, tout racheter chaque année).
3. **Scènes de vie et déclencheurs** : les moments précis où le besoin devient urgent (premier repas de famille chez soi, invités le 24, premier Noël dans un nouvel appartement, etc.), seulement s'ils apparaissent dans les sources.
4. **Tendances déco Noël 2026** (couleurs, matières, styles), avec leurs sources. Signale ce qui correspond aux 24 tables du calendrier (`avent.js`).
5. **Ce que font les autres** : 3 à 6 publicités Meta de décembre 2025 ou de novembre 2026 (marques de déco, d'art de la table, décoratrices, de préférence suisses ou françaises), lues dans la bibliothèque publicitaire de Meta. Pour chacune, 7 lignes : offre · angle (« j'achète parce que… ») · levier émotionnel · niveau de conscience · scène de vie · concept créatif · déclinaison. Ajoute le lien.
6. **Synthèse** : les 5 besoins à retenir, classés ; **2 angles à tester**, de deux familles d'émotion différentes (une envie et un stress levé), chacun relié au calendrier de l'Avent comme réponse ; 10 accroches courtes en français, au vous, sans prix ni promotion ; ce qui reste à vérifier.

## Sources, par ordre de préférence
- Volumes de recherche : DataForSEO s'il est configuré sur cette machine (localisation Suisse, langue français ; une seule passe groupée, annonce le nombre de requêtes et le coût avant de lancer). Sinon Google Trends (Suisse, 2021 à 2026, saisonnalité relative). Si aucun volume n'est mesurable, écris « inconnu » : n'estime jamais un volume.
- Mots des consommateurs : forums et discussions (Reddit r/Suisse, r/askswitzerland, r/france, r/DecorationInterieure ; forums romands), commentaires sous des posts ou articles de déco de Noël, questions « Les gens demandent aussi ». Médias romands (RTS, 24 heures, Le Temps, Femina.ch, Arcinfo) pour les habitudes et budgets de Noël en Suisse.
- Tendances : rapports de grandes marques ou plateformes (Pinterest Predicts, Maisons du Monde, IKEA, Westwing, Interio, Manor, Globus), en citant la page et sa date.

## Règles
- Aucune donnée inventée : chaque chiffre, citation ou tendance porte sa source et sa date. Sépare clairement « constaté » et « hypothèse ».
- Citations exactes, dans leur langue d'origine, sans reformulation.
- N'écris ni le nom de la cliente, ni son adresse, ni « Casa Senso » dans une recherche web ou un outil externe : uniquement des requêtes génériques (« table de Noël idées », « déco Noël Suisse »…).
- Ne contacte personne, ne publie rien, ne modifie aucune campagne ni aucun fichier en dehors de `veille/`.
- Limite-toi à environ 2 heures. Si une partie bloque (Instagram ou bibliothèque Meta illisibles sans compte, par exemple), note-le dans une section « Limites » et passe à la suite.
- À la fin, donne en 5 lignes : le fichier créé, les 2 angles proposés, les 3 mots-clés les plus forts, et ce que tu n'as pas pu vérifier.
