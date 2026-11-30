# Rapport — corrections 1 (30/11/2026)

**État : en production.** `master` = fusion `b8420fb` (branche `v3`), déploiement Vercel « success ». Contrôles sur https://catapulzai.eu :
- `/fr/`, `/fr/methode/`, `/fr/services/`, les trois pages de réalisations par domaine, `/fr/tarifs/`, `/fr/faq/` : 200.
- CSS, JS et les deux polices kanji : 200.
- Nouveaux textes présents dans le HTML servi.
- Aucune erreur console sur l'accueil et sur Méthode.
- Hero de l'accueil en 1440 × 900 : surtitre à 136 px, menu à 72 px.

Commits sur `v3` : `ec0dbdf` (1), `7a555e5` (2 à 5), `a269373` (6), `d257be6` (7), `2f04caf` (polices 改), `21a33f9` (8), `1d62610` (correctif mobile de Méthode), fusion `b8420fb`. Écart : j'ai regroupé les points 2 à 5 (tous sur l'accueil) dans un seul commit au lieu d'un par point.

---

## 1. Bugs du hero (accueil)
**Reproduit avant correction.** J'ai testé 3 largeurs × 2 hauteurs × 3 zooms. Le zoom est simulé par la taille de fenêtre en pixels CSS : 1100 × 650 à 150 % = 733 × 433. Résultats : à 1400 × 800 (zoom 100 %), le surtitre démarrait à 64 px ; à 1250 × 720, à 65 px. Le menu fait 72 px : le surtitre passait sous le menu et chevauchait le logo.
**Cause :** le texte du hero était centré verticalement dans un bloc de hauteur fixe (100vh, 760 px minimum). Quand il était plus haut que ce bloc, il débordait vers le haut, sous le menu.
**a. Correction** (`site.css`, bloc « Corrections 1 ») : le hero de l'accueil grandit avec son contenu, qui commence toujours à 32 px sous le menu. Ce n'est appliqué qu'à l'accueil (`.hero.v3:not(.mh)`), le hero de Méthode n'est pas touché.
**b. Ligne tournante :** les phrases étaient forcées sur une seule ligne (`white-space:nowrap`), d'où la coupure à droite. Elles sont maintenant empilées dans une même cellule de grille, avec retour à la ligne autorisé. La hauteur réservée est celle de la phrase la plus longue, donc rien ne saute.
**Mesures après correction :**
- 18 combinaisons (de 733 à 1400 px de large), plus 390 × 844 et 320 × 600.
- Surtitre toujours sous le menu (≥ 104 px, menu 72 px ; 84 px à 320 px, où le menu fait 60 px).
- H1 jamais coupé, aucune phrase tronquée.

## 2. « Pour qui »
Textes 03, 04 et 05 remplacés par les textes dictés. Le texte private equity passe de 05 à 06, inchangé. L'ancien 06 (« Vous dirigez une PME et vous voulez devenir l'architecte… ») disparaît : le nouveau 05 le remplace.

