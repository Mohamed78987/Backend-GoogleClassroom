const express = require('express');
const router = express.Router();
const multer = require('multer');
const tacheController = require('../controllers/tache.controller');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

router.post('/create', upload.single('fichier'), tacheController.create);
router.get('/classe/:classe_id', tacheController.listByClasse);

module.exports = router;
