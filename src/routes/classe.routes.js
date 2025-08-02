const express = require('express');
const router = express.Router();
const classeController = require('../controllers/classe.controller');

// Création et gestion des classes
router.post('/create', classeController.create);
router.post('/join', classeController.addEtudiantByCode);
router.get('/professeur/:professeur_id', classeController.getByProfesseur);
router.get('/etudiant/:etudiant_id', classeController.getForEtudiant);

// Liste des membres d'une classe (étudiants + coordinateur)
router.get('/:id/etudiants', classeController.getEtudiantsOfClasse);
router.get('/:id', classeController.getOne);

module.exports = router;