## 3. Indication de défilement
- « Faites défiler » → « Scrollez vers le bas » : accueil (hero et « Pour qui ») et Méthode (hero).
- « Faites défiler pour parcourir les systèmes / les cas » → « Continuez à scroller vers le bas pour parcourir les systèmes / les cas ».
- « Continuez à faire défiler : » → « Continuez à scroller vers le bas : » (piliers de l'accueil, temps de Méthode).
- Aucune autre occurrence sur le site.
- Plus visible : texte en 13 px couleur Washi (au lieu de 12 px gris pour « Pour qui »), cadre `--l3`, chevron Taiyō plus grand qui descend en boucle. Il reste immobile si `prefers-reduced-motion` est actif.

## 4. Bloc « Vous êtes bloqué »
Paragraphe remplacé. La phrase et le paragraphe ont la même taille : `clamp(24px, 2.8vw, 44px)`, soit 40,3 px en 1440 et 24 px en 390. La phrase était à 32–76 px : j'ai réduit les deux ensemble. Le paragraphe passe à 1180 px de large maximum (comme la phrase), interligne 1,3.

## 5. Carrousel « Nos systèmes agentiques en action »
Contenu des cartes inchangé, numéros 01 à 04 refaits. Correspondance :

| Nouvel ordre | Carte existante | Lien |
|---|---|---|
| 01 AI Sales & RevOps | « AI Sales & RevOps » (ex-02) | realisations/ai-sales |
| 02 Operating System sur mesure | « Operating system sur mesure » (ex-03, groupe hôtelier) | realisations/groupe-hotelier |
| 03 Content Engine IA | « Content Engine IA » (ex-01) | realisations/content-engine |
| 04 Headhunter IA | « Headhunter IA » (ex-04) | realisations/hunter-ai |

Le titre de la carte reste « Operating system » avec un s minuscule, comme demandé (« ne touche pas au contenu des cartes »).

## 6. Services, tableau comparatif
`fr/services/index.html` :
- tableau et cartes mobiles : « Vous obtenez » passe avant « Pour qui » ;
- durée Venture remplacée ;
- trois prix remplacés par les textes dictés.

Les mêmes offres ailleurs sur le site :

| Endroit | Avant | Après |
|---|---|---|
| tarifs, carte Consulting | De 2 000 à 10 000 € HT, selon le périmètre | texte dicté Consulting |
| tarifs, carte Ingénierie | Entre 10 000 et 20 000 € HT | texte dicté Ingénierie |
| tarifs, carte Venture | De 4 000 à 20 000 € HT | texte dicté Venture |
| tarifs, meta et og:description | Système sur mesure entre 10 000 et 20 000 € HT | entre 5 000 et 20 000 € HT |
| consulting-ia, encadré Prix (×2) | Audit : de 2 000 à 10 000 € HT, selon le périmètre | texte dicté Consulting |
| ingenierie-ia, encadré Prix (×2) | Entre 10 000 et 20 000 € HT de construction, plus une maintenance… | texte dicté Ingénierie ; « paiement en 50/25/25 ou 50/50 » conservé |
| ingenierie-ia, meta et og | De 10 000 à 20 000 € HT | De 5 000 à 20 000 € HT |
| ingenierie-ia, FAQ de la page | coûte entre 10 000 et 20 000 € HT | entre 5 000 et 20 000 € HT |
| venture-ia, encadré Prix (×2) | De 4 000 à 20 000 € HT, selon la complexité de l'application… | texte dicté Venture |
| venture-ia, exemple d'application | Prix : de 4 000 à 20 000 € HT, selon la complexité… | de 5 000 à 20 000 € HT, reste de la phrase inchangé |
| faq, réponse audit (HTML + JSON-LD) | …selon le périmètre | …selon la taille de l'entreprise et le périmètre |
| faq, réponse système sur mesure (HTML + JSON-LD) | entre 10 000 et 20 000 € HT | entre 5 000 et 20 000 € HT |
| faq, réponse Venture (HTML + JSON-LD) | comptez de 4 000 à 20 000 € HT | de 5 000 à 20 000 € HT |
| a-propos/en-bref | Système sur mesure : entre 10 000 et 20 000 € HT | entre 5 000 et 20 000 € HT |
| secteurs (×4 pages) | Système sur mesure entre 10 000 et 20 000 € HT | entre 5 000 et 20 000 € HT |

Laissés tels quels :
- en-bref « audit Consulting IA : de 2 000 à 10 000 € HT » : montant identique ;
- directeur IA à temps partagé (1 000 à 4 000 €/mois) ;
- maintenance (300 à 1 200 €, et 500 à 1 500 € dans la FAQ) ;
- produits (à partir de 300 €/mois) ;
- durée Venture sur tarifs (« Selon la complexité de l'application… ») et sur venture-ia (« Selon la complexité du produit ») : seule la durée du tableau Services était demandée ;
- JSON-LD : aucun prix structuré (`price`, `priceRange`) sur le site, seulement les réponses de la FAQ, alignées ci-dessus. Les 87 JSON-LD restent valides.

## 7. Réalisations par domaine
- Ventes et opérations : objectif ajouté sous le titre, cartes inchangées.
- Marketing : objectif ajouté sous le titre, compteur passé à « 3 systèmes et missions. ». Troisième carte inerte (sans lien) avec le titre et les deux chiffres dictés.
- **Choix pour la carte :** il fallait une image (toutes les cartes en ont une). J'ai pris le visuel Kage-e déjà livré `community` (foule de lanternes devant trois silhouettes), qui n'apparaissait que sur une page. Son `alt` est vide pour ne pas écrire de texte.
- La carte n'a pas de surtitre mono (« Secteur · Fonction ») : aucun texte n'était fourni pour lui.
- La carte n'est pas ajoutée à `/fr/realisations/` (toutes les réalisations) : ce n'était pas demandé.

## 8. Page Méthode
a. « Méthode CatapulZ AI » : H1, title, og:title de Méthode, et titre « Méthode CatapulZ AI : 4 piliers techniques » de l'accueil. Aucune autre occurrence. Il n'y a pas de JSON-LD sur Méthode.

b. Introduction remplacée.

c. Origine :
- surtitre et titre remplacés ;
- le paragraphe devient une frise verticale numérotée 01 à 06. Elle reprend le composant `.steps` (numéro mono Taiyō) sur une colonne. J'ai ajouté un filet vertical `--l3` et une pastille Taiyō par étape (classe `.steps.vt`, couleurs de `tokens.css`) ;
- SQLI, Inspearit Digital, EY et CatapulZ renvoient vers les fiches du parcours (le paragraphe d'origine avait déjà ces liens ; ajout de CatapulZ → `#catapulz-grands-groupes`).

d. Quatre temps :
- « Quatre temps », légende des kanji (« · 改 kai, améliorer »), « les quatre temps s'enchaînent », aria-label de la section.
- Title : « Méthode CatapulZ AI : viser, armer, lancer, améliorer · Projets IA ».
- Meta et og:description : « …construction agent par agent, un système qui progresse par lui-même. » Seuls des mots dictés sont ajoutés.
- 01 Viser : sous-titre remplacé (bande épinglée et section). Nouveau point 03 ; « Deux ou trois chantiers » devient 04. La section passe en grille 2 × 2, comme Armer.
- 02 Armer : sous-titre remplacé (bande et section), points inchangés.
- 04 Kai : phase ajoutée dans la bande épinglée, avec kanji, libellé et titre. Section `#etape-4` créée avec les trois points dictés.
- **Animation :** la section épinglée passe de 420 à 520vh sur ordinateur. Les phases changent selon des seuils propres à la page (`data-th=".3,.62,.84"`, lus par `site.js`) et calés sur l'animation de la catapulte : viser jusqu'à 30 %, armer jusqu'à 62 %, lancer jusqu'à 84 %. Améliorer correspond à la fin du tir et au tracé de l'ensō autour de la cible. L'accueil (4 piliers) n'est pas touché. Vérifié en défilement réel (phases et kanji 狙 溜 放 改) et avec `?cap` (4 phases à plat).
- **prefers-reduced-motion :** avant, la section restait épinglée et n'affichait que la dernière phase. Elle est maintenant affichée à plat, comme `?cap`, conformément à DESIGN.md § 7. Cela vaut aussi pour les piliers de l'accueil. Je n'ai pas pu simuler ce réglage dans le navigateur de test : vérifié par lecture du CSS seulement.
- **Polices :** kanji-300 et kanji-700 regénérées depuis la même source, Noto Serif CJK JP Light et Bold, version 2.002 (fichiers OTF officiels de `notofonts/noto-cjk`, tag Serif2.002). Les 67 glyphes existants ont un contour identique à l'ancien sous-ensemble (contrôle point par point) et 改 est ajouté. Poids : environ +1,4 Ko par fichier.
- Correctif en cours de route : la classe `p4` de l'accueil fixait la hauteur des phases à 330 px même sur mobile, et la catapulte chevauchait le texte. Je l'ai retirée de Méthode.

e. Calendrier inchangé.

## 9. Vérifications
- 87 fichiers HTML, 12 640 références locales : 0 lien cassé, 0 image manquante.
- 1440 et 390 px, sans erreur console : accueil, services, méthode, ventes, marketing, opérations. Aucun débordement horizontal en 390.
- **i18n.js** traduit en cherchant le texte français exact. Un texte modifié n'a donc plus de traduction et reste en français : l'ancienne traduction ne peut pas l'écraser. Vérifié en passant l'accueil en EN puis en revenant en FR, sans rien modifier dans `i18n.js`.

**Traductions désormais périmées** (les 7 langues ; seuls l'accueil et l'interface commune sont traduits) :
- accueil, « Pour qui » 03, 04 et 05 ;
- accueil, paragraphe du bloc « Vous êtes bloqué » ;
- accueil, « Méthode CatapulZ AI : 4 piliers techniques » ;
- indications « Scrollez vers le bas », « Continuez à scroller vers le bas pour parcourir les systèmes / les cas », « Continuez à scroller vers le bas : les quatre piliers s'enchaînent » ;
- clés devenues inutiles : ancien 06 « Vous dirigez une PME et vous voulez devenir l'architecte… », anciens textes ci-dessus.

Les pages Services, Méthode et Réalisations ne sont pas traduites : un bandeau l'indique.

## Manques (à fournir par Wilfried)
- Méthode, temps 04 : pas de ligne « Livrable ».
- Méthode, temps 04 : pas de sous-titre distinct. Le titre « Améliorer : un système qui progresse par lui-même » sert de titre de section et de titre de phase, et la phase n'a pas de ligne sous le titre (les temps 01 à 03 en ont une).
- Carte marketing : surtitre (« Secteur · Fonction ») et texte alternatif de l'image.

## Reste / à vérifier
- Sur le site réel, ouvrir l'accueil sur un ordinateur portable (largeur 1280–1440, zoom 125–150 %) et sur téléphone.
- Méthode : faire défiler toute l'animation, régler la vitesse si 520vh paraît trop long.
- Toujours en attente du rapport V3 : domaine principal www ou apex, hreflang vers des langues absentes.
