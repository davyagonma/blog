# Blog Site - Frontend Next.js

Application frontend pour le blog utilisant Next.js 14 (App Router), Tailwind CSS et Server-Side Rendering.

## 🚀 Technologies

- **Next.js 14** - Framework React avec App Router
- **Tailwind CSS** - Framework CSS utility-first
- **Server-Side Rendering (SSR)** - Pages avec données à jour
- **Static Site Generation (SSG)** - Performance optimale

## 📦 Installation

```bash
cd site
npm install
```

## ⚙️ Configuration

1. Créez un fichier `.env.local` à la racine du projet `site/`:

```bash
cp .env.local.example .env.local
```

2. Éditez `.env.local` et configurez l'URL de votre API backend:

```env
API_URL=http://localhost:3000/api
```

## 🎯 Démarrage

### Mode développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3001`

### Build de production

```bash
npm run build
npm start
```

## 📁 Structure du Projet

```
site/
├── src/
│   ├── app/              # Pages Next.js (App Router)
│   │   ├── page.jsx      # Page d'accueil
│   │   ├── login/        # Page de connexion
│   │   ├── register/     # Page d'inscription
│   │   ├── profile/      # Page de profil
│   │   └── posts/[id]/  # Page de l'article
│   ├── components/       # Composants réutilisables
│   │   ├── Header.jsx
│   │   ├── PostCard.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   └── CommentsSection.jsx
│   ├── contexts/         # Contextes React
│   │   └── AuthContext.jsx
│   └── lib/             # Utilitaires et API
│       ├── api.js
│       └── utils.js
├── package.json
├── tailwind.config.js
└── next.config.js
```

## 🎨 Fonctionnalités

### ✅ Page d'accueil
- Liste des derniers articles avec pagination
- Recherche d'articles par titre ou tags
- Design responsive

### ✅ Page Article
- Affichage du contenu complet
- Tags associés
- Section commentaires
- Possibilité de poster un commentaire (connexion requise)

### ✅ Authentification
- Page de connexion
- Page d'inscription
- Gestion de session avec localStorage
- Protection des routes privées

### ✅ Page Profil
- Affichage des informations utilisateur
- Rôle et permissions
- Bouton de déconnexion

## 🎯 Routes

- `/` - Page d'accueil (liste des articles)
- `/login` - Connexion
- `/register` - Inscription
- `/profile` - Profil utilisateur (protégé)
- `/posts/[id]` - Page de l'article

## 🔧 Backend requis

Cette application nécessite que le backend soit démarré et accessible.

URL du backend par défaut : `http://localhost:3000/api`

Endpoints utilisés :
- `GET /posts` - Liste des articles
- `GET /posts/:id` - Détails d'un article
- `GET /posts/:id/comments` - Commentaires d'un article
- `POST /posts/:id/comments` - Créer un commentaire
- `POST /auth/login` - Connexion
- `POST /auth/register` - Inscription

## 🎨 Personnalisation

### Thème Tailwind

Modifiez `tailwind.config.js` pour personnaliser les couleurs, espacements, etc.

### Images

Ajoutez vos images dans le dossier `public/`

## 📝 Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|--------|
| `API_URL` | URL de l'API backend | `http://localhost:3000/api` |

## 🚀 Déploiement

### Vercel (recommandé)

```bash
npm install -g vercel
vercel
```

### Build statique

```bash
npm run build
```

Les fichiers de production seront dans `out/`

## 💡 Notes

- Assurez-vous que le backend est démarré avant de lancer le frontend
- Le token JWT est stocké dans localStorage
- Les pages utilisent SSR pour des performances optimales
- Le design est entièrement responsive

## 🐛 Dépannage

### Erreur : "Cannot connect to API"

Vérifiez que :
1. Le backend est démarré
2. L'URL dans `.env.local` est correcte
3. CORS est configuré dans le backend

### Erreur : "Module not found"

```bash
npm install
```

### Le style ne s'applique pas

Vérifiez que Tailwind est bien configuré dans `tailwind.config.js`

## 📄 License

ISC




