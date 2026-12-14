# Rapport : corrections 3 (14/12/2026)

Skills appliqués : cto-chirurgical, cto-revue-avant-push.

## Fait

| Point | Fichiers | Résultat |
|---|---|---|
| 1. Ancienne promesse | `fr/index.html`, `fr/tarifs/index.html`, `fr/rendez-vous/index.html` | 4 occurrences remplacées, il n'en reste aucune |
| 2a. Phrase GOALGOT | `fr/index.html`, `fr/produits/index.html` | Remplacée aux deux endroits, reste du paragraphe inchangé sur Produits |
| 2b. Modules, accueil | `fr/index.html` | 7 modules à la place de 4 |
| 2c. Modules, Produits | `fr/produits/index.html`, `fr/assets/css/site.css` | Même liste, même composant `.fns`, sous la description |
| 2d. Hauteur des cartes | `fr/assets/css/site.css` | 1140 px pour les trois en 1440, 1162 px en 390, aucun texte coupé |

## Choix

- **Bloc final** : la promesse n'existait que dans celui de l'accueil, les autres pages n'en ont pas.
- **Tarifs** : la carte « Diagnostic », ligne « Ce qui est inclus », contenait aussi la promesse. J'y ai mis la phrase dictée entière ; elle répète un peu la ligne « Durée : 60 minutes, en visio ».
- **Icônes** : le composant en demande une par module. Trois nouvelles lignes (Prospection, Intention d'achat, RevOps) reprennent des icônes déjà présentes sur le site.
- **Mobile** : les cartes y sont empilées et avaient des hauteurs différentes avant cette demande. Une règle les met à égalité, ce qui laisse un espace vide en bas de YEMAYA et de DARWAIN.
- **i18n** : `i18n.js` n'est pas touché. Les textes nouveaux restent en français dans les autres langues ; « Mémoire client », inchangé, reste traduit.

## Tests

Accueil (Notre univers, bloc final), Produits, Rendez-vous et Tarifs, en 1440 et 390 px : aucune erreur console, aucun débordement horizontal. Mêmes contrôles sur la production après la mise en ligne.
