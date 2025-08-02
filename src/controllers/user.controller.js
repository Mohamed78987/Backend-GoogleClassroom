const db = require('../config/db.config');

exports.listEtudiants = (req, res) => {
  db.query("SELECT id, nom, prenom FROM users WHERE role = 'etudiant'", (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur serveur." });
    res.status(200).json(result);
  });
};
