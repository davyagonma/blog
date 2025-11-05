const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware pour vérifier l'authentification JWT
const authenticateToken = async (req, res, next) => {
  try {
    // Récupérer le token depuis l'en-tête Authorization
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Accès refusé. Token manquant.' 
      });
    }

    // Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Récupérer l'utilisateur depuis la base de données
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Utilisateur non trouvé.' 
      });
    }

    // Ajouter les informations de l'utilisateur à la requête
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        success: false, 
        message: 'Token expiré.' 
      });
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        success: false, 
        message: 'Token invalide.' 
      });
    }

    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de l\'authentification.' 
    });
  }
};

// Middleware pour vérifier si l'utilisateur est admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ 
      success: false, 
      message: 'Accès refusé. Droits administrateur requis.' 
    });
  }
  next();
};

// Middleware pour vérifier si l'utilisateur est l'auteur ou un admin
const isAuthorOrAdmin = async (req, res, next) => {
  try {
    // Récupérer l'ID de la ressource (post ou comment)
    const resourceId = req.params.id || req.params.postId || req.params.commentId;
    
    // Les détails de la ressource seront ajoutés dans les controllers
    next();
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Erreur lors de la vérification des droits.' 
    });
  }
};

module.exports = {
  authenticateToken,
  isAdmin,
  isAuthorOrAdmin
};

