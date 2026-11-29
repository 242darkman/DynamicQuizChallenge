# DynamicQuizChallenge ♒

Plateforme de quiz dynamique et personnalisable avec `NestJS 12` et `Next.js 16`, intégrant l'API OpenAI pour une expérience de jeu interactive et enrichissante.

## Description du Projet 📔

Ce projet est une plateforme de quiz qui offre aux utilisateurs une expérience de jeu personnalisée et dynamique. Sélectionnez vos sujets de quiz préférés, ajustez le niveau de difficulté, et plongez dans l'excitation de l'action multijoueur en temps réel. Avec des performances optimales et une sécurité avancée, nous offrons une expérience de quiz sans latence et sans temps d'arrêt.

## Fonctionnalités Essentielles

### Sélection de Sujets

- **Choix de Plusieurs Sujets :** Choisissez parmi une variété de sujets.
- **Niveaux de Difficulté Sélectifs :** Ajustez le niveau de défi selon vos préférences.
- **Option de Mix de Sujets Aléatoires :** Vivez une expérience de quiz variée avec des sujets sélectionnés aléatoirement.

### Intégration de l'API OpenAI

- **Génération de Questions en Temps Réel :** Questions uniques générées à chaque tour.
- **Indices et Explications Contextuels :** Fournit des aides et des explications basées sur l'intelligence d'OpenAI.

### Sessions Multijoueurs en Direct

- **Salles de Jeu Privées/Publiques :** Choix entre rejoindre des salles publiques ou créer des salles privées.
- **Rejoindre un Joueur Instantanément :** Processus de participation fluide et rapide.

### Système de Score

- **Points Basés sur la Précision :** Encourage la précision des réponses.
- **Points Bonus pour la Vitesse :** Récompense les joueurs qui répondent rapidement.

### Tours de Jeu

- **Nombre de Questions Configurable :** Choix du nombre de questions par quiz.
- **Option de Limiter le Nombre de Tours :** Flexibilité pour s'adapter à différentes durées de jeu.

## Bonus Techniques

### Améliorations de Sécurité

- **Authentification JWT :** Gestion sécurisée des sessions utilisateurs.

### Fonctionnalités de Performance

- **Mise en Cache :** Réduit la latence et améliore l'expérience utilisateur.

### Ajouts de Scalabilité

- **Scalabilité Horizontale avec Redis :** Gère les sessions dans un environnement serveur distribué.

---

Le Défi Quiz à Thème Personnalisé Dynamique combine ces fonctionnalités clés avec des bonus techniques pour fournir une expérience de jeu immersive tout en assurant performance, sécurité, et scalabilité.

---

## Installation et configuration 🚩

### Prérequis

- [Docker](https://docs.docker.com/get-docker/) avec Compose
- Node.js **26** (LTS, voir `.nvmrc`) et npm, seulement pour lancer le frontend ou le backend hors Docker

Les ports `3001`, `5001`, `3306`, `6379` et `5050` doivent être libres. Sur macOS, le port `5000` est souvent pris par AirPlay (Réglages Système → Général → AirDrop et Handoff).

### Démarrer avec Docker

À la racine du dépôt :

```bash
docker compose up --build -d
```

La même commande est disponible via `npm run start:all`.

La génération de questions utilise OpenAI par défaut. Pour passer par [OpenRouter](https://openrouter.ai/), exportez `LLM_PROVIDER=openrouter` et `OPENROUTER_API_KEY`. Le modèle se règle avec `LLM_MODEL` (défaut OpenAI : `gpt-3.5-turbo`, défaut OpenRouter : `openai/gpt-4o-mini`).

```bash
export OPENAI_API_KEY=sk-...
# ou
export LLM_PROVIDER=openrouter
export OPENROUTER_API_KEY=sk-or-...
docker compose up --build -d
```

Sans clé pour le fournisseur choisi, l'application démarre mais la génération de questions échoue.

Logs, arrêt et suppression :

```bash
docker compose logs -f
docker compose stop
docker compose down
```

MySQL, Redis, l'API NestJS et le site Next.js sont définis dans `docker-compose.yml`. Les images applicatives utilisent `node:26-alpine`.

### Développement local sans Docker

```bash
nvm use
npm install
npm run server:dev
npm run client:dev
```

MySQL et Redis doivent déjà tourner. Les variables sont lues dans `packages/core-dynamic-quizz/.env` et `packages/office-dynamic-quizz/.env`. La base attendue est `real_time_quizz`. Si MySQL a un mot de passe, renseignez `DB_PASSWORD`. En local, alignez `API_PORT`, `CLIENT_PORT` et `NEXT_PUBLIC_SERVER_URL` : le site doit appeler le port réellement écouté par l'API, et `CLIENT_PORT` doit être le port du navigateur.

## Documentation

- **Backend (NestJS) :** `packages/core-dynamic-quizz/README.md`
- **Frontend (Next.js) :** `packages/office-dynamic-quizz/README.md`

## Accéder aux services 🌐

- **Frontend Next.js :** http://localhost:3001
- **Backend NestJS :** http://localhost:5001
- **phpMyAdmin :** http://localhost:5050

## Crédit image

![Mon fond d'écran](/packages/office-dynamic-quizz/public/landscape.svg)
Image by <a href="https://www.freepik.com/free-vector/gradient-mountain-landscape_20008474.htm#query=landscape&position=12&from_view=search&track=sph&uuid=9b9ee8a6-ab6d-4a57-a261-097e7af08fa2">Freepik</a>


## Equipe de dev
 * **_Laura FAUVET_**
 * **_Erica Grace NFONO NDONG_**
 * **_Lansana KEITA_**
 * **_Brandon VOUVOU_** 

  ## Répartition des tâches 🧑‍💼 :
  ### Développement frontend (Par Laura & Erica)
  * Création des différents composants et pages de l'application
    * Page d'accueil
    * Page de création d'un salon ou pour y rejoindre
    * Page d'attente avant de lancer une partie
    * Page de jeu
    * Page de fin de partie
    * Page d'affichage du classement
    * Page de connexion
    * Page de cration d'un compte
  * Mise en place de l'authentification
  * Gestion de routes

  ### Développement backend (Par Lansana & Brandon)
  * Création des modèles de données
  * Création des services pour effectuer des actions avec la base de données
  * Mise en place du service OpenAI
  * Mise en place de la gateway et des différents events avec Socket.io
  * Gestion du cache avec Redis