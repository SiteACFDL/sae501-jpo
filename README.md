# SAÉ 501 - JPO MMI

Application web de gestion de la Journée Portes Ouvertes du département MMI (IUT Gustave Eiffel).

## Structure du dépôt

```
backend/    API REST Spring Boot (Java 21, JPA, Spring Security, MySQL)
frontend/   Site React (Vite + React Router)
database/   Export SQL de la base jpo_mmi
```

## Comptes administrateur

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| Administrateur (responsable JPO) | `admin` | `admin123` |

Ce compte est présent dans `database/jpo_mmi.sql` (mot de passe haché en BCrypt) et il est recréé automatiquement
au démarrage du backend s'il n'existe pas. Les visiteurs créent leur compte depuis la page Connexion.
Un administrateur peut donner le rôle admin à un autre compte depuis Administration > Participants.

## Lancer le projet

### 1. Base de données

Démarrer MySQL depuis XAMPP. La base `jpo_mmi` est créée automatiquement par Spring Boot au premier lancement
(sinon importer `database/jpo_mmi.sql` dans phpMyAdmin).

Identifiants par défaut dans `backend/src/main/resources/application.properties` : `root` sans mot de passe.

### 2. Backend (port 8080)

```bash
cd backend
mvnw spring-boot:run
```

Au premier démarrage, un compte administrateur et des données de départ (programme, formations, questionnaire) sont créés.
Les identifiants de l'admin se changent dans `application.properties` (`app.admin.username` / `app.admin.password`).

Lancer les tests d'intégration :

```bash
mvnw test
```

### 3. Frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```

Le serveur Vite redirige les appels `/api` vers le backend.

## Fonctionnalités

Visiteurs :
- création de compte et connexion (session)
- consultation du programme et des ressources
- formations de l'IUT par spécialité, avec le site de chaque parcours (Meaux ou Champs-sur-Marne)
- inscription aux événements (type de public, bac, distance, transport) dans la limite des places
- itinéraire de visite personnalisé (ordre des événements)
- commentaires sur les événements
- questionnaire de retour (QCM, une réponse par question)
- sondage en direct pendant les événements (page En direct, sans compte, résultats mis à jour tout seuls)

Administrateur :
- tableau de bord : inscriptions, présents, distance, transports, type de bac, participation par événement
- gestion des inscriptions : confirmer, annuler, marquer présent, liste des présents exportable en CSV
- gestion des participants : création, recherche, modification, suppression, niveau d'accès (admin / visiteur)
- gestion des événements, ressources, formations, commentaires et questionnaires
- sondages en direct : créer, lancer, terminer et suivre les votes
- consultation des résultats des questionnaires

## API

| Méthode | Route | Accès |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login`, `/api/auth/logout` | public |
| GET | `/api/auth/me` | connecté |
| GET | `/api/evenements`, `/api/evenements/{id}` (+ `/ressources`, `/commentaires`, `/quiz`) | public |
| GET | `/api/formations`, `/api/ressources`, `/api/quiz`, `/api/quiz/{id}` | public |
| GET/POST | `/api/inscriptions`, PUT `/api/inscriptions/itineraire`, POST `/api/inscriptions/{id}/annuler` | connecté |
| GET | `/api/sondages/en-cours`, `/api/sondages/direct` (SSE), POST `/api/sondages/{id}/voter` | public |
| POST | `/api/evenements/{id}/commentaires`, PUT/DELETE `/api/commentaires/{id}` | connecté |
| POST | `/api/quiz/{id}/participer`, GET `/api/participations`, POST `/api/participations/{id}/soumettre` | connecté |
| * | `/api/admin/**` (stats, inscriptions, utilisateurs, evenements, ressources, formations, commentaires, quiz, sondages) | admin |

Sécurité : mots de passe hachés avec BCrypt, session HTTP (cookie SameSite strict), contrôle des rôles côté API,
validation des données (Bean Validation) et contraintes d'unicité en base (utilisateur/événement, utilisateur/quiz).

## Planification et répartition des tâches

| Activité | Tâches | Responsable | Échéance | État |
|---|---|---|---|---|
| 1 - Cadrage | Note de cadrage, carte mentale, rôles de l'équipe | Alexis Thevin | Mi-novembre | Fait |
| 2 - Conception | Mockup Figma, analyse des besoins | Imene Lachab | Fin novembre | Fait |
| 3 - Base de données | Diagramme de classes, entités JPA, contraintes | Kilian Corpet (diagramme), Imene Lachab et Ylan-Tamta Tchugomtseu (entités) | Décembre | En cours (diagramme à finaliser) |
| 2 - Back-end | Authentification et rôles | Imene Lachab | Décembre | Fait |
| 2 - Back-end | Inscriptions, participants, événements, ressources | Imene Lachab, Ylan-Tamta Tchugomtseu (ressources) | Décembre | Fait |
| 2 - Back-end | Statistiques, commentaires, questionnaires | Alexis Thevin, Ylan-Tamta Tchugomtseu (commentaires) | Décembre | Fait |
| 4 - Intégration | Front React, appels API, tests d'intégration | Kilian Corpet et Alexis Thevin (front), Alexis Thevin (tests) | Fin décembre | Fait |
| 4 - Intégration | Visite en réalité augmentée (application Android Unity) | Ylan-Tamta Tchugomtseu (application), Imene Lachab (page du site) | Fin décembre | Fait |
| 5 - Hébergement | Mise en ligne, base de données, fixtures, QR Code | Alexis Thevin, Imene Lachab (Docker) | Fin décembre | Fait |
