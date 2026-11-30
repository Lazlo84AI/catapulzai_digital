# Passation — refonte catapulzai.eu en V3

Rédigé le 29/11/2026 à partir de l'analyse du repo et du paquet V3. À placer dans `docs/HANDOFF_V3.md`.

## 1. État du site actuel (repo `Lazlo84AI/catapulzai_digital`, branche `master`)
- Vite + React 19 + TypeScript + React Router 7, déployé sur Vercel. Dernier commit : 18/03/2026.
- 5 pages, 3 500 lignes, CSS écrit dans les fichiers de page : home FR (`/`) et EN (`/US`), landing formation FR (`/ecosystem/formationsystemeagentique`) et EN (`/ecosystem/IAagenticsystemtraining`), questionnaire (`…/questionnaire` et `…/apply`).
- Aucun formulaire n'enregistre quoi que ce soit :
  - formulaire email de la home : attente de 900 ms puis message de succès, aucun envoi ;
  - questionnaire formation (`LeadFormIA`) : POST vers `/api/leads`, route inexistante, erreur masquée.
- Supabase n'est pas installé : pas de paquet, pas de `.env`, pas de client. `docs/SUPABASE.md` décrit une table `leads` jamais branchée.
- Défaut d'affichage à l'arrivée : la page est dessinée par JavaScript, le CSS est injecté ensuite et les polices viennent de Google Fonts.
- Le repo GitHub est public.

## 2. Le paquet V3 (`CatapulZ_AI_site_V3_CTO.zip`, 78 Mo)
- `site/` : 82 pages HTML statiques, 18 gabarits, une feuille `site.css`, `site.js`, `i18n.js`, polices woff2 hébergées, images WebP en deux tailles, icônes, une image de partage par page.
- `DESIGN.md`, `tokens.css`, `screens.md` (gabarits, états, 82 URL), `manques.md`, `prompts.md`.
- `maquettes/1440` et `maquettes/390` : capture de chaque page. `storyboard/` : accueil au défilement.
- `brand/` : charte, logos, polices, visuels HD.
- Les scripts Python qui génèrent les pages (`layout.py`, `p_home.py`, cités dans `manques.md`) ne sont pas dans le zip.

## 3. Ce qui reste à développer
| Lot | Contenu | Estimation |
|---|---|---|
| A. Mise en ligne FR | Déploiement statique sur Vercel, URL sous `/fr/` (les canonical pointent vers `https://catapulzai.eu/fr/…`), redirections 301 des anciennes adresses (`/US`, `/ecosystem/…`, `/fondateur`), 404, sitemap, robots, JSON-LD BreadcrumbList, contrôle des 82 pages | 0,5 à 1 jour |
| B. Formulaires et agenda | Formulaires `data-demo` (newsletter, parcours email, contact, rejoindre, listes d'attente DARWAIN et IA physique) vers Supabase avec notification ; variable « [parcours] » de `/merci-inscription` ; agenda tiers de `/rendez-vous` derrière le consentement | 0,5 à 1 jour |
| C. Espace membre | Connexion par lien email, pages accueil et vidéos | 1 à 2 jours |
| D. Chat assistant | Brancher `.fab` sur un backend | 1 à 2 jours |
| E. Traductions | 80 pages en 7 langues, HTML généré par langue sous `/en/`, `/pt/`… ; police de secours pour le hindi | plusieurs jours, après gel du texte français |

## 4. Décisions prises
- La V3 est déployée en statique, pas reportée dans React.
- Travail sur une branche `v3`, `master` intact jusqu'à validation.
- Le chantier tourne sur un second PC avec un second compte Claude.

## 5. Questions ouvertes (réponses attendues de Wilfried)
1. Périmètre de la première mise en ligne : lots A et B seuls (chat et espace membre masqués) ou tout ?
2. Landing formation et questionnaire : abandonnés ou refaits dans le design V3 ?
3. Quel projet Supabase reçoit les leads ? Quelle notification à chaque lead ?
4. Les scripts générateurs (`layout.py`, `p_home.py`…) sont-ils récupérables ?
5. Agenda : on garde `cal.com/wilfried-de-renty-timeslots` ?
6. Le repo est public : le passer en privé avant d'y pousser la V3 (elle contient `manques.md`, les sources de marque et des pages non publiées) ?
7. catapulzai.eu tourne-t-il bien sur ce repo ? Le code cite aussi `catapulz.ai`.

## 6. Points d'attention
- 78 Mo dans Git, dont 70 Mo de captures (`maquettes/`, `storyboard/`). Les garder hors du repo ou dans un dossier ignoré par Git, et ne servir que `site/`.
- Vérifier que les liens relatifs du prototype tiennent une fois le site servi sous `/fr/`.
- Contenus [À FOURNIR] : masqués dans le site, listés dans `manques.md`. Ne pas les inventer.
