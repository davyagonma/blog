const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticateToken, isAdmin } = require('../middlewares/auth');

// Route pour obtenir tous les commentaires (admin)
router.get('/', authenticateToken, isAdmin, commentController.getAllComments);

module.exports = router;

