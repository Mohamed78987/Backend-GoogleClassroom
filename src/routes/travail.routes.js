const express = require('express');
const router = express.Router();
const multer = require('multer');
const travailController = require('../controllers/travail.controller');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

// Route pour la correction
router.post('/corriger', upload.single('fichier_correction'), travailController.corrigerTravail);

// Route pour la soumission de travail (à AJOUTER)
router.post('/soumettre', upload.single('fichier'), travailController.soumettreTravail);

// Route pour lister les travaux d'un groupe
router.get('/groupe/:groupe_id', travailController.travauxDuGroupe);

module.exports = router;