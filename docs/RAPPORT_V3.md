# Rapport de mise en ligne V3 — nuit du 29 au 30/11/2026

## État de la production
**La V3 est en ligne.** `master` = commit de fusion `485e5fc` (v3 fusionnée en `--no-ff`), déploiement Vercel « completed ».

Tests sur le site réel (30/11, vers 03 h) :

| Test | Résultat |
|---|---|
| `https://catapulzai.eu/` | 307 → `www.catapulzai.eu/` → 307 → `/fr/` → **200** |
| `/fr/` | **200**, titre « Agents IA sur mesure pour PME · CatapulZ AI » |
| `/fr/methode/`, `/fr/tarifs/`, `/fr/services/ingenierie-ia/`, `/fr/realisations/groupe-hotelier/` | **200** |
| `/fr/assets/css/site.css`, `/fr/assets/js/site.js` | **200** |
| `https://catapulzai.eu/assets/og/og-hand.jpg` | **200** (image/jpeg) |
| `/US`, `/ecosystem/…` (4 adresses) | 308 (barre oblique) → **301** → `/fr/produits/` → 200 |
| `/fr/fondateur` | 308 → **301** → `/fr/wilfried-de-renty/` → 200 |
| Adresse inconnue | page 404 V3, code **404** |
| `/sitemap.xml` (78 URL), `/robots.txt` | **200** |
| `/CLAUDE.md`, `/docs/…`, `/README.md`, `/vercel.json` | 404 (non publiés) |
| Console navigateur, accueil et rendez-vous en production | aucune erreur |
| WhatsApp sur `/fr/tarifs/` en production | « …page Tarifs. J'ai une question : » |

## Ce qui a été fait (branche `v3`, 7 commits, puis fusion)
1. Application Vite retirée : `src/`, `public/`, `index.html`, `vite.config.ts`, `tsconfig*.json`, `package.json`, `package-lock.json`, `eslint.config.js`.
2. `CatapulZ_AI_site_V3/site/` copié dans `fr/`. `CatapulZ_AI_site_V3/` ajouté au `.gitignore` : ni maquettes, ni storyboard, ni brand, ni `manques.md`, ni `prompts.md` dans le dépôt.
3. `vercel.json` : `framework: null`, build et installation vides, `outputDirectory: "."`, `trailingSlash: true`, redirections (voir tableau), réécriture `/assets/og/:file` → `/fr/assets/og/:file`. `.vercelignore` exclut `docs/`, `CLAUDE.md`, `README.md`, le paquet V3.
4. 404 : `/404.html` à la racine = copie de `fr/404/index.html` avec chemins absolus `/fr/…`, pour qu'elle s'affiche à n'importe quelle profondeur d'adresse.
5. Masquages (bloc commenté à la fin de `fr/assets/css/site.css`, à retirer quand chaque fonction sera branchée) :
   - tous les `form[data-demo]`, avec la ligne newsletter du pied de page, les encadrés et bandes « Parcours par email » qui ne contenaient que le formulaire, les boutons `#parcours` qui y menaient, la mention légale qui suivait un formulaire, l'étiquette « 2 · Répondez à trois questions » de `/rendez-vous` ;
   - tous les liens vers `espace/` ;
   - `#openchat` et le panneau `#chat` ; le bouton flottant `.fab` garde « Écrire sur WhatsApp » (vérifié) ;
   - `/rendez-vous` : le faux agenda (dates factices) et le bouton « Activer l'agenda ici » ; il reste le lien Cal.com dans un nouvel onglet, même si le visiteur a accepté les cookies.
   Mailto, Cal.com et LinkedIn intacts.
6. WhatsApp : les 172 liens `wa.me/351965561950` ont un `?text=` encodé, écrit en dur dans chaque page. Le nom vient du fil d'Ariane. Si le fil est tronqué (« … », fiches réalisations), il vient du titre de la page sans « · CatapulZ AI ». L'accueil prend « Accueil ». Liste complète des noms : obtenue avec le script de traitement, contrôlée sur l'accueil, Ingénierie IA, Tarifs et Groupe hôtelier.
7. Instagram : `instagram.com/catapulzai/` → `instagram.com/wilfried_de_renty/` partout (0 occurrence restante).
8. `sitemap.xml` : 78 pages indexables, adresses canonical en `/fr/`. Pages exclues : 404, `merci-*`, `espace/*`, IA physique (toutes en `noindex`). `robots.txt` : tout autorisé + sitemap.
9. `/fr/fondateur` supprimé, remplacé par la 301.

