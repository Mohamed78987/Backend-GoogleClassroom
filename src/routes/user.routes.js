const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

router.get('/etudiants', userController.listEtudiants);

module.exports = router;
