# Atelier Noël · HETIC

Base de développement du photobooth décrit dans le guide « Codons une app de Noël ».
Python 3.10+ et un navigateur récent suffisent. Aucun paquet Python à installer.

```bash
git clone https://github.com/sigausss/noel.git
cd noel
python3 server.py
```

Ouvrir **http://localhost:8000/** pour la caméra ; **http://localhost:8000/?demo=1** pour la démo sans caméra. Le serveur écoute uniquement sur l’ordinateur local par défaut.
Pour un accès depuis un environnement de développement distant : `python3 server.py --host 0.0.0.0` et utiliser son transfert de port HTTPS. Ne pas exposer ce serveur de développement directement sur Internet.

## Fonctionnement actuel

- Démo animée immédiatement utilisable, sans connexion et sans caméra, avec rendu 2D de secours.
- Costumes Père / Mère Noël ; lunettes ; bonnet ; barbe ou cheveux.
- Rendu 3D procédural three.js si le CDN est accessible.
- Activation explicite de la caméra ; MediaPipe Face Landmarker ; GPU avec repli CPU.
- Sourire et grimace lissés, hystérésis, sensibilité, neige, teinte verte et pluie. À la sensibilité par défaut (50), le seuil grincheux est 72,5 %, contre 40 % pour le sourire.
- Export PNG en miroir, avec bande de crédits lisible.
- Référentiel de sources et crédits SQLite : `data/credits.sqlite`, initialisé automatiquement par `server.py`.
- API `GET /api/credits` et `GET /api/health`. Aucun endpoint ne reçoit d’image.

Les bibliothèques et le détecteur sont chargés dans le navigateur depuis jsDelivr et Google Storage (versions du guide). **Le mode caméra nécessite donc une connexion à ces domaines.** La démo fonctionne même sans ces bibliothèques, grâce au rendu 2D.

La police Alliance est utilisée seulement si elle est installée localement ; Arial sert de repli. Aucun fichier de police propriétaire n’est inclus.

## Sources externes

Les métadonnées sont dans `data/sources.json` et SQLite. Les quatre GLB fournis par l’utilisateur sont présents dans `app/models/`. Leurs crédits proviennent des champs `asset.extras` des fichiers, archivés avec SHA-256 dans `sources/models-metadata.json`.

| Modèle | Auteur | Licence | Fichier |
| --- | --- | --- | --- |
| Free Xmas Hat - Free Christmas Hat | Maru Studio | CC BY 4.0 | `hat.glb` |
| Glasses | T-Art | CC BY 4.0 | `glasses.glb` |
| Christmas Hat | Khodrin | CC BY 4.0 | `christmas_hat.glb` |
| Pirate hat | Alessandro Zanetti | CC BY 4.0 | `pirate_hat.glb` |

Le panneau et les photos indiquent les crédits des modèles chargés et utilisés. Les photos comportent titre, auteur, licence et URL source. Adaptations : pose, échelle et masquage de parties du bonnet classique. Les lunettes T-Art sont différentes du pack CC0 du guide, qui reste une référence non utilisée. Conditions : https://creativecommons.org/licenses/by/4.0/.

Choisir les chapeaux, lunettes et accessoires avec le panneau « Éléments 3D » sous l’aperçu. Les poses initiales des nouveaux chapeaux restent à ajuster sur caméra réelle. En cas d’échec de chargement, l’app conserve le bonnet procédural.

## Validation

```bash
python3 -m unittest discover -s tests -v
node --test tests/logic.test.mjs
```

Ces contrôles couvrent la base SQLite, l’API, le recadrage et la logique des expressions. L’acceptation webcam et l’alignement réel des costumes doivent être validés sur un ordinateur équipé d’une caméra. Le backlog distingue l’implémentation et l’acceptation visuelle.

## Structure

`app/` : interface et modules navigateur. `server.py` : serveur local et API. `data/` : SQLite, schéma et sources. `tests/` : contrôles. `BACKLOG.md` : prochaines itérations et critères d’acceptation.
