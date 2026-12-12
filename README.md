# Atelier Noël · HETIC

Base de développement du photobooth décrit dans le guide « Codons une app de Noël ».
Python 3.10+ et un navigateur récent suffisent. Aucun paquet Python à installer.

```bash
git clone https://github.com/sigausss/noel.git
cd noel
python3 server.py
```

Ouvrir **http://localhost:8000/?demo=1**. Le serveur écoute uniquement sur l’ordinateur local par défaut.
Pour un accès depuis un environnement de développement distant : `python3 server.py --host 0.0.0.0` et utiliser son transfert de port HTTPS. Ne pas exposer ce serveur de développement directement sur Internet.

## Fonctionnement actuel

- Démo animée immédiatement utilisable, sans connexion et sans caméra, avec rendu 2D de secours.
- Costumes Père / Mère Noël ; lunettes ; bonnet ; barbe ou cheveux.
- Rendu 3D procédural three.js si le CDN est accessible.
- Activation explicite de la caméra ; MediaPipe Face Landmarker ; GPU avec repli CPU.
- Sourire et grimace lissés, hystérésis, sensibilité, neige, teinte verte et pluie.
- Export PNG en miroir, avec bande de crédits lisible.
- Référentiel de sources et crédits SQLite : `data/credits.sqlite`, initialisé automatiquement par `server.py`.
- API `GET /api/credits` et `GET /api/health`. Aucun endpoint ne reçoit d’image.

Les bibliothèques et le détecteur sont chargés dans le navigateur depuis jsDelivr et Google Storage (versions du guide). **Le mode caméra nécessite donc une connexion à ces domaines.** La démo fonctionne même sans ces bibliothèques, grâce au rendu 2D.

La police Alliance est utilisée seulement si elle est installée localement ; Arial sert de repli. Aucun fichier de police propriétaire n’est inclus.

## Sources externes

Les métadonnées sont dans `data/sources.json` et dans SQLite. Les modèles d’artistes ne sont **pas encore téléchargés ou intégrés** : les téléchargements sortants sont limités dans l’environnement de création. Le guide indique :

| Élément | Source | Auteur | Licence | État |
| --- | --- | --- | --- | --- |
| Bonnet | [Free Xmas Hat](https://sketchfab.com/3d-models/free-xmas-hat-free-christmas-hat-4ae8ab450a2942acbb2395879e43df84) | Maru Studio | CC BY selon le guide, version à vérifier | Attente du fichier et vérification |
| Lunettes | [LowPoly Glasses Pack](https://opengameart.org/content/lowpoly-glasses-pack), modèle glasses3 | iPoly3D | CC0, confirmé sur page source indexée | Attente du fichier et conversion |
| Bonnet alternatif | [Santa Hat](https://opengameart.org/content/santa-hat) | Lucian Pavel | CC0, confirmé sur page source indexée | Référence facultative |

La photo crédite exclusivement les costumes procéduraux réellement affichés. Aucune licence n’est supposée vérifiée pour le modèle Maru Studio.

## Validation

```bash
python3 -m unittest discover -s tests -v
node --test tests/logic.test.mjs
```

Ces contrôles couvrent la base SQLite, l’API, le recadrage et la logique des expressions. L’acceptation webcam et l’alignement réel des costumes doivent être validés sur un ordinateur équipé d’une caméra. Le backlog distingue l’implémentation et l’acceptation visuelle.

## Structure

`app/` : interface et modules navigateur. `server.py` : serveur local et API. `data/` : SQLite, schéma et sources. `tests/` : contrôles. `BACKLOG.md` : prochaines itérations et critères d’acceptation.
