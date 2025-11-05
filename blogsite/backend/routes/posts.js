const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const postController = require('../controllers/postController');
const { authenticateToken } = require('../middlewares/auth');

// Validation pour créer/mettre à jour un article
const postValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Le titre est requis')
    .isLength({ max: 200 })
    .withMessage('Le titre ne peut pas dépasser 200 caractères'),
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Le contenu est requis')
];

// Routes
router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.post('/', authenticateToken, postValidation, postController.createPost);
router.put('/:id', authenticateToken, postValidation, postController.updatePost);
router.delete('/:id', authenticateToken, postController.deletePost);

module.exports = router;

