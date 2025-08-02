const express = require('express');
const router = express.Router();
const avancementController = require('../controllers/avancement.controller');

router.get('/groupe/:groupe_id', avancementController.listByGroupe);
router.post('/create', avancementController.create);
router.put('/update/:id', avancementController.update);

module.exports = router;
