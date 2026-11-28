# Livret Citoyen – application de révision (Android)

Application d'apprentissage construite à partir du **Livret du citoyen – édition mai 2026** (Ministère de l'Intérieur, 83 pages).
Application d'entraînement non officielle.

## Installer sur le téléphone (Samsung Galaxy S26 Ultra)
1. Télécharger `../releases/LivretCitoyen.apk` sur le téléphone.
2. L'ouvrir ; autoriser « Installer des applis inconnues » pour le navigateur / Mes fichiers si Android le demande.
3. Au premier lancement, accepter les notifications (rappels) et le micro (test oral).

## Contenu
- **Cours** : 68 leçons couvrant tout le texte du livret (avant-propos, parties 1 à 5, annexes : DDHC 1789, Charte des droits et devoirs, ressources), schémas dessinés, chiffres et dates clés surlignés, lecture audio.
- **Tests** : 781 QCM rédigés avec explication et renvoi à la page ; 1 141 phrases du livret transformées en texte à trous et en vrai/faux (toutes les phrases passent) ; cartes mémo ; examen blanc 40 questions / 45 min ; révision espacée (Leitner) ; « Mes erreurs ».
- **Oral** : 106 questions posées à voix haute ; réponse au micro ou par écrit ; analyse par rapport au livret (notions citées / manquantes, chiffres douteux, note /20, réponse modèle) ; simulation d'entretien (5 questions).
- **Rappels journaliers** : une notification par jour avec la leçon suivante du programme, partie par partie (heure réglable).
- **Progrès** : maîtrise par partie, courbe des scores, notes d'oral, calendrier d'activité, série de jours.

## Reconstruire l'APK
```
npm install
npx cap sync android
cd android && echo "sdk.dir=/chemin/android-sdk" > local.properties && ./gradlew assembleDebug
```
L'APK est signé avec `android/app/livret.keystore` (clé de debug dédiée, à conserver pour pouvoir mettre à jour l'app sans la désinstaller).

Le dossier `www/` fonctionne aussi tel quel dans un navigateur (PWA).
