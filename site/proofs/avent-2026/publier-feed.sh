#!/bin/zsh
# Publie le feed Instagram de l'Avent avec la saisie des titres et textes de Laetitia
# sur le projet Vercel casa-senso-feed (équipe Contrast Workspace, scope crm-real-estates-projects).
# Page : /  (feed/index.html) · API : /api/textes (stockage Vercel Blob « casa-senso-avent-textes », fra1).
# Variables du projet (Production) : BLOB_READ_WRITE_TOKEN (ajoutée en reliant le stockage), AVENT_CLE (clé d'écriture du lien).
set -e
SRC=${0:A:h}
D=$(mktemp -d)/feed-deploy
mkdir -p "$D"
cp -R "$SRC"/feed/. "$D"/
cp -R "$SRC"/api "$D"/
cp "$SRC"/package.json "$D"/
print '{ "cleanUrls": false, "headers": [ { "source": "/(.*)", "headers": [ { "key": "X-Robots-Tag", "value": "noindex, nofollow" } ] } ] }' > "$D/vercel.json"
if [[ -f "$SRC/.vercel-feed/project.json" ]]; then mkdir -p "$D/.vercel" && cp "$SRC/.vercel-feed/project.json" "$D/.vercel/"; fi
cd "$D" && vercel deploy --prod -y --scope crm-real-estates-projects
