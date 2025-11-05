# Exemples d'utilisation de l'API

Ce document contient des exemples de requêtes HTTP pour tester toutes les fonctionnalités de l'API.

## Configuration

Base URL : `http://localhost:3000`

## 1. Authentification

### 1.1 Inscription

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Utilisateur créé avec succès",
  "data": {
    "user": {
      "_id": "...",
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "...",
      "updatedAt": "..."
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 1.2 Connexion

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Connexion réussie",
  "data": {
    "user": {...},
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 1.3 Obtenir les informations de l'utilisateur connecté

```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

## 2. Articles

### 2.1 Récupérer tous les articles

```bash
# Sans pagination
curl -X GET http://localhost:3000/api/posts

# Avec pagination (page 1, 10 articles par page)
curl -X GET "http://localhost:3000/api/posts?page=1&limit=10"
```

**Réponse attendue :**
```json
{
  "success": true,
  "data": {
    "posts": [...],
    "pagination": {
      "total": 0,
      "page": 1,
      "limit": 10,
      "pages": 0
    }
  }
}
```

### 2.2 Récupérer un article par ID

```bash
curl -X GET http://localhost:3000/api/posts/ARTICLE_ID
```

### 2.3 Créer un article (authentification requise)

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -d '{
    "title": "Mon premier article",
    "content": "Contenu de mon premier article. Il est très intéressant.",
    "tags": ["nodejs", "express", "mongodb"]
  }'
```

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Article créé avec succès",
  "data": {
    "_id": "...",
    "title": "Mon premier article",
    "content": "Contenu de mon premier article...",
    "tags": ["nodejs", "express", "mongodb"],
    "author": {...},
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### 2.4 Mettre à jour un article (authentification requise, auteur ou admin)

```bash
curl -X PUT http://localhost:3000/api/posts/ARTICLE_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -d '{
    "title": "Titre modifié",
    "content": "Contenu modifié",
    "tags": ["updated"]
  }'
```

### 2.5 Supprimer un article (authentification requise, auteur ou admin)

```bash
curl -X DELETE http://localhost:3000/api/posts/ARTICLE_ID \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Article supprimé avec succès"
}
```

## 3. Commentaires

### 3.1 Récupérer tous les commentaires d'un article

```bash
curl -X GET http://localhost:3000/api/posts/POST_ID/comments
```

**Réponse attendue :**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "text": "Excellent article !",
      "author": {...},
      "post": "...",
      "createdAt": "..."
    }
  ]
}
```

### 3.2 Ajouter un commentaire (authentification requise)

```bash
curl -X POST http://localhost:3000/api/posts/POST_ID/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -d '{
    "text": "Excellent article, merci pour ce partage !"
  }'
```

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Commentaire ajouté avec succès",
  "data": {
    "_id": "...",
    "text": "Excellent article, merci pour ce partage !",
    "author": {...},
    "post": "...",
    "createdAt": "..."
  }
}
```

### 3.3 Supprimer un commentaire (authentification requise, auteur ou admin)

```bash
curl -X DELETE http://localhost:3000/api/posts/POST_ID/comments/COMMENT_ID \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

## 4. Erreurs communes

### 4.1 Erreur 401 - Non authentifié

**Cause :** Token manquant ou invalide

**Solution :** Assurez-vous d'inclure le header `Authorization: Bearer TOKEN`

### 4.2 Erreur 403 - Accès refusé

**Cause :** Vous n'êtes pas l'auteur de la ressource ou vous n'êtes pas admin

**Solution :** Seul l'auteur ou un admin peut modifier/supprimer

### 4.3 Erreur 404 - Non trouvé

**Cause :** La ressource (article, commentaire, utilisateur) n'existe pas

**Solution :** Vérifiez que l'ID est correct

### 4.4 Erreur 400 - Requête invalide

**Cause :** Données manquantes ou invalides

**Solution :** Vérifiez les champs requis et leur format

## 5. Utilisation avec des outils de test

### Postman

1. Créez une collection "Blog API"
2. Importez ces exemples comme requêtes
3. Pour les routes protégées, ajoutez le token dans l'onglet "Authorization" (Type: Bearer Token)

### HTTPie

```bash
# Inscription
http POST localhost:3000/api/auth/register username=john email=john@example.com password=password123

# Connexion
http POST localhost:3000/api/auth/login email=john@example.com password=password123

# Créer un article
http POST localhost:3000/api/posts "Authorization:Bearer TOKEN" title="Mon article" content="Contenu"
```

### Python (requests)

```python
import requests

# Inscription
response = requests.post('http://localhost:3000/api/auth/register', json={
    'username': 'john_doe',
    'email': 'john@example.com',
    'password': 'password123'
})

data = response.json()
token = data['data']['token']

# Créer un article
headers = {'Authorization': f'Bearer {token}'}
response = requests.post('http://localhost:3000/api/posts', headers=headers, json={
    'title': 'Mon article',
    'content': 'Contenu'
})
```

### JavaScript (fetch)

```javascript
// Inscription
const registerResponse = await fetch('http://localhost:3000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'john_doe',
    email: 'john@example.com',
    password: 'password123'
  })
});

const { data } = await registerResponse.json();
const token = data.token;

// Créer un article
const postResponse = await fetch('http://localhost:3000/api/posts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    title: 'Mon article',
    content: 'Contenu'
  })
});
```

