const express = require('express');
const router = express.Router();
const userController = require('../controllers/user-controller');

router.post('/users', userController.createUser);
router.get('/users', userController.getAllUsers);
router.put('/users/:id', userController.updateUser);
router.patch('/users/:id/deactivate', userController.deactivateUser);

module.exports = router;