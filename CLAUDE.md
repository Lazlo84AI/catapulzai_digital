# CLAUDE.md — site catapulzai.eu (V3)

À lire avant toute intervention. À placer à la racine du repo `catapulzai_digital`.

## Le projet
Remplacer le site actuel (application Vite + React, 5 pages) par le site V3 : 82 pages en HTML statique, livrées dans le paquet `CatapulZ_AI_site_V3/`. Déploiement Vercel depuis GitHub. Production = branche `master`. Tout le travail se fait sur la branche `v3`.

## Ordre de vérité
Brief UX > textes des onglets de copy > charte V1.7 et `DESIGN.md` > prototype V1.7.
Lire dans cet ordre : `LISEZMOI.md`, `DESIGN.md`, `screens.md`, `manques.md`, puis `docs/HANDOFF_V3.md`.

## Règles non négociables
1. `site/` est la référence au pixel. On ne redessine rien.
2. Le site reste en HTML statique. Interdit de le reconvertir en application React : c'est ce qui provoquait l'affichage cassé à l'arrivée sur l'ancien site (page dessinée par JavaScript, CSS et polices chargés après coup).
3. `tokens.css` tel quel. Aucune couleur hors charte, aucun nouveau rayon, aucune nouvelle police.
4. Le développeur n'écrit aucun texte. Tout contenu manquant va dans `manques.md`.
5. Aucune clé ni secret dans le code. `.env.local` hors Git, `.env.example` commité.
6. Supabase : RLS activé sur toute table. La clé publique ne permet que l'INSERT sur les tables de leads.
7. Un formulaire n'affiche « succès » que si l'enregistrement a réussi. L'ancien site affichait un succès sans rien enregistrer.
8. Aucun traceur ni contenu tiers avant consentement (`localStorage.cz_consent`).
9. Ne jamais pousser sur `master` ni fusionner sans accord explicite de Wilfried. Jamais de `git push --force`.
10. Modifier au scalpel : ne toucher que ce qui est demandé, montrer le diff avant de pousser.

## Vérifier avant de dire « fait »
- Servir le site en local (`python -m http.server 8765` dans le dossier servi) et ouvrir les pages touchées en 1440 et 390 px.
- Comparer avec `maquettes/1440/` et `maquettes/390/`.
- Tester chaque formulaire touché : repos, erreur, envoi, succès, et vérifier la ligne dans Supabase.
- Aucun lien cassé, aucune erreur dans la console.

## Façon de répondre à Wilfried
En français, dense, sans remplissage. Dire ce qui a été fait, ce qui reste, ce qui est attendu de lui. Finir par « Next step : ».
