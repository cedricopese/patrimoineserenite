# Déploiement o2switch (Passenger) — Patrimoine & Sérénité

Deux applications Passenger sont hébergées hors docroot sur le compte `hrgp5158@o2` :

| Application | Dossier serveur | URL |
| --- | --- | --- |
| Site SvelteKit (`adapter-node`) | `/home/hrgp5158/patrimoineserenite-app` | `https://patrimoineserenite.ynicos.com/` |
| PocketBase 0.35 (proxy Bun + `libpbserver.so`) | `/home/hrgp5158/patrimoineserenite-pb` | `https://patrimoineserenite.ynicos.com/pb` |

Le docroot `/home/hrgp5158/patrimoineserenite.ynicos.com` contient :

- `.htaccess` (copie de `deploy/htaccess-site`) qui monte l'application Node sur `/` ;
- `pb/.htaccess` (copie de `deploy/htaccess-pb`) qui monte PocketBase sur `/pb`.

## Contenu de l'application site

- `build/` (sortie de `npm run build`, client + serveur)
- `server.cjs`, `package.json`, `package-lock.json`
- `node_modules/` (dépendances de production uniquement : `npm ci --omit=dev`)
- `.env` (voir `.env.example`, avec `ORIGIN=https://patrimoineserenite.ynicos.com`, `PB_URL=https://patrimoineserenite.ynicos.com/pb`, `PB_PROXY_KEY`, `SESSION_SECRET`, `FONTS_DIR`)
- `data/fonts/` (polices téléchargées localement ; les polices historiques par défaut sont dans `static/fonts/legacy` et donc déjà incluses dans `build/client`)
- `tmp/` (dossier Passenger pour `touch tmp/restart.txt`)

## PocketBase

- `app.js` : copie de `deploy/pb-app.js` (proxy HTTP/SSE vers PocketBase chargé via Bun FFI) ;
- `libpbserver.so` : bibliothèque PocketBase 0.35 compilée (identique aux autres instances du compte) ;
- `pb_data/` : base SQLite + stockage, initialisée localement avec `scripts/pb-schema.mjs` et `scripts/pb-seed.mjs` puis nettoyée des données de test ;
- `proxy.key` : clé secrète partagée ; le proxy exige l'en-tête `x-ps-pb-key` pour toute route `/api/collections/_superusers` et retire cet en-tête avant de transmettre à PocketBase. `/_/` est désactivé.

Toutes les collections (`pages`, `site_data`, `site_themes`, `media`, `contact_messages`, `appointments`) ont des règles superuser uniquement : le navigateur ne contacte jamais PocketBase directement (les médias téléversés sont servis par la route SvelteKit `/media/[id]/[fichier]`).

## Mise à jour

1. `npm run check && npm run build` en local ;
2. archiver `build/`, `server.cjs`, `package.json`, `package-lock.json`, `data/` et `tmp/`, envoyer sur le serveur, extraire dans `patrimoineserenite-app` (sans écraser `.env` ni `node_modules` si les dépendances n'ont pas changé) ;
3. `touch /home/hrgp5158/patrimoineserenite-app/tmp/restart.txt` ;
4. pour une mise à jour du schéma ou des contenus par défaut : sauvegarder `pb_data`, exécuter `scripts/pb-schema.mjs` / `scripts/pb-seed.mjs` avec l'URL et les identifiants de production.
