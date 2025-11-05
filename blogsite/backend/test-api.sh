#!/bin/bash

# Script de test de l'API Blog
# Ce script teste les principales fonctionnalités de l'API

echo "🧪 Test de l'API Blog"
echo "===================="
echo ""

BASE_URL="http://localhost:3000"

# Couleurs pour l'affichage
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Test 1: Vérifier que le serveur répond
echo "📡 Test 1: Vérifier que le serveur répond..."
SERVER_CHECK=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/api)
if [ $SERVER_CHECK -eq 200 ]; then
    echo -e "${GREEN}✓ Serveur opérationnel${NC}"
else
    echo -e "${RED}✗ Serveur ne répond pas (HTTP $SERVER_CHECK)${NC}"
    echo "Vérifiez que le serveur est démarré avec 'npm start' ou 'npm run dev'"
    exit 1
fi
echo ""

# Test 2: Inscription
echo "📝 Test 2: Inscription d'un nouvel utilisateur..."
REGISTER_RESPONSE=$(curl -s -X POST $BASE_URL/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser_'$(date +%s)'",
    "email": "test_'$(date +%s)'@example.com",
    "password": "testpass123"
  }')
echo $REGISTER_RESPONSE | grep -q "success" && echo -e "${GREEN}✓ Inscription réussie${NC}" || echo -e "${RED}✗ Échec de l'inscription${NC}"
echo ""

# Test 3: Récupération des articles
echo "📰 Test 3: Récupérer tous les articles..."
POSTS_RESPONSE=$(curl -s $BASE_URL/api/posts)
echo $POSTS_RESPONSE | grep -q "success" && echo -e "${GREEN}✓ Articles récupérés${NC}" || echo -e "${RED}✗ Échec de la récupération${NC}"
echo ""

echo "✅ Tests de base terminés"
echo ""
echo "Pour tester les fonctionnalités complètes, utilisez un client HTTP comme:"
echo "  - curl (ligne de commande)"
echo "  - Postman (interface graphique)"
echo "  - HTTPie"
echo ""
echo "Consultez API_EXAMPLES.md pour plus d'exemples détaillés."

