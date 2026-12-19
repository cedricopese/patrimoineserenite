# Patrimoine & Sérénité — site, édition en ligne et administration

Refonte complète du site **Patrimoine & Sérénité** (conseil en gestion de patrimoine indépendant) en conservant l'apparence historique : typographies ACaslon Pro / Hurme Geometric Sans / Marta servies localement, grille en rangées pleine largeur, palette bleu `#2f446d` / or `#dab787` / gris clair, boutons verts, filets dorés, images et objets mosaïques du fond.

- **Stack** : SvelteKit 2 / Svelte 5 (runes), Tailwind CSS 4 (administration, éditeur et panneau de réglages), PocketBase 0.35, GSAP, Rolly.js.
- **Site public** : `/` (Accueil), `/notre-societe`, `/notre-offre`, `/nos-agrements-et-diplomes`, `/contact`, `/mentions-legales`, plus toute page dynamique créée dans l'admin.
- **Administration** : `/admin` est volontairement limité à un **gestionnaire de rendez-vous** (tableau de bord, filtres/recherche, création, modification, statuts, suppression, notes internes).
- **Édition en ligne** : bouton **« Éditer le site »** sur le site public lorsqu'un administrateur est connecté.
- **Production** : https://patrimoineserenite.ynicos.com (branche `dev`, release GitHub `v2.0.0`).

## Sauvegarde de l'ancien site

La sauvegarde du site historique (pages PHP, CSS, polices, images, documents PDF et drapeaux récupérés depuis `https://patrimoine-serenite.com`) se trouve à la racine du projet :

`sauvegarde_patrimoine-serenite.com_2026-12-19.tar.gz`

Elle est ignorée par Git (`.gitignore`).

## Démarrage local

Prérequis : Node.js 22+ et le binaire PocketBase 0.35 (`.pb/pocketbase.exe` sous Windows).

```powershell
npm install
# Copier .env.example vers .env et adapter si besoin
.pb\pocketbase.exe superuser upsert admin@patrimoineserenite.local "LocalDev!2026" --dir=./.pb/pb_data_local
.pb\pocketbase.exe serve --http=127.0.0.1:8091 --dir=./.pb/pb_data_local
npm run pb:schema
npm run pb:seed
npm run dev
```

Le site est disponible sur **http://localhost:5300**. Le proxy Vite redirige `/pb` vers PocketBase (`127.0.0.1:8091`).

Variables `.env` (voir `.env.example`) :

| Variable | Rôle |
| --- | --- |
| `PUBLIC_SITE_URL` | URL publique du site (`http://localhost:5300` en local) |
| `PUBLIC_PB_URL` | chemin public de PocketBase (`/pb`, non utilisé par le navigateur pour les données privées) |
| `PB_URL` | URL interne de PocketBase (`http://127.0.0.1:8091` en local, `https://…/pb` en production) |
| `PB_ADMIN_EMAIL` / `PB_ADMIN_PASSWORD` | superutilisateur PocketBase ; sert aussi de compte de connexion à `/auth/login` et à l'édition du site |
| `PB_PROXY_KEY` | clé partagée avec le proxy PocketBase de production (`x-ps-pb-key`, vide en local) |
| `SESSION_SECRET` | signature HMAC des sessions d'administration (cookie `ps_session`, `httpOnly`, `sameSite=strict`) |
| `FONTS_DIR` | dossier des polices téléchargées localement (`data/fonts` par défaut) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | notifications e-mail de contact/rendez-vous (optionnel) |
| `MAIL_FROM`, `MAIL_TO` | expéditeur / destinataire des notifications |

## Modèle de données PocketBase

Le schéma et les contenus par défaut sont versionnés dans `scripts/` :

- `scripts/pb-schema.mjs` — collections, règles et index ;
- `scripts/pb-seed.mjs` — pages, réglages, médiathèque ;
- `scripts/content-data.mjs` — contenus, thème et palette par défaut.

Collections (toutes **verrouillées, règles superuser uniquement**) :

