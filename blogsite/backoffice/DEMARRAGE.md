# 🚀 Guide de Démarrage Rapide

## 1. Installation des dépendances

```bash
cd backend
npm install
```

## 2. Configuration

Assurez-vous que le fichier `.env` existe :

```env
MONGO_URI=mongodb://localhost:27017/blog
JWT_SECRET=my-super-secret-jwt-key-for-development-only
PORT=3000
```

## 3. Démarrer MongoDB

```bash
# Linux
sudo systemctl start mongod

# MacOS (Homebrew)
brew services start mongodb-community

# Vérifier
mongo --version
```

## 4. Créer le compte administrateur

```bash
node createAdmin.js
```

Cela créera un compte admin avec :
- **Email** : admin@example.com
- **Mot de passe** : admin123
- **Rôle** : admin

## 5. Démarrer le serveur

```bash
npm start
```

Le serveur sera accessible sur `http://localhost:3000`

## 6. Tester l'API

```bash
# Se connecter
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

## 🎯 Démarrage du Frontend

Dans un nouveau terminal :

```bash
cd frontend
npm install
npm run dev
```

Puis connectez-vous avec :
- Email: admin@example.com
- Mot de passe: admin123

## ⚠️ Sécurité

Après votre première connexion, **changez le mot de passe** par un mot de passe sécurisé !

