# 📝 Instructions Complètes - Site de Blog

## 📦 Architecture Complète

Votre projet est maintenant composé de 3 parties :

1. **Backend** (`backend/`) - API REST Node.js/Express/MongoDB
2. **Backoffice Admin** (`frontend/`) - Interface admin React/Vite/Material-UI
3. **Site Public** (`site/`) - Frontend Next.js/Tailwind pour les visiteurs

## 🚀 Démarrage Rapide

### Étape 1 : Démarrer le Backend

```bash
cd backend
npm install
npm start
```

Le backend sera accessible sur `http://localhost:3000`

### Étape 2 : Créer un compte Admin

Ouvrez MongoDB shell :

```bash
mongosh blog
```

Puis exécutez :

```javascript
db.users.insertOne({
  username: "admin",
  email: "admin@example.com",
  password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi",
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Identifiants :**
- Email : admin@example.com
- Mot de passe : admin123

### Étape 3 : Démarrer le Backoffice Admin

```bash
cd frontend
npm install
npm run dev
```

Accédez à `http://localhost:5173` et connectez-vous avec les identifiants admin.

### Étape 4 : Démarrer le Site Public

```bash
cd site
npm install
npm run dev
```

Accédez à `http://localhost:3001`

## 🎯 Utilisation

### Backoffice Admin (localhost:5173)

- Gérer les articles (créer, modifier, supprimer)
- Gérer les utilisateurs et leurs rôles
- Modérer les commentaires
- Voir les statistiques

### Site Public (localhost:3001)

- Consulter les articles
- Rechercher des articles
- S'inscrire et se connecter
- Commenter les articles

## 📂 Structure

```
.
├── backend/          # API REST
├── frontend/         # Backoffice Admin (React)
└── site/             # Site Public (Next.js)
```

## 🔗 URLs

- **Backend API** : http://localhost:3000/api
- **Backoffice Admin** : http://localhost:5173
- **Site Public** : http://localhost:3001

## 📝 Notes

- Le backend doit être démarré en premier
- Les trois applications peuvent tourner simultanément
- Le même backend sert les deux frontends

## ✨ Fonctionnalités Complètes

### Backend
- ✅ CRUD Articles
- ✅ CRUD Utilisateurs
- ✅ CRUD Commentaires
- ✅ Authentification JWT
- ✅ Statistiques

### Backoffice Admin
- ✅ Dashboard avec statistiques
- ✅ Gestion complète des articles
- ✅ Gestion des utilisateurs et rôles
- ✅ Modération des commentaires

### Site Public
- ✅ Liste des articles avec pagination
- ✅ Recherche d'articles
- ✅ Page de l'article détaillée
- ✅ Système de commentaires
- ✅ Authentification (inscription/connexion)
- ✅ Page de profil

## 🎉 Tout est prêt !

Vous avez maintenant un système de blog complet avec :
- Backend API robuste
- Interface d'administration moderne
- Site public responsive et performant

Bon développement ! 🚀




