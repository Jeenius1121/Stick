# Baston Infinie

Jeu de combat de stickmen dans une tour destructible à quatre étages — jouable sur Android (APK qui se met à jour toute seule) et dans un navigateur.

![icône](assets/icon-512.png)

## Le jeu

- **Contrôle d’un combattant** : joystick flottant + 6 boutons tactiles (Frappe, Lourd, Saut, Garde, Spécial, Super), clavier et manette. Enchaînements, coups directionnels, parades, roulades, prises, burst, super attaques.
- **6 modes**
  - **Combat** : 1 à 4 adversaires IA, mêlée générale ou « tous contre toi », premier à 3/5 K.O. ou 3 vies, 4 difficultés.
  - **Arcade** : 6 étapes (duels, 2 contre 1, rival, mêlée) et le monstre en boss final.
  - **Survie** : vagues infinies, boss toutes les 5 vagues, score et record.
  - **Paris** : misez vos pièces sur un combattant IA, cotes calculées selon les profils.
  - **Entraînement** : mannequin (immobile, en garde ou qui se défend) dans une arène dégagée.
  - **Bac à sable** : la « baston infinie » d’origine, avec les outils du chaos (explosion, foudre, barils, lancer, murs…).
- **8 combattants** : Braise, Ombre, Éclat, Volt, + Jade, Nova, Titan (armure) et Givre (gel) à débloquer.
- **Progression** : niveaux, pièces, 32 tenues, 24 succès, statistiques détaillées, export/import de la sauvegarde.
- **Monde** : 7 thèmes d’étage (dojo, glacier, usine, forge, labo, arène, toit) avec leurs mécaniques, décor entièrement destructible, 12 événements aléatoires, bonus à ramasser.
- **Audio** : effets et musique 100 % procéduraux (Web Audio), aucun fichier son.

## Structure

```
src/
  shell.html        gabarit HTML (HUD, commandes, panneaux)
  css/app.css       design de l’interface
  js/NN_*.js        modules du jeu, concaténés dans l’ordre
    00_platform     pont Capacitor (natif) / navigateur
    01..10          moteur : arène, effets, animation, combattants, armes, IA, rendu, événements, outils, étages
    11_powerups     bonus à ramasser
    12_music        séquenceur musical procédural
    13_save         sauvegarde, progression, tenues, succès
    14_input        tactile, clavier, manette
    15_player       contrôle du combattant par le joueur
    16_match        modes de jeu et déroulement des parties
    17_hud          interface en partie
    18_ui           menus et écrans
    19_update       mises à jour en direct (OTA)
  changelog.json    notes de version (affichées dans le jeu et sur les releases)
android/            projet Android (Capacitor 8)
scripts/            build, serveur local, génération des icônes
```

## Développer

```sh
npm install
npm run build      # dist/index.html (jeu complet, polices embarquées)
npm run serve      # http://localhost:8080
npm run android    # build + copie dans le projet Android (npx cap sync)
node scripts/icons.mjs   # régénère icônes et écrans de démarrage (Playwright)
```

## Publier une mise à jour

Tout passe par GitHub Actions (`.github/workflows/android.yml`). À chaque push, le workflow construit le jeu et l’APK ; **si la version de `package.json` n’a pas encore de release**, il publie la release `vX.Y.Z` avec :

| Fichier | Rôle |
| --- | --- |
| `BastonInfinie-X.Y.Z.apk` | à installer sur le téléphone |
| `bundle-X.Y.Z.zip` | le jeu web, téléchargé par l’application pour se mettre à jour |
| `update.json` | version, notes, adresse et empreinte SHA-256 du bundle |

Pour publier :

1. Ajouter une entrée en tête de `src/changelog.json`.
2. Augmenter `"version"` dans `package.json` (ex. `2.0.0` → `2.1.0`).
3. Pousser. C’est tout.

### Comment l’application se met à jour

Au lancement (et au retour dans l’appli), le jeu lit `releases/latest/download/update.json` :

- **Version plus récente, même socle natif** → le bundle est téléchargé en arrière-plan (plugin `@capgo/capacitor-updater` en mode manuel, sans service tiers ni statistiques), vérifié par SHA-256, puis installé au prochain lancement — ou tout de suite avec « Redémarrer ». **Pas besoin de réinstaller l’APK.** Si un bundle ne démarre pas, l’application revient automatiquement à la version précédente.
- **Le socle natif a changé** (nouveau plugin, réglage Android…) → augmenter aussi `"nativeVersion"` dans `package.json`. Les applications installées proposent alors de télécharger la nouvelle APK.

Les réglages permettent de désactiver la mise à jour automatique et de vérifier à la main.

### Signature de l’APK

Pour que chaque nouvelle APK s’installe par-dessus l’ancienne (progression conservée), elles sont toutes signées avec la même clé, stockée dans deux secrets du dépôt (*Settings › Secrets and variables › Actions*) :

- `ANDROID_KEYSTORE_BASE64` : le fichier keystore (`.jks`) encodé en base64 (alias `baston`) ;
- `ANDROID_KEYSTORE_PASSWORD` : son mot de passe.

Le workflow vérifie la clé avant de compiler et affiche l’empreinte SHA-256 du certificat dans les journaux et dans les notes de chaque release. Sans ces secrets (ou s’ils sont invalides), l’APK est tout de même construite et disponible dans les artefacts du workflow, mais **aucune release n’est publiée**, pour ne jamais distribuer une APK signée avec une autre clé.

Générer une nouvelle clé (uniquement pour un nouveau projet — changer de clé oblige à désinstaller l’application) :

```sh
keytool -genkeypair -keystore baston.jks -alias baston -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 baston.jks   # valeur du secret ANDROID_KEYSTORE_BASE64
```

Conservez `baston.jks` et son mot de passe en lieu sûr : sans eux, impossible de publier une APK compatible.

### Sauvegarde

La progression est stockée sur le téléphone. *Paramètres › Données › Exporter* produit un code texte ; *Importer* (aussi proposé à l’accueil d’une installation neuve) la restaure, par exemple après une réinstallation ou sur un autre appareil.
