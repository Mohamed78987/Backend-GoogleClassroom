const express = require('express');
const router = express.Router();
const groupeController = require('../controllers/groupe.controller');

router.post('/create', groupeController.create);
router.get('/list', groupeController.list);
router.post('/add-etudiant', groupeController.addEtudiant);
router.get('/:id/etudiants', groupeController.getEtudiants);
router.get('/all', groupeController.listAllGroupes);
router.post('/remove-etudiant', groupeController.removeEtudiant);
router.get('/classe/:classeId', groupeController.listByClasse);
router.delete('/:id', groupeController.delete);

module.exports = router;
