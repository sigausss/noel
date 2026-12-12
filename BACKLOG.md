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
| DATA-02 | P1 | Récupérer les modèles d’artistes | Bonnet et lunettes reçus, fichiers et licence vérifiés, empreintes enregistrées | Terminé — 4 GLB et leurs métadonnées reçus |
| AR-02 | P1 | Charger les GLB | Normalisation, pivot, masquage/rognage et repli procédural | Chargement, normalisation et masquage implémentés ; rognage et recette à faire |
| CREDIT-02 | P1 | Crédits dynamiques des GLB | Afficher uniquement les modèles chargés, dans l’interface et la photo | Implémenté ; export à valider visuellement |
| AR-03 | P1 | Réglage des poses | Sélection objet, x/y/z, taille, rotations, reset et copie JSON | À faire |
| AR-04 | P1 | Transformation grincheuse complète | Pointe affaissée, barbe clairsemée, mèches/cils/moue ; retour neutre exact | Partiel : vert, sourcils, nuage, pluie et disparition accessoires |
| QA-01 | P1 | Recette Chrome, Firefox et mobile | Alignement avec recadrage cover, changement costume, erreurs et export | À faire sur appareils réels |
| QA-02 | P1 | Réseau lent ou absent | Démo utilisable ; attente de détecteur bornée et bouton réessayer | Démo de secours et délai de 20 s par étape implémentés ; recette à faire |
| PERF-01 | P2 | Fluidité | Réduction pixels / particules selon appareil ; mesure FPS | À faire après recette |
| HOST-01 | P2 | Accès distant HTTPS | Choisir le mode de preview ; conserver caméra côté navigateur | À définir |

| HAT-01 | P1 | Deux chapeaux supplémentaires | Bonnet Khodrin et chapeau pirate sélectionnables, attribution exacte | Implémenté ; calibrage sur webcam à faire |
| UX-01 | P0 | Sélection des accessoires | Choix chapeaux, lunettes et activation barbe/cheveux sous l’aperçu | Implémenté |
| MOOD-02 | P0 | Grimace trop sensible | Seuil de 72,5 % par défaut ; expression modérée de 60 % reste neutre | Testé |

## Prochaine revue ensemble

1. Valider le rendu général de la base.
2. Importer les modèles téléchargés et ajuster leur pose.
3. Ajuster le comportement sourire / grimace.
4. Réordonner ce tableau selon les retours.