- `pages` : `title`, `slug`, `published`, `draft` (JSON : `title`, `blocks`, `seo`), `translations` (réservé aux traductions futures) ;
- `site_data` : `key` (`identity`, `theme`, `navigation`, `reservation`, `seo`), `published`, `draft` ;
- `site_themes` : thèmes visuels enregistrés (`name`, `value` = thème complet avec palette et références `palette:id`) ;
- `media` : médiathèque (images historiques `/images/…` + téléversements servis par `/media/[id]/[fichier]`) ;
- `contact_messages` : messages des formulaires de contact et de rendez-vous ;
- `appointments` : demandes de rendez-vous et rendez-vous créés dans l'admin (`reference`, `name`, `firstname`, `email`, `phone`, `company`, `topic`, `date`, `slot`, `message`, `status`, `admin_notes`, `source`, `contact_message`).

Le navigateur ne lit et n'écrit jamais directement dans PocketBase : le serveur SvelteKit passe par un jeton superuser (avec `x-ps-pb-key` en production) et relaie les fichiers média.

## Pages publiques et blocs éditables

Chaque page est un document `{ title, blocks[], seo }`. Le premier bloc est un bandeau `hero` (titre H1, sous-titre optionnel, image de fond remplaçable) ; il porte l'en-tête superposé et ne peut pas être supprimé. Les blocs suivants peuvent être ajoutés, modifiés, réordonnés et supprimés :

- **Section texte & image** : titre, filets décoratifs, paragraphes, listes à puces, bouton (libellé + lien), image à gauche/droite, fond blanc / or / bleu / gris clair, alignement centré ou gauche ;
- **Deux colonnes** : deux colonnes de texte (paragraphes + listes) avec titre et filets, pour « Notre histoire / Notre approche » ;
- **Liste** : panneau coloré à gauche (titre) et liste blanche à droite (éléments à puces et/ou documents PDF téléchargeables), pour « Notre offre » et « Nos agréments et diplômes » ;
- **Profil** : image optionnelle, nom, fonction, paragraphes et sous-sections (équipe / dirigeants) ;
- **FAQ** : questions / réponses ;
- **Galerie** : images en grille ou bandeau pleine largeur ;
- **Contact** : texte d'introduction + formulaire de contact (option prise de rendez-vous) ;
- **Réservation** : texte, note et formulaire de prise de rendez-vous dédié.

### Édition en place

1. Se connecter sur `/auth/login` avec le compte défini dans `.env`.
2. Sur le site public, cliquer sur **« Éditer le site »** (bouton en bas à droite).
3. En mode édition :
   - tous les textes (titre, titres de section, paragraphes, FAQ, listes, navigation, identité, pied de page) sont éditables en cliquant dessus ;
   - chaque image dispose du bouton **« Remplacer l'image »** ouvrant la médiathèque (avec téléversement) ;
   - les boutons d'édition permettent d'ajouter/supprimer des paragraphes, listes, éléments, questions, images, sous-sections, documents PDF et des blocs entiers, ou de les réordonner ;
   - **Enregistrer** sauvegarde un brouillon par page et par clé de réglage (les visiteurs ne voient que la version publiée) ;
   - **Publier** copie le brouillon dans la version publiée (page + réglages du site + navigation) ;
   - **Quitter** revient à la version publiée.
4. Création de pages :
   - onglet **Pages** : titre, slug proposé automatiquement, ajout optionnel au menu, puis **« Créer la page et l'ouvrir »** ouvre directement la nouvelle page en édition avec un bandeau `hero` ;
   - onglet **Navigation** : ajouter un lien interne (ex. `/partenaires`), puis **« Créer la page »** à côté du lien ;
   - cliquer sur **Publier** pour rendre la page et le lien visibles publiquement.

## Panneau de réglages (popover latéral rétractable)

