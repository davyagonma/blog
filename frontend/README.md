# Backoffice Blog - Frontend

Application React de gestion et d'administration pour le blog.

## 🚀 Technologies

- **React 18** - Framework UI
- **Vite** - Build tool rapide
- **Material-UI** - Composants UI
- **Redux Toolkit** - Gestion d'état
- **React Router** - Navigation
- **Axios** - Requêtes HTTP

## 📦 Installation

```bash
cd frontend
npm install
```

## 🎯 Démarrage

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🔐 Connexion

- Vous devez avoir un compte administrateur dans la base de données
- Seuls les utilisateurs avec `role: 'admin'` peuvent accéder au backoffice

### Créer un admin manuellement

Via MongoDB CLI :

```javascript
db.users.insertOne({
  username: "admin",
  email: "admin@example.com",
  password: "$2a$10$...", // Hash bcrypt de "password123"
  role: "admin"
})
```

Ou via l'API backend :

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"password123"}'
```

Puis modifier le rôle en admin via MongoDB.

## 📁 Structure

```
frontend/
├── src/
│   ├── components/       # Composants réutilisables
│   │   └── Layout.jsx   # Layout avec sidebar
│   ├── pages/           # Pages de l'application
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Posts.jsx
│   │   ├── PostForm.jsx
│   │   ├── Users.jsx
│   │   └── Comments.jsx
│   ├── store/           # Redux Store
│   │   ├── store.js
│   │   └── slices/      # Redux slices
│   ├── services/        # Services API
│   │   └── api.js
│   ├── config/          # Configuration
│   │   └── api.js
│   ├── App.jsx          # Routeur principal
│   └── main.jsx         # Point d'entrée
├── package.json
└── vite.config.js
```

## 🎯 Fonctionnalités

### ✅ Authentification
- Page de connexion sécurisée
- Vérification du rôle admin
- Gestion du token JWT

### 📊 Dashboard
- Statistiques globales
- Nombre d'articles, utilisateurs, commentaires

### 📰 Gestion des Articles
- Liste avec tableaux
- Création et modification
- Suppression avec confirmation
- Gestion des tags

### 👥 Gestion des Utilisateurs
- Liste de tous les utilisateurs
- Modification du rôle
- Suppression

### 💬 Gestion des Commentaires
- Vue de tous les commentaires
- Suppression avec confirmation

## 🌐 Routes

- `/login` - Connexion
- `/dashboard` - Tableau de bord
- `/posts` - Liste des articles
- `/posts/new` - Nouvel article
- `/posts/edit/:id` - Modifier un article
- `/users` - Gestion des utilisateurs
- `/comments` - Gestion des commentaires

## 🔧 Configuration

Le fichier `.env` contient :

```
VITE_API_URL=http://localhost:3000/api
```

Modifiez selon votre configuration backend.

## 🛠️ Build de production

```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/`

## 📝 Notes

- Assurez-vous que le backend est démarré sur le port 3000
- Les tokens sont stockés dans localStorage
- L'application est responsive




