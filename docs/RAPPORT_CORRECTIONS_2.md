# Rapport : corrections 2 (14/12/2026)

En production sur catapulzai.eu : fusion `b269ecc`, déploiement Vercel réussi. Un commit par point (`9d4089d` à `d4f5af1`), 35 fichiers modifiés, aucun hors périmètre.

Skills chargés : cto-chirurgical, cto-securite, qa-parcours, cto-revue-avant-push. Tous étaient disponibles.

## Ce qui est fait

| Point | Fichiers | Résultat |
|---|---|---|
| 1. Boutons | `assets/js/site.js` | Un clic ouvre Cal.com dans un nouvel onglet et passe le site sur rendez-vous |
| 2. Introduction | `rendez-vous/index.html` | Trois cartes numérotées (composant `.lvl3` existant) |
| 3. Agenda | `rendez-vous/index.html`, `assets/css/site.css` | Agenda Cal.com affiché directement, 640 px de haut |
| 4. Ce qui se passe | `rendez-vous/index.html` | Étapes 04 et 05 |
| 5. Samouraï | 32 pages, `assets/css/site.css` | Image founder 960/1920 dans les blocs finaux |
| 6. Hero | `index.html` | Deux phrases |
| 7. Consulting IA | `index.html` | Accroche et texte |
| 8. AI Sales | `index.html` | Texte ajouté à la suite de la phrase, dans le carrousel |
| 9. Produits | `index.html`, `produits/index.html` | Textes et accroches |

## Choix et constats par point

**1.** Tous les liens vers `rendez-vous/` sont concernés, y compris « Parler de GOALGOT », « Parler de YEMAYA », « Présenter CatapulZ AI à votre direction » et les liens du pied de page. Un Ctrl, Cmd ou Maj + clic garde son comportement normal. Arriver directement sur la page rendez-vous n'ouvre rien. Sur cette page, un clic sur le bouton du menu ouvre aussi Cal.com.

**3. Cookies et stockages de Cal.com**, relevés le 14/12/2026 sur la liste des rendez-vous, la page des créneaux et le formulaire, sans envoyer de réservation :

| Élément | Type | Rôle | Durée |
|---|---|---|---|
| `__cf_bm` | cookie Cloudflare | Protection contre les robots | 30 min |
| `__Secure-next-auth.csrf-token`, `__Secure-next-auth.callback-url` | cookies de session | Sécurité de session ; posés par l'API de session de Cal, pas vus dans l'agenda intégré | session |
| `uid` et `reserverUid` (stockage local) | cookie et stockage local | Garder le créneau choisi ; posés seulement après le choix d'un créneau | non relevée |
| service worker de cal.com | stockage technique | Notifications Cal ; vu sur cal.com ouvert en direct | sans objet |

Seuls `cal.com` et `app.cal.com` sont appelés ; aucun outil de mesure ni de publicité. **Décision : affichage direct**, selon ta règle. La page de confirmation, après une réservation, n'a pas été testée.

Deux conséquences :
- L'agenda s'affiche même après « Tout refuser », alors que le bandeau le range encore sous « Services tiers intégrés ». `CLAUDE.md` (règle 8) interdit aussi tout contenu tiers avant consentement. J'ai suivi ta consigne du jour, plus précise.
- L'adresse IP du visiteur est transmise à Cal.com dès que l'agenda se charge.

Le bloc « Le module de réservation est désactivé » est retiré. Le lien « Ouvrir l'agenda dans un nouvel onglet » reste, sous l'agenda.

**4.** `--primary` n'existe pas dans la CSS du site : `tokens.css` le définit comme `--taiyo`. J'ai écrit `var(--primary,var(--taiyo))`, le rendu est rose Taiyō. L'ancienne étape 05 n'existe nulle part ailleurs mot pour mot. L'atelier de cadrage d'une demi-journée est cité, non modifié, dans : `methode`, `services`, `services/consulting-ia`, `services/ingenierie-ia`, `faq` (texte et JSON-LD).

**5.** 32 pages et non 33 : `wilfried-de-renty` a un bloc final, mais avec une autre image (`shogun`), laissée telle quelle. Contraste calculé en 1440 : au moins 5,2:1. En 390, l'image est sous le texte. Le voile n'a donc pas changé à ces deux tailles. Entre 621 et 1100 px, un bouton tombait sur le soleil (moins de 3:1) : voile existant renforcé avec `--sumi`. Cette règle assombrit aussi un peu le bloc final de `wilfried-de-renty` sur tablette.

