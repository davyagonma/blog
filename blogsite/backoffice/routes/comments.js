const express = require('express');
const router = express.Router({ mergeParams: true });
const commentController = require('../controllers/commentController');
const { authenticateToken, isAdmin } = require('../middlewares/auth');

router.get('/', commentController.getComments);
router.post('/', authenticateToken, commentController.createComment);
router.delete('/:commentId', authenticateToken, commentController.deleteComment);

module.exports = router;