Panneau de **390 px**, sans flou d'arrière-plan, angles arrondis 8 px, croix de fermeture blanche, séparateurs fins et discrets. Une poignée verticale **« Paramètres du site »** (chevron, texte vertical, points de préhension) permet de l'ouvrir/fermer par clic ou glissement. Tous les nombres et listes de moins de 7 choix utilisent des **sliders fins sans bordure** ; les couleurs s'éditent dans un **popover HSLA** (sliders H, S, L, A, aperçu, champ hexadécimal compact). Les modifications s'appliquent en direct ; le panneau ouvert affiche le rendu normal du site (guides d'édition masqués).

Onglets :

- **Thèmes** : enregistrer tous les réglages visuels actuels sous un nom, appliquer un thème enregistré, revenir au thème par défaut, supprimer un thème (`site_themes`). Un thème conserve la palette et les références `palette:id`.
- **Identité** : logo (2 lignes), accroche, dirigeant, adresse, téléphone, e-mail, pied de page (baseline, copyright, hébergeur, directeur de publication, mentions légales, crédit).
- **Navigation** : libellés, liens, ordre, ajout/suppression, création de la page correspondante.
- **Pages** : création de page, liste des pages, SEO par page (titre SEO, description meta, image de partage, indexation `index`/`noindex`).
- **Thème & mise en page** :
  - *Largeurs* : mode largeur du site (pleine largeur / fixe), largeur fixe, marges, espace entre blocs, largeur de l'en-tête, marges de l'en-tête ;
  - *En-tête & menu* : disposition, répartition/alignement, menu (largeur, gap, taille, graisse, interlettrage, alignement desktop/mobile, padding et arrondi des liens, disposition liste/horizontale/grille) ;
  - *Listes & grilles* : disposition, colonnes, justification, alignement des listes à puces, boutons et galeries ;
  - *Couleurs* : palette du thème et couleurs de chaque élément ;
  - *Typographie* : polices titres / texte / menus / titres de section & boutons, tailles, graisses, interlignes, casse, interlettrage ;
  - *Boutons* : état normal et état survol (fond, texte, bordure, épaisseur), padding, taille du texte, arrondi, transition (durée + courbe), et images/champs (arrondi des images, fond/bordure/texte des champs) ;
  - *Objets* : opacité, échelle et vitesse de parallaxe propre à chacun des 4 objets mosaïques du fond ;
  - *Rolly* : ease, sensibilité souris/tactile, largeur et couleur de la poignée de scroll, largeur au survol.
- **Animations** :
  - *Survol* : états **Normal** et **Survol** des liens du menu, titres, paragraphes et liens du contenu (couleur, fond, déplacement X/Y, échelle, rotation, opacité, interlettrage ; couleur sur « Auto » = couleur du thème). L'option animation activée/désactivée et la dynamique choisie sur l'état Normal pilotent la transition vers le survol et le retour ; désactivée, la transition est instantanée ; le stagger s'applique aux liens du menu ;
  - *Dynamiques* : création/suppression de dynamiques réutilisables (nom, durée, délai, stagger, easing fluide, doux, naturel, linéaire, stop motion 3 / 6 / 12 images) ;
  - *Entrée de page* : activation, dynamique, durée et décalage du header, délai et décalage des objets de fond, bouton « Rejouer l'aperçu » ;
  - *Logo* (optionnel, désactivé par défaut) et *Images* (effet Halo Mosaic, désactivé par défaut).
- **SEO** : nom du site, modèle de titre (`%s`), titre par défaut, description, mots-clés, URL canonique de base, image de partage, compte Twitter/X, indexation autorisée/bloquée, codes de vérification Google Search Console et Bing, Google Tag Manager, `theme-color`, type d'établissement, fourchette de prix, adresse, ville/région/pays, horaires, profils `sameAs`, locale, fondateur/auteur.
- **Réservation** : texte d'introduction, note, message de confirmation et objets de rendez-vous proposés.

## Palette de couleurs du thème

La palette par défaut (`theme_colors`) contient 16 couleurs de base protégées (nom et suppression verrouillés, valeur modifiable) : `text`, `background`, `heading`, `link`, `accent`, `primary`, `button`, `button-text`, `hover`, `nav`, `input-bg`, `input-border`, `input-text`, `scrollbar`, `muted`, `section-grey`.

Chaque réglage de couleur du site (y compris les couleurs de survol, les couleurs des états Normal/Survol et `theme-color`) peut pointer vers une couleur de la palette (`palette:id`) ou utiliser une couleur HSLA personnalisée ; « Auto » restaure la couleur d'héritage quand c'est pertinent. Les couleurs personnalisées peuvent être ajoutées, renommées, modifiées et supprimées ; supprimer une couleur personnalisée remplace ses références par sa valeur. Modifier une couleur de la palette met immédiatement à jour tous les réglages liés.

## Animation d'entrée de page

À chaque chargement **et à chaque navigation interne** : l'en-tête apparaît séquentiellement (plus lent), puis tous les éléments du contenu (titres, paragraphes, éléments de listes, images, champs de formulaire rapides), pendant que les 4 objets mosaïques du fond arrivent presque simultanément avec le contenu (léger décalage configurable). Un masque anti-flash (`html.ps-intro-pending`) masque les cibles avant l'hydratation, GSAP applique ses états initiaux puis retire le masque, et les transitions CSS de survol sont neutralisées pendant l'entrée (`html.ps-intro-running`). Avec `prefers-reduced-motion: reduce` : aucune animation d'entrée, contenu immédiatement visible, aucun scroll virtuel (scroll natif).

## Scroll Rolly, GSAP et parallaxe

- Rolly.js gère le scroll virtuel (`src/lib/actions/rolly.js`, état partagé `src/lib/scroll/rolly-store.js`).
- La largeur de la barre de défilement native est mesurée avant l'activation de Rolly puis réservée à droite de la scène virtuelle et des objets de fond : aucun décalage du contenu, barre Rolly cliquable au bord de la fenêtre.
- La poignée de scroll est carrée (sans arrondi), de largeur et de couleur paramétrables, avec élargissement doux au survol.
- GSAP anime les 4 objets mosaïques (`BackgroundObjects.svelte`) selon la position Rolly : translation verticale uniquement, vitesse propre à chaque objet, opacité et échelle réglables. La rotation décorative est portée par un enfant distinct.

## SEO et référencement

- Balises générées côté serveur par page : `<title>`, description, mots-clés, robots, URL canonique, Open Graph, Twitter Cards.
- JSON-LD `ProfessionalService`/`LocalBusiness`/`Organization` + `WebSite` (nom, URL, image, description, téléphone, e-mail, adresse, ville/région/pays, horaires, prix, fondateur, `sameAs`, langue).
- `/sitemap.xml` (pages `noindex` exclues) et `/robots.txt` (exclut `/admin`, `/auth/`, `/api/`), générés automatiquement.
- La politique CSP (en-tête HTTP de production) autorise Google Tag Manager (`script-src`, `frame-src`, `connect-src`) ; le script GTM n'est injecté que si un ID `GTM-…` valide est configuré dans l'onglet SEO.

## Polices locales

Polices historiques dans `static/fonts/legacy/` : **ACaslon Pro** (titres, texte), **Hurme Geometric Sans** (titres de section, boutons), **Marta** (menus) ; préchargées dans le `<head>`. Les polices Google Fonts, Fontshare et système sont sélectionnables dans l'onglet Typographie : elles sont téléchargées au moment du choix dans `data/fonts/`, servies par `/fonts/[dossier]/[fichier]` et préchargées — aucun appel direct du navigateur à Google Fonts ou Fontshare en production.

## Multilingue (préparé, non traduit)

Le site est prêt à être traduit : langues déclarées dans `src/lib/i18n.js` (FR, EN, ES, RU), sélecteur dans l'en-tête avec **bouton drapeau + liste déroulante** (façon unbored.be), cookie `ps_lang`, attribut `<html lang>` rendu côté serveur, et libellés d'interface passant par `t()`. Tant qu'aucune traduction n'est ajoutée, les libellés retombent sur le français ; la colonne `translations` de `pages` est réservée aux contenus traduits.

## Formulaires de contact et de rendez-vous

- Le formulaire de contact comporte Nom, Prénom, Société, E-mail, Téléphone, Sujet (Demande d'informations / Prendre rendez-vous / Autre) et Message. Avec le sujet « Prendre rendez-vous », des champs Date, Moment et Objet du rendez-vous apparaissent.
- Le bloc **Réservation** propose un formulaire dédié (mêmes champs + date/moment/objet).
- Chaque envoi crée un message dans `contact_messages` et, pour une demande de rendez-vous, un rendez-vous **En attente** dans `appointments` avec une référence `RDV-AAAAMMJJ-XXXX` (si la création du rendez-vous échoue, le message orphelin est supprimé). Un honeypot et une limitation de débit par IP protègent les endpoints.
- `/admin` permet de gérer ces rendez-vous : tableau de bord (à venir, à confirmer, confirmés, aujourd'hui), filtres statut/période, recherche, création, modification, changement de statut (En attente, Confirmé, Terminé, Annulé), suppression et notes internes.

## Sécurité et validation

- `/admin`, `/api/admin/*` et `/api/edit/*` protégés côté serveur (`hooks.server.js`) ; API non authentifiée → `401` JSON, page admin → redirection `/auth/login`.
- Assainissement serveur de toutes les entrées (`src/lib/server/edit.js`) : couleurs (palette/hex/rgb/hsl uniquement), URL (`javascript:` refusé), blocs et types énumérés, longueurs/quantités, nombres bornés, polices, identité, navigation, réservation, SEO (`gtm_id` au format `GTM-…`, `sameAs` http(s), locale, type d'établissement, codes de vérification), thème (palette essentielle protégée, dynamiques et easings autorisés).
- En-têtes de sécurité : `Content-Security-Policy` (SvelteKit, avec GTM autorisé), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security` en HTTPS.

## Commandes utiles

```bash
npm run dev          # serveur de développement (port 5300)
npm run build        # build production (adapter-node -> build/)
npm run preview      # prévisualisation du build
npm run check        # vérification Svelte (0 erreur)
npm run pb:schema    # schéma PocketBase
npm run pb:seed      # contenus initiaux
```

## Vérifications effectuées

- `npm run check` : 0 erreur (7 avertissements d'accessibilité connus sur les éléments `contenteditable` de l'éditeur).
- `npm run build` : build production réussi.
- Tests navigateur (Chrome headless, 1440 px et 360 px, complétés par des vérifications 768/1024 px) : apparence historique sur les 6 pages, aucun débordement horizontal, édition en place, brouillon/publication, thèmes (enregistrer/appliquer/supprimer), palette et HSLA (hex exact, mise à jour immédiate des variables), sliders (0 champ numérique), polices locales (aucune requête Google Fonts/Fontshare, préchargement), survols et dynamiques, animation d'entrée rejouée en navigation interne, scrollbar Rolly (carrée, largeur/couleur, élargissement au survol), parallaxe des 4 objets, SEO/JSON-LD/sitemap/robots, GTM, 404, redirection `/accueil`, `prefers-reduced-motion`, création de pages via Pages et Navigation, médiathèque et upload.
- Tests API : contact, contact-rendez-vous, réservation, validation/assainissement, authentification, rendez-vous admin.
- Données de test PocketBase supprimées après validation (collections ne contenant que les pages, réglages et médias par défaut ; aucun message, rendez-vous, thème ni média téléversé de test).

## Déploiement

Voir `deploy/README.md` et `deploy/pb-app.js`. En résumé :

- site : `/home/hrgp5158/patrimoineserenite-app` (Passenger Node 22, `server.cjs`) ;
- PocketBase : `/home/hrgp5158/patrimoineserenite-pb` (proxy Bun + `libpbserver.so`, base seedée nettoyée) ;
- docroot : `/home/hrgp5158/patrimoineserenite.ynicos.com` (`.htaccess` + `pb/.htaccess`).
