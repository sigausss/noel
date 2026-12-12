# Backlog — base pour les itérations

État du 12 décembre 2026. « Implémenté » ne signifie pas « validé sur caméra réelle ».

| ID | Priorité | Sujet | Critère d’acceptation | État |
| --- | --- | --- | --- | --- |
| DEV-01 | P0 | Environnement et GitHub | Un clone puis `python3 server.py` démarre l’app | Implémenté |
| DATA-01 | P0 | Sources et crédits SQLite | Titres, artistes, licences, liens et états consultables via API | Implémenté |
| APP-01 | P0 | Base visuelle responsive | Interface visible sur desktop et mobile ; commandes accessibles au clavier | Implémenté ; revue visuelle à faire |
| APP-02 | P0 | Démo sans caméra | Cycle neutre / sourire / grincheux / absence de visage, choix manuel possible | Implémenté ; revue visuelle à faire |
| CAM-01 | P0 | Caméra et détection locale | Autorisation explicite, suivi, permission refusée, débranchement | Implémenté ; recette sur webcam à faire |
| AR-01 | P0 | Costumes procéduraux 3D | Bonnet et lunettes suivent position, taille et rotation ; choix Père/Mère | Implémenté ; calibrage sur webcam à faire |
| MOOD-01 | P0 | Expressions et effets | Seuil réglable, lissage, hystérésis, neige et pluie | Logique testée ; rendu à valider |
| PHOTO-01 | P0 | Capture PNG | Image identique à l’écran, miroir et crédits lisibles | Implémenté ; téléchargement à valider |
| DATA-02 | P1 | Récupérer les modèles d’artistes | Bonnet et lunettes reçus, fichiers et licence vérifiés, empreintes enregistrées | En attente des fichiers utilisateur |
| AR-02 | P1 | Charger les GLB | Normalisation, pivot, masquage/rognage et repli procédural | À faire après DATA-02 |
| CREDIT-02 | P1 | Crédits dynamiques des GLB | Afficher uniquement les modèles chargés, dans l’interface et la photo | À faire après AR-02 |
| AR-03 | P1 | Réglage des poses | Sélection objet, x/y/z, taille, rotations, reset et copie JSON | À faire |
| AR-04 | P1 | Transformation grincheuse complète | Pointe affaissée, barbe clairsemée, mèches/cils/moue ; retour neutre exact | Partiel : vert, sourcils, nuage, pluie et disparition accessoires |
| QA-01 | P1 | Recette Chrome, Firefox et mobile | Alignement avec recadrage cover, changement costume, erreurs et export | À faire sur appareils réels |
| QA-02 | P1 | Réseau lent ou absent | Démo utilisable ; attente de détecteur bornée et bouton réessayer | Démo de secours implémentée ; délai de chargement à améliorer |
| PERF-01 | P2 | Fluidité | Réduction pixels / particules selon appareil ; mesure FPS | À faire après recette |
| HOST-01 | P2 | Accès distant HTTPS | Choisir le mode de preview ; conserver caméra côté navigateur | À définir |

## Prochaine revue ensemble

1. Valider le rendu général de la base.
2. Importer les modèles téléchargés et ajuster leur pose.
3. Ajuster le comportement sourire / grimace.
4. Réordonner ce tableau selon les retours.
