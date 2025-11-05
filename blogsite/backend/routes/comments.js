const express = require('express');
const router = express.Router({ mergeParams: true });
const { body } = require('express-validator');
const commentController = require('../controllers/commentController');
const { authenticateToken } = require('../middlewares/auth');

// Validation pour créer un commentaire
const commentValidation = [
  body('text')
    .trim()
    .notEmpty()
    .withMessage('Le texte du commentaire est requis')
    .isLength({ max: 1000 })
    .withMessage('Le commentaire ne peut pas dépasser 1000 caractères')
];

// Routes
router.get('/', commentController.getCommentsByPost);
router.post('/', authenticateToken, commentValidation, commentController.createComment);
router.delete('/:commentId', authenticateToken, commentController.deleteComment);

module.exports = router;