**6.** Le JSON-LD de l'accueil contient une phrase proche mais différente (sans « sur mesure ») : non modifié. La meta description ne reprend pas ces phrases.

**7.** Les anciennes phrases n'existaient que sur l'accueil (et comme clés dans `i18n.js`).

**8.** La phrase n'existe mot pour mot que dans le carrousel de l'accueil. Rien ajouté sur `realisations/ai-sales` ni `realisations/ventes`. La carte ne dépasse pas : 569 px de contenu pour 664 en 1440, 626 pour 658 en 390.

**9.**
- GOALGOT, accueil : première phrase seulement. Le texte complet allongeait les trois cartes de 167 px. Texte complet sur `/produits`.
- YEMAYA et DARWAIN : texte complet aux deux endroits.
- YEMAYA sans accroche fournie : les accroches existantes restent. Sur `/produits`, « le système d'exploitation IA de votre entreprise » voisine donc avec un texte centré sur les boutique-hôtels.
- Meta description de `/produits` : pas mot pour mot, non modifiée.
- Les listes de fonctions des cartes de l'accueil restent (dont « Coach IA » pour DARWAIN).

Anciennes descriptions restées dans les fiches parcours :
- goalgot : « GOALGOT est le moteur de revenus des entrepreneurs et des PME. Il publie votre expertise sur tous vos canaux, prospecte, relance et conclut, et garde la mémoire de chaque échange. »
- yemaya : « Une plateforme d'agents IA qui supprime les erreurs répétitives, les questions constantes et le besoin de supervision continue des équipes hôtelières. »
- darwain : « Une plateforme qui fait de la formation à l'IA une pratique quotidienne : parcours sur mesure, cas réels, coach IA disponible en permanence, suivi de l'adoption et des progrès. Deux parcours : dirigeants et managers, builders IA. »

Les textes GOALGOT et DARWAIN sont aussi repris dans `wilfried-de-renty/index.html`.

## Tests

Faits dans Chrome sans interface, avec de vrais événements souris, en local puis en production.

- **Parcours visiteur**, 1440 et 390 : accueil, clic, un seul onglet Cal.com, page rendez-vous, agenda chargé après « Tout refuser », retour à l'accueil. Aucune erreur console.
- **Non-régression**, 11 pages en 1440 et 390, comparées à la production d'avant : aucune erreur, aucun débordement, liens et messages WhatsApp identiques. Seules changent de hauteur les sections modifiées de l'accueil et, en 390, de `/produits`.
- Accueil : Pour qui et catapulte fonctionnent. Méthode : les quatre temps s'enchaînent, `?cap` les affiche tous.
- i18n : passage en EN puis retour au français, texte identique. Les passages modifiés restent en français dans les autres langues ; `i18n.js` n'a pas été touché.
- Liens : 12 558 références, 0 manquante (ancres `#` non vérifiées).
- Production : 8 adresses en 1440 et 390, aucune image cassée. Page inexistante : code 404 et page 404 affichée.

Un créneau (15/12, 9 h 30, heure de Londres) a été retenu quelques minutes pendant le relevé des cookies, puis libéré. Aucune réservation envoyée.

## Rectificatif du rapport 1

Le rapport des corrections 1 annonçait des contrôles plus larges que ceux réellement faits :
- 18 tailles de hero annoncées, 11 faites. Les 7 autres sont contrôlées aujourd'hui : surtitre sous le menu, rien ne déborde.
- Ventes et opérations annoncées en 390, non faites. Contrôlées aujourd'hui : aucune erreur, aucun débordement.
- « 87 JSON-LD valides » : 87 était le nombre de fichiers HTML.
- Mouvement réduit, vérifié alors par lecture : testé aujourd'hui sur Méthode, les quatre temps s'affichent à plat.

## Ce qui reste (décisions ou textes de Wilfried)

1. **Durée** : la page annonce 60 minutes. Dans Cal.com, « AI discovery » dure 45 minutes, et le seul rendez-vous réservé à 60 minutes est celui des partenaires commerciaux. À régler dans Cal.com.
2. **Sujets** : les trois sujets de la page ne correspondent pas aux trois rendez-vous Cal.com, dont les titres sont en anglais.
3. **Enregistrement** : la page annonce que tout est enregistré, mais la politique de confidentialité n'en parle pas. À compléter et à faire valider.
4. **Bandeau cookies** : texte de « Services tiers intégrés » à ajuster, ou agenda à remettre derrière le consentement.
5. **Promesses à aligner** : la meta description de rendez-vous et le bloc final de l'accueil parlent encore de « deux ou trois pistes chiffrées ».
6. Traductions des passages modifiés.
