# 🚀 Guide d'Installation - Site de Blog Next.js

## Prérequis

- Node.js 18+ installé
- Backend API démarré (voir `/backend/README.md`)
- MongoDB en cours d'exécution

## 📦 Installation

### 1. Installer les dépendances

```bash
cd site
npm install
```

### 2. Configurer l'environnement

Le fichier `.env.local` existe déjà avec la configuration par défaut :

```env
API_URL=http://localhost:3000/api
```

Si votre backend tourne sur un autre port, modifiez cette URL.

### 3. Démarrer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur **http://localhost:3001**

## 🎯 Structure des Fichiers

```
site/
├── src/
│   ├── app/                    # Pages Next.js App Router
│   │   ├── layout.jsx         # Layout principal
│   │   ├── page.jsx           # Page d'accueil (liste articles)
│   │   ├── globals.css        # Styles globaux Tailwind
│   │   ├── login/             # Page de connexion
│   │   ├── register/          # Page d'inscription
│   │   ├── profile/           # Page de profil
│   │   └── posts/[id]/        # Page d'un article
│   ├── components/            # Composants réutilisables
│   │   ├── Header.jsx         # En-tête avec navigation
│   │   ├── PostCard.jsx       # Carte d'article
│   │   ├── Button.jsx         # Bouton réutilisable
│   │   ├── Input.jsx          # Input réutilisable
│   │   └── CommentsSection.jsx # Section commentaires
│   ├── contexts/              # Contextes React
│   │   └── AuthContext.jsx    # Contexte d'authentification
│   └── lib/                   # Utilitaires
│       ├── api.js             # Fonctions API
│       └── utils.js           # Fonctions utilitaires
├── package.json
├── tailwind.config.js         # Configuration Tailwind
├── next.config.js             # Configuration Next.js
└── README.md
```

## 🎨 Technologies Utilisées

### Core
- **Next.js 14** - Framework React avec App Router
- **React 18** - Bibliothèque UI
- **Tailwind CSS** - Framework CSS

### Features
- **Server-Side Rendering (SSR)** - Rendu côté serveur
- **Static Site Generation (SSG)** - Génération statique
- **App Router** - Nouveau système de routage Next.js
- **React Context** - Gestion d'état pour l'authentification

## 📄 Pages Disponibles

| Route | Description |
|-------|-------------|
| `/` | Page d'accueil - Liste des articles avec pagination |
| `/login` | Page de connexion |
| `/register` | Page d'inscription |
| `/profile` | Page de profil utilisateur (protégée) |
| `/posts/[id]` | Page de l'article avec commentaires |

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env.local` :

```env
API_URL=http://localhost:3000/api
```

### Personnalisation Tailwind

Modifiez `tailwind.config.js` pour changer les couleurs, les espacements, etc.

## 🚀 Commandes

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer la version de production
npm start

# Lint
npm run lint
```

## 📱 Fonctionnalités

### ✅ Page d'accueil
- Affichage des articles en grille
- Pagination automatique
- Barre de recherche en temps réel
- Design responsive

### ✅ Page Article
- Contenu complet de l'article
- Auteur et date
- Tags associés
- Section commentaires
- Bouton pour poster un commentaire (si connecté)

### ✅ Authentification
- Page de connexion avec email/mot de passe
- Page d'inscription complète
- Gestion de session avec localStorage
- Redirection automatique

### ✅ Page Profil
- Affichage des informations utilisateur
- Email, username, rôle
- Bouton de déconnexion

## 🎯 Utilisation de l'API

Les appels API sont faits dans `src/lib/api.js` :

- `fetchPosts()` - Récupérer les articles
- `fetchPost(id)` - Récupérer un article
- `fetchComments(postId)` - Récupérer les commentaires
- `createComment(postId, data)` - Créer un commentaire
- `login(credentials)` - Connexion
- `register(userData)` - Inscription

## 🔐 Authentification

L'authentification utilise React Context (`AuthContext`).

Le token JWT est stocké dans `localStorage` et automatiquement envoyé avec chaque requête API.

## 🎨 Personnalisation

### Changer les couleurs

Modifiez `tailwind.config.js` :

```js
theme: {
  extend: {
    colors: {
      primary: {
        500: '#votre-couleur',
        // ...
      }
    }
  }
}
```

### Changer le logo

Remplacez le texte "Mon Blog" dans `src/components/Header.jsx`

### Ajouter des pages

Créez de nouveaux dossiers dans `src/app/`

## 🐛 Problèmes Courants

### Erreur: "Cannot connect to API"

1. Vérifiez que le backend est démarré
2. Vérifiez l'URL dans `.env.local`
3. Vérifiez que CORS est configuré dans le backend

### Erreur: "Module not found"

```bash
npm install
```

### Le style ne s'applique pas

Vérifiez que Tailwind est bien configuré dans `tailwind.config.js`

## ✨ Prêt à l'emploi

Le site est maintenant prêt ! Assurez-vous que :
1. Le backend tourne sur le port 3000
2. MongoDB est démarré
3. Les dépendances sont installées

Puis lancez `npm run dev` et accédez à http://localhost:3001

Bon développement ! 🚀




