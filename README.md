# Tournoi International Poussins / Poussines

Site du Tournoi International Poussins / Poussines organisé par le Comité du Var de Volley-Ball : présentation, inscriptions, candidature des sélections, résultats en direct et archives.

En ligne : https://volley83.github.io/tip/

- `index.html` : le site complet (données dans Supabase).
- Les informations de l'édition à venir se modifient en haut du script, dans le bloc « ÉDITION À VENIR ».
- `dossier-tip.pdf` (facultatif) : s'il est présent, le bouton « Dossier complet (PDF) » apparaît sur la présentation.
- `i18n.js` : traductions du site (anglais, italien, espagnol, portugais). Lien direct vers une langue : `?lang=it`, `?lang=es`, `?lang=en`, `?lang=pt`. Les dates du bloc « ÉDITION À VENIR » sont traduites automatiquement ; un texte modifié dans index.html doit aussi l'être dans i18n.js.

## Déroulement automatique et affichage par terrain (décembre 2026)

- `STRUCT` (dans index.html, juste après `BASE_DATA`) est généré depuis le fichier Excel du tournoi par `outils/build_struct.py` (avec `outils/resolve.py`) :
  poules du 1er tour, origine de chaque place du 2e tour (rang dans une poule du 1er tour ou n-ième meilleur 3e), origine des matchs du 1er tour de la phase finale, et ordre des matchs par terrain (feuilles T1…, T2…, T3…, AFF Finale…).
  `TIP_XLSX=fichier.xlsx python3 outils/build_struct.py struct.json fichier.xls` (convertir d'abord le .xls en .xlsx avec LibreOffice pour lire les formules).
- Les scores du 1er tour sont maintenant saisis dans l'admin comme les autres. Dès qu'une poule du 1er tour est terminée, ses équipes prennent leur place dans les poules du 2e tour ; les meilleurs 3es sont placés quand toutes les poules sont terminées. Même chose du 2e tour vers la phase finale.
- Égalité parfaite entre 3es : ordre de l'Excel, ou bouton ⇅ dans « meilleurs 3es » (réglage `departage_b3`).
- Onglet « Terrains » : ordre des matchs par salle et par terrain, vert = terminé, orange = prochain match, recherche d'une équipe (matchs et arbitrages).
- Vérifié sur 2026 : la composition calculée du 2e tour et du 1er tour des finales est identique à celle de l'Excel.

## Mode aperçu, 4 états et accès organisateur (décembre 2026)

- **Mode aperçu** (onglet Terrains, admin) : joue le tournoi avec des scores fictifs, créneau par créneau, sans rien enregistrer ; tous les onglets suivent. Bandeau en bas : ◀ ▶ et « Quitter ».
- **4 états par match** : joué (vert : score saisi ou « Fini »), en cours (vert clair, clignotant), prochaine rencontre · préparez-vous (cadre doré), à venir (gris).
- **Accès organisateur** : mot de passe dédié (Admin › Site), qui ne donne accès qu'aux boutons ▶ Lancer / ✓ Fini / ↺ de l'onglet Terrains. La salle choisie est mémorisée sur l'appareil. États dans la table `tip_terrain_etat` (lecture publique, rafraîchie toutes les 15 s).
- Script à lancer une fois : `sql/supabase-terrains.sql`.
- **Changer un match de terrain** (accès complet ou organisateur, avec confirmation pour l'organisateur ; fonction `tip_set_deplacement`) : bouton « ⇄ terrain » sur chaque match (choix du terrain, même dans un autre gymnase, et de la place), ou glisser-déposer sur ordinateur. Enregistré dans le réglage `deplacements` (site_settings), visible par tous en 15 s. En mode aperçu, rien n'est enregistré.

## À faire pour le TIP 2027

### Côté Comité (avant le tournoi)
- [ ] Lancer dans Supabase `sql/supabase-inscriptions-clubs.sql` (avant le 15 janvier 2027 : formulaire d'inscription des clubs).
- [ ] Lancer `sql/supabase-terrains.sql`, puis choisir le mot de passe organisateur dans Admin › Site.
- [ ] Passer en « Acceptée » les candidatures des sélections retenues (sinon elles ne peuvent pas s'inscrire).
- [ ] Envoyer l'Excel 2027 après le tirage des poules, pour charger la structure du tournoi (`outils/build_struct.py`).
- [ ] Archiver le classement 2026, puis vider les scores 2026.
- [ ] Ajouter les anciens classements manquants dans le palmarès.
- [ ] Juste avant le tournoi : refaire la vidéo de démonstration (téléphone + ordinateur) avec les équipes 2027 (`outils/film_demo.py`, mode aperçu, sous-titres ; la version 2026 sert pour les inscriptions).

### Nouvelles fonctionnalités à construire
- [ ] **Fiche de composition des équipes**
  - Formulaire rempli par le club, une fiche par équipe : **4 joueurs ou joueuses au maximum + 1 entraîneur**.
  - Joueurs : nom, prénom, date de naissance, numéro de licence, taille de t-shirt (menu déroulant : 8 ans, 12 ans, 16 ans, S, M, L, XL, XXL — liste à confirmer quand le modèle de t-shirt sera choisi) → **obligatoires** ; numéro de maillot → **facultatif** (souvent pas connu à l'inscription : s'il était obligatoire, ils mettraient n'importe quoi).
  - Entraîneur : nom, prénom, numéro de licence, taille de t-shirt (pas de date de naissance, pas de numéro de maillot).
  - Numéro de maillot sur 2 colonnes : une case à cocher « numéro différent le dimanche » ouvre la colonne du dimanche (la plupart des équipes ont le même numéro les 2 jours).
  - Modifiable dans l'espace admin **et** avec un **nouvel accès organisateur « accueil des équipes »** : le jour du tournoi, au contrôle des licences, corriger une faute de frappe, ajouter les numéros de maillot, puis **valider la fiche** (présence).
  - **Impression** des fiches choisies (une, plusieurs ou toutes) : sert pour les finales et la présentation des équipes.
  - Quand toutes les fiches sont validées (samedi matin, à l'accueil) : sortir automatiquement **les 2 plus jeunes garçons et les 2 plus jeunes filles** (récompensés le dimanche à la fin), pour les identifier tout de suite.
- [ ] **Vote meilleur joueur / meilleure joueuse** (lié à la fiche de composition)
  - Les équipes filles votent pour les filles, les équipes garçons pour les garçons → **2 équipes de rêve de 3 joueurs** (une féminine, une masculine).
  - Chaque équipe vote **une seule fois**, grâce à un **petit code par équipe** remis par l'organisation, qui valide le formulaire. Au plus 40 votes par tableau (les équipes inscrites).
  - **Vote anonyme** : le code sert seulement à empêcher un 2e vote ; on ne peut pas savoir qui a voté pour qui (le vote n'est pas relié à l'équipe qui vote).
  - Le formulaire : choix du club puis de l'équipe dans un menu déroulant, puis les 3 ou 4 joueurs de cette équipe affichés **numéro de maillot + prénom seulement** (pas de nom de famille).
  - 3 choix par vote : 1er = **5 points**, 2e = **3 points**, 3e = **1 point**. Une équipe **peut** voter pour ses propres joueurs.
  - Fichier résultat : classement des enfants par points, par tableau ; les **3 premiers** forment l'équipe de rêve.
- [ ] **Avis des délégations** : questionnaire de satisfaction après le tournoi.
- **Mon équipe · mon parcours** (onglet « 🧭 Mon équipe ») : l'équipe choisie (mémorisée sur le téléphone) voit sa poule, son bilan et son classement, puis où elle joue ensuite (« selon ton classement » tant que la phase n'est pas finie), le gymnase et un gros « MÊME GYMNASE / CHANGEMENT DE GYMNASE », en phase finale « si victoire / si défaite », et son prochain match (terrain, nombre de matchs avant). Tout est calculé depuis `STRUCT` et les déplacements de matchs.
