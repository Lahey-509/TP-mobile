# RetrouveTout

Application mobile de signalement d'**objets perdus et trouvés** sur le campus.

**Binôme :** Ra-Lio et Mikhalow. **Livrable :** un fichier APK.

## 1. Le sujet

Un étudiant se connecte, consulte la liste des objets perdus ou trouvés, ouvre la fiche d'un objet et publie une annonce avec photo.

| Exigence du TP | Dans l'application |
|---|---|
| Login avec Firebase | Inscription et connexion par e-mail et mot de passe |
| Liste et fiche | Liste des annonces, puis détail d'une annonce |
| Formulaire avec upload d'image | Publication d'une annonce avec photo |
| Notification et backend sur Firebase | Firebase Cloud Messaging et Firebase SQL Connect (PostgreSQL) |

## 2. Choix techniques

| Besoin | Outil | Pourquoi |
|---|---|---|
| Mobile | React Native avec Expo (TypeScript) | Démarrage simple, APK généré par EAS Build |
| Connexion | Firebase Authentication (SDK JavaScript) | Exigé par le TP |
| Base de données | Firebase SQL Connect (PostgreSQL) | Base SQL intégrée à Firebase, qui ne propose pas MySQL |
| Images | Photo compressée, stockée en base64 | Cloud Storage exige le forfait payant Blaze |
| Notifications | `expo-notifications` et Firebase Cloud Messaging | Envoi depuis la console, sans serveur |

**Limites à connaître**

- **Essai SQL Connect :** la base est gratuite 90 jours sans carte bancaire, un seul essai par projet. Ensuite, sans passage au forfait Blaze, elle est archivée puis supprimée. Créez-la quand vous commencez vraiment à coder et vérifiez que la soutenance tombe dans ces 90 jours.
- **Images en base64 :** acceptable pour un TP, déconseillé pour une vraie application.
- **Notification automatique** à chaque nouvelle annonce : il faudrait Cloud Functions (forfait Blaze). Elle n'est pas prévue ici.

## 3. To-do list

Le code de base est fourni dans `mobile/`. Cochez en remplaçant `[ ]` par `[x]`.

### Étape 0 : préparation (ensemble)
- [ ] Confirmer avec l'enseignant : React Native, SQL Connect, image en base64, notification envoyée depuis la console
- [ ] Noter la date de rendu : ____
- [ ] Lahey : ajouter Mikhalow au dépôt (*Settings > Collaborators*)
- [ ] Les deux : installer Git, Node.js (LTS) et Expo Go ; créer un compte Expo

### Étape 1 : mise en route (Lahey)
- [ ] Dézipper dans le dépôt, `npm install`, pousser sur `main`
- [ ] Créer le projet Firebase et y inviter Mikhalow
- [ ] Remplir `src/firebaseConfig.ts` et ajouter `google-services.json`
- [ ] Activer *Authentication > E-mail/Mot de passe*
- [ ] Déployer la base et générer le SDK, puis pousser

### Étape 2 : en parallèle (une branche par tâche)

**Lahey : connexion, backend, notifications**
- [ ] Relire et comprendre `Connexion.tsx`, `App.tsx` et `dataconnect/`
- [ ] Tester inscription, connexion, déconnexion
- [ ] Vérifier les données dans la console SQL Connect

**Mikhalow : interface**
- [ ] Relire et comprendre `Liste.tsx`, `Fiche.tsx`, `Formulaire.tsx`, `images.ts`
- [ ] Tester la publication avec la galerie et l'appareil photo
- [ ] Personnaliser les couleurs et la présentation (`styles.ts`)

### Étape 3 : livraison (ensemble)
- [ ] Générer l'APK tôt avec EAS Build
- [ ] Tester sur un vrai téléphone, avec deux comptes différents
- [ ] Envoyer une notification depuis la console
- [ ] Rendre l'APK
- [ ] Préparer l'explication du code (chacun doit pouvoir expliquer les deux parties)

## 4. Guide pas à pas

Les commandes se lancent dans `mobile/`.

### 4.1 Installer (les deux)

```bash
# Lahey : cloner le dépôt, puis y dézipper l'archive (README.md et mobile/)
git clone <URL_DU_DEPOT>

# Les deux : installer les bibliothèques
cd <NOM_DU_DEPOT>/mobile
npm install
```

### 4.2 Relier Firebase (Lahey)

Sur https://console.firebase.google.com, créez le projet, activez la connexion par e-mail, puis ajoutez deux applications :
- **Web** : copiez sa configuration dans `src/firebaseConfig.ts` (remplacez les `A_REMPLACER`) ;
- **Android**, paquet `mg.itu.retrouvetout` : placez `google-services.json` dans `mobile/`.

### 4.3 Base de données et SDK (Lahey)

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # choisir votre projet

# Créer le service et l'instance PostgreSQL
firebase init dataconnect
```

**Refusez d'écraser les fichiers existants** de `dataconnect/`. Si l'assistant crée d'autres identifiants, reportez-les dans `dataconnect/dataconnect.yaml`.

```bash
firebase deploy --only dataconnect     # envoie le schéma et les requêtes
firebase dataconnect:sdk:generate      # crée src/generated/
```

Tant que `src/generated/` n'existe pas, **l'application ne démarre pas**. Après toute modification d'un fichier `.gql`, refaites ces deux commandes. Faites un commit de `src/generated/`.

### 4.4 Lancer

```bash
npx expo start     # scanner le QR code avec Expo Go
```

Les notifications distantes ne fonctionnent pas dans Expo Go sur Android : testez-les avec l'APK. Si Expo Go refuse le projet (version différente), passez directement par l'APK.

### 4.5 Générer l'APK

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

Faites d'abord un commit incluant `google-services.json` (dépôt **privé**). `eas.json` est déjà réglé pour produire un APK. Les compilations gratuites sont limitées.

### 4.6 Tester la notification

Console Firebase > *Messaging* > nouvelle campagne de notification, ciblant l'application Android, avec l'APK installé et la permission acceptée.

## 5. Travailler à deux avec Git

**Règle : on ne code pas directement sur `main`** (sauf le socle de l'étape 1).

```bash
# 1. Partir d'un main à jour
git checkout main
git pull

# 2. Créer sa branche
git checkout -b feature/auth

# 3. Enregistrer souvent, par petits morceaux
git add .
git commit -m "Ajout de l'écran de connexion"

# 4. Envoyer la branche sur GitHub
git push -u origin feature/auth
```

5. Sur GitHub, ouvrir une **Pull Request**. L'autre membre relit puis fusionne.

**Pour éviter les conflits**
- Chacun travaille dans ses propres fichiers.
- Prévenez-vous avant de modifier `app.json` ou `package.json`.
- Après chaque fusion : `git checkout main`, puis `git pull`.
- Ne publiez jamais de mot de passe ni de clé de compte de service. Gardez de préférence le dépôt privé.

**Organisation des dossiers**

```
README.md
mobile/
  App.tsx                  # navigation et état de connexion
  src/
    ecrans/                # Connexion, Liste, Fiche, Formulaire
    services/              # images, notifications
    firebaseConfig.ts      # à remplir
    generated/             # SDK généré (étape 4.3)
  dataconnect/
    schema/schema.gql      # tables
    connector/             # requêtes et mutations
```
