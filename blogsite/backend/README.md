# Backend API pour Site de Blog

Backend complet pour un site de blog construit avec Node.js, Express, MongoDB et JWT.

## 📋 Fonctionnalités

- **Authentification JWT** : Inscription et connexion des utilisateurs
- **Gestion des articles** : CRUD complet (Create, Read, Update, Delete)
- **Système de commentaires** : Ajout et suppression de commentaires sur les articles
- **Autorisations** : Vérification des droits (auteur, admin)
- **Validation des données** : Contrôle des entrées utilisateur
- **Sécurité** : Hashage des mots de passe avec bcrypt
- **Structure modulaire** : Organisation claire du code

## 🛠️ Technologies

- **Node.js** : Environnement d'exécution JavaScript
- **Express.js** : Framework web pour Node.js
- **MongoDB** : Base de données NoSQL
- **Mongoose** : ODM pour MongoDB
- **JWT** : Authentification par tokens
- **bcryptjs** : Hashage des mots de passe
- **express-validator** : Validation des données

## 📦 Installation

### Prérequis

- Node.js (version 14 ou supérieure)
- MongoDB (installé localement ou instance distante)
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet ou télécharger les fichiers**

2. **Installer les dépendances**

```bash
npm install
```

3. **Configurer les variables d'environnement**

Créez un fichier `.env` à la racine du projet et configurez les variables suivantes :

```env
MONGO_URI=mongodb://localhost:27017/blog
JWT_SECRET=votre-clé-secrète-très-longue
PORT=3000
```

Copiez le fichier `.env.example` et renommez-le en `.env`, puis modifiez les valeurs selon votre configuration.

4. **Démarrer MongoDB**

Assurez-vous que MongoDB est en cours d'exécution :

```bash
# Si MongoDB est installé localement
sudo systemctl start mongod

# Ou vérifiez avec
mongo --version
```

5. **Lancer le serveur**

```bash
# Mode production
npm start

# Mode développement (avec nodemon pour le rechargement automatique)
npm run dev
```

Le serveur sera accessible sur `http://localhost:3000`

## 📚 Structure du Projet

```
blog-backend/
├── controllers/          # Contrôleurs pour gérer la logique métier
│   ├── authController.js
│   ├── postController.js
│   └── commentController.js
├── middlewares/         # Middlewares personnalisés
│   ├── auth.js
│   └── errorHandler.js
├── models/              # Modèles Mongoose
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
├── routes/              # Définition des routes
│   ├── auth.js
│   ├── posts.js
│   └── comments.js
├── .env.example         # Exemple de configuration
├── .env                 # Variables d'environnement (à créer)
├── package.json
├── server.js            # Point d'entrée de l'application
└── README.md
```

## 🔌 Endpoints API

### Authentification

- `POST /api/auth/register` - Inscription d'un nouvel utilisateur
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Informations de l'utilisateur connecté (protégé)

### Articles

- `GET /api/posts` - Liste tous les articles (avec pagination)
  - Query params : `?page=1&limit=10`
- `GET /api/posts/:id` - Détails d'un article
- `POST /api/posts` - Créer un article (protégé)
- `PUT /api/posts/:id` - Mettre à jour un article (protégé, auteur ou admin)
- `DELETE /api/posts/:id` - Supprimer un article (protégé, auteur ou admin)

### Commentaires

- `GET /api/posts/:postId/comments` - Liste des commentaires d'un article
- `POST /api/posts/:postId/comments` - Ajouter un commentaire (protégé)
- `DELETE /api/posts/:postId/comments/:commentId` - Supprimer un commentaire (protégé, auteur ou admin)

## 📝 Exemples d'utilisation

### Inscription

```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Connexion

```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Réponse :
```json
{
  "success": true,
  "message": "Connexion réussie",
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Créer un article (authentification requise)

```bash
POST http://localhost:3000/api/posts
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "Mon premier article",
  "content": "Contenu de mon article...",
  "tags": ["nodejs", "express", "mongodb"]
}
```

### Ajouter un commentaire

```bash
POST http://localhost:3000/api/posts/{postId}/comments
Authorization: Bearer {token}
Content-Type: application/json

{
  "text": "Excellent article !"
}
```

## 🔐 Sécurité

- Les mots de passe sont hachés avec bcrypt avant d'être stockés
- Les tokens JWT expirent après 7 jours
- Validation des entrées utilisateur pour prévenir les injections
- Vérification des autorisations (auteur/admin) pour les actions sensibles

## 🎯 Rôles Utilisateurs

- **user** : Utilisateur standard (défaut)
- **admin** : Administrateur avec tous les droits

## 🐛 Gestion des erreurs

L'API retourne des codes de statut HTTP appropriés :
- `200` : Succès
- `201` : Créé
- `400` : Requête invalide
- `401` : Non authentifié
- `403` : Accès refusé
- `404` : Non trouvé
- `500` : Erreur serveur

## 📄 Licence

ISC

## 👨‍💻 Développement

Pour utiliser nodemon en mode développement :

```bash
npm install -g nodemon
npm run dev
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou à soumettre une pull request.

