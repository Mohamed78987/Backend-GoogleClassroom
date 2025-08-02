const db = require('../config/db.config');

exports.corrigerTravail = (req, res) => {
  const { id, commentaire_correction } = req.body;
  let fichier_correction = null;
  if (req.file) {
    fichier_correction = req.file.filename;
  }
  db.query(
    "UPDATE travaux SET fichier_correction = ?, commentaire_correction = ?, date_correction = NOW() WHERE id = ?",
    [fichier_correction, commentaire_correction, id],
    (err, result) => {
      if (err) {
        console.error("Erreur correction:", err);
        return res.status(500).json({ message: "Erreur correction." });
      }
      res.json({ message: "Correction enregistrée !" });
    }
  );
};

exports.travauxDuGroupe = (req, res) => {
  const groupeId = req.params.groupe_id;
  db.query(
    "SELECT * FROM travaux WHERE groupe_id = ? ORDER BY date_soumission DESC",
    [groupeId],
    (err, results) => {
      if (err) {
        console.error("Erreur listing travaux:", err);
        return res.status(500).json({ message: "Erreur listing travaux." });
      }
      res.json(results);
    }
  );
};
// Soumettre un travail de groupe
exports.soumettreTravail = (req, res) => {
  const { groupe_id, titre, description } = req.body;
  const fichier = req.file ? req.file.filename : null;

  if (!groupe_id || !titre || !fichier) {
    return res.status(400).json({ message: "Tous les champs sont requis." });
  }

  // Adapte le nom de ta table si besoin
  db.query(
    "INSERT INTO travaux (groupe_id, titre, description, fichier, date_soumission) VALUES (?, ?, ?, ?, NOW())",
    [groupe_id, titre, description, fichier],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Erreur lors de la soumission du travail." });
      res.status(201).json({ message: "Travail soumis avec succès !" });
    }
  );
};