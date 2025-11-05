# Guide d'installation et de démarrage

## Prérequis

- Node.js (version 14 ou supérieure) - [Télécharger](https://nodejs.org/)
- MongoDB - [Télécharger](https://www.mongodb.com/try/download/community)
- npm ou yarn

## Installation rapide

### 1. Vérifier l'installation de Node.js

```bash
node -v
npm -v
```

### 2. Installer les dépendances

Les dépendances sont déjà installées, mais si vous clônez le projet sur une autre machine :

```bash
npm install
```

### 3. Configuration MongoDB

#### Option A : MongoDB local

Démarrez MongoDB si ce n'est pas déjà fait :

```bash
# Sur Linux
sudo systemctl start mongod

# Sur macOS (si installé via Homebrew)
brew services start mongodb-community

# Vérifier que MongoDB fonctionne
mongo --version
```

#### Option B : MongoDB Atlas (Cloud)

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créez un cluster gratuit
3. Obtenez la chaîne de connexion
4. Mettez à jour `MONGO_URI` dans le fichier `.env`

### 4. Configuration des variables d'environnement

Créez un fichier `.env` à la racine du projet :

```bash
cp .env.example .env
```

Éditez le fichier `.env` :

```env
MONGO_URI=mongodb://localhost:27017/blog
JWT_SECRET=votre-clé-secrète-très-longue-et-aléatoire
PORT=3000
```

⚠️ **Important** : Changez `JWT_SECRET` par une clé aléatoire longue en production !

### 5. Démarrer le serveur

```bash
# Mode développement (avec rechargement automatique)
npm run dev

# Mode production
npm start
```

Vous devriez voir :

```
✅ Connexion à MongoDB réussie
🚀 Serveur démarré sur le port 3000
📍 API disponible sur http://localhost:3000/api
```

## Test de l'API

### Test rapide avec le script

```bash
./test-api.sh
```

### Test manuel avec curl

```bash
# Vérifier que le serveur répond
curl http://localhost:3000/api

# Inscription
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"test123"}'

# Connexion
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### Test avec Postman

1. Importez la collection (créez-la manuellement)
2. Remplacez `VOTRE_TOKEN` par le token reçu lors de la connexion
3. Testez chaque endpoint

## Résolution des problèmes

### Erreur : "Connexion à MongoDB échouée"

**Solutions :**
1. Vérifiez que MongoDB est en cours d'exécution : `sudo systemctl status mongod`
2. Vérifiez la chaîne de connexion dans `.env`
3. Testez la connexion : `mongo mongodb://localhost:27017/blog`

### Erreur : "Port déjà utilisé"

```bash
# Tuer le processus sur le port 3000
lsof -ti:3000 | xargs kill -9

# Ou changez le port dans .env
PORT=3001
```

### Erreur : "Module not found"

```bash
# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

### Erreur : "JWT_SECRET manquant"

Assurez-vous que le fichier `.env` existe et contient `JWT_SECRET`.

## Structure des fichiers

```
blog-backend/
├── controllers/        # Logique métier
├── middlewares/       # Middlewares Express
├── models/            # Modèles Mongoose
├── routes/            # Routes API
├── .env               # Variables d'environnement (à créer)
├── .env.example       # Exemple de configuration
├── server.js          # Point d'entrée
└── README.md          # Documentation principale
```

## Prochaines étapes

1. ✅ Serveur démarré
2. ✅ Base de données connectée
3. ✅ API fonctionnelle

Consultez :
- `README.md` : Documentation complète de l'API
- `API_EXAMPLES.md` : Exemples d'utilisation détaillés
- Tests avec Postman ou curl

## Commandes utiles

```bash
# Démarrer en développement
npm run dev

# Démarrer en production
npm start

# Tester l'API
./test-api.sh

# Vérifier les logs MongoDB
tail -f /var/log/mongodb/mongod.log

# Accéder à MongoDB CLI
mongo mongodb://localhost:27017/blog
```

## Accéder à la base de données

```bash
# Avec MongoDB CLI
mongo mongodb://localhost:27017/blog

# Dans le CLI MongoDB
> show collections
> db.users.find()
> db.posts.find()
> db.comments.find()
```

## Support

Pour toute question ou problème :
1. Vérifiez les logs du serveur
2. Vérifiez les logs MongoDB
3. Consultez la documentation officielle de MongoDB et Express.js

