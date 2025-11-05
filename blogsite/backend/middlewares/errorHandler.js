// Middleware pour gérer les erreurs globales
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Erreur de validation Mongoose
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = {
      statusCode: 400,
      message: message.join(', ')
    };
  }

  // Erreur de duplication Mongoose
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    error = {
      statusCode: 400,
      message: `Cette ${field} est déjà utilisée`
    };
  }

  // Erreur de cast ObjectId
  if (err.name === 'CastError') {
    error = {
      statusCode: 404,
      message: 'Ressource non trouvée'
    };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Erreur serveur'
  });
};

// Middleware pour les routes non trouvées
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route non trouvée'
  });
};

module.exports = {
  errorHandler,
  notFound
};

