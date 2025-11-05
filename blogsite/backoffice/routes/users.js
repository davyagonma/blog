const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken, isAdmin } = require('../middlewares/auth');

router.get('/stats', authenticateToken, isAdmin, userController.getStats);
router.get('/', authenticateToken, isAdmin, userController.getAllUsers);
router.put('/:id', authenticateToken, isAdmin, userController.updateUser);
router.delete('/:id', authenticateToken, isAdmin, userController.deleteUser);

module.exports = router;

