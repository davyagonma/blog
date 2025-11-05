# Blog - Backend + Backoffice

Application complète de blog avec backend Node.js/Express/MongoDB et backoffice React.

## 📁 Structure du projet

```
.
├── backend/          # API REST Node.js/Express
└── frontend/         # Application React Admin

```

## 🚀 Démarrage rapide

### 1. Backend

```bash
cd backend
npm install
# Créer un fichier .env avec les variables (voir .env.example)
npm start
```

Le backend est disponible sur `http://localhost:3000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Le frontend est disponible sur `http://localhost:5173`

## 🔐 Configuration

### Backend (.env)

```env
MONGO_URI=mongodb://localhost:27017/blog
JWT_SECRET=your-secret-key
PORT=3000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000/api
```

## 👨‍💻 Créer un compte admin

### Option 1 : Via MongoDB

```javascript
use blog
db.users.insertOne({
  username: "admin",
  email: "admin@example.com",
  password: "$2a$10$YourBcryptHash", // Hash de "password123"
  role: "admin"
})
```

### Option 2 : Via l'API puis modification manuelle

1. Créer un utilisateur via l'API
2. Modifier le rôle en admin via MongoDB

## 📚 Documentation

- **Backend API** : Routes disponibles dans `/api`
- **Frontend Admin** : Interface d'administration complète

## 🎯 Fonctionnalités

### Backend
- ✅ Authentification JWT
- ✅ CRUD Articles
- ✅ CRUD Commentaires  
- ✅ CRUD Utilisateurs
- ✅ Gestion des statistiques

### Frontend
- ✅ Tableau de bord avec statistiques
- ✅ Gestion des articles (liste, création, édition, suppression)
- ✅ Gestion des utilisateurs et des rôles
- ✅ Modération des commentaires
- ✅ Interface responsive avec Material-UI

## 🛠️ Technologies

**Backend :**
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt

**Frontend :**
- React 18
- Vite
- Material-UI
- Redux Toolkit
- React Router
- Axios

## 📝 License

ISC