## Vérifications locales
- 87 fichiers HTML, 12 636 références locales (href, src, srcset, url()) : **0 lien cassé, 0 image manquante**. Toutes les URL absolues `catapulzai.eu/fr/…` correspondent à un fichier.
- 1440 et 390 px, sans erreur console : accueil, Méthode, Ingénierie IA (service), Tarifs, Groupe hôtelier (réalisation), AI Act (article Comprendre), Contact, Rendez-vous, 404.
- Hors masquages, les fichiers sont ceux du paquet `site/` : même rendu que les maquettes.

## Choix pris seul (le plus prudent à chaque fois)
- **Masquage par CSS, pas suppression du HTML** : `site.js` attache des écouteurs à `#openchat` et au chat. Les retirer du HTML aurait levé une erreur JavaScript et cassé le reste du script. Pour réactiver une fonction, il suffit de supprimer une ligne CSS.
- Je n'ai pas seulement masqué les formulaires : j'ai aussi masqué les blocs qui n'existaient que pour eux (bande parcours, bouton « Choisir son parcours », bouton mobile « Parcours par email » des pages Comprendre, ligne newsletter). Sinon on gardait des titres et des boutons qui menaient à un formulaire invisible.
- `/rendez-vous` : faux agenda masqué, car il proposait des dates cliquables qui ne réservaient rien.
- Redirection `/` → `/fr/` en **temporaire** (307) pour pouvoir plus tard choisir la langue à l'arrivée. Les anciennes adresses sont en 301 comme demandé. J'ai ajouté `/us` (minuscule) et `/fondateur` (cité dans le HANDOFF).
- `trailingSlash: true`, indispensable : sans la barre finale, `/fr` charge la page mais les liens relatifs (`assets/…`) pointent hors de `/fr/`, et la page s'affiche sans CSS. Effet de bord : les anciennes adresses passent par un 308 avant le 301.
- Aucun texte ajouté, sauf le message WhatsApp. Une seule retouche de contenu : suppression d'un reste de gabarit `{ic("lock")}` qui s'affichait en clair sur `/rendez-vous`.
- `README.md` (modèle Vite d'origine) et `docs/*.md` de l'ancien site laissés tels quels.

## Ce qui reste cassé ou à faire
1. **Domaine principal = `www.catapulzai.eu`** dans Vercel, alors que tous les canonical, hreflang, og:url et le sitemap sont en `https://catapulzai.eu/`. Pour le référencement, mettre `catapulzai.eu` en domaine principal (Vercel → Settings → Domains) et rediriger www vers lui. C'est un réglage de compte : je n'y ai pas touché.
2. **hreflang et x-default** pointent vers `/en/`, `/pt/`… qui n'existent pas (404). C'est un défaut SEO, à corriger en retirant ces balises tant que les traductions ne sont pas en ligne. Je ne l'ai pas fait, ce n'était pas demandé.
3. Ancre morte héritée du paquet : le bouton mobile « Parcours par email » des pages Comprendre visait `/fr/index.html#parcours`, qui n'existe pas. Il est masqué pour l'instant.
4. Textes qui parlent encore de fonctions masquées : aria-label du `.fab` (« WhatsApp ou assistant IA »), lien « Assistant IA » du pied de page (page légale, gardée), chapeau de `/ressources` (« un espace membre avec les vidéos… »), encadré de `/rendez-vous` (« Vous pouvez l'activer… »), page `/contact` dont la colonne gauche est vide sans le formulaire. Je n'ai pas réécrit ces textes (règle 4) : à reprendre dans `manques.md`.
5. Pages `/fr/espace/*`, `/fr/merci-*` et `/fr/ressources/` toujours accessibles par leur adresse. Elles sont en `noindex` et plus aucun lien n'y mène, mais `/ressources` ne propose plus rien à télécharger.
6. `i18n.js` charge Google Fonts quand on passe en RU ou HI, avant tout consentement : c'est contraire à la règle 8. Il faudra héberger ces polices nous-mêmes.
7. La prévisualisation Vercel de `v3` est protégée par l'authentification Vercel : je n'ai pas pu la tester avant la fusion. Les tests ont été faits en local, puis en production.
8. Toujours en suspens : lots B (formulaires → Supabase), C (espace membre), D (chat), E (traductions), JSON-LD BreadcrumbList.

## À vérifier au réveil
- [ ] Ouvrir https://catapulzai.eu sur téléphone et ordinateur : accueil, menu, une page de chaque rubrique.
- [ ] Bouton flottant → « Écrire sur WhatsApp » : le message prérempli arrive bien dans WhatsApp.
- [ ] Partager un lien sur LinkedIn ou WhatsApp : l'aperçu (og:image) s'affiche.
- [ ] Décider : domaine principal apex ou www (point 1), retrait des hreflang (point 2).
- [ ] Décider du sort des pages `/ressources`, `/contact` sans formulaire (point 4–5) en attendant le lot B.
- [ ] Le dépôt est toujours public : à passer en privé si besoin (question 6 du HANDOFF).
