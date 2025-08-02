const Avancement = require('../models/avancement.model');

exports.listByGroupe = (req, res) => {
  const { groupe_id } = req.params;
  Avancement.listByGroupe(groupe_id, (err, rows) => {
    if (err) return res.status(500).json({ message: "Erreur listing avancements." });
    res.json(rows);
  });
};

// APRÈS
exports.create = (req, res) => {
  const { groupe_id, etape } = req.body;
  Avancement.create(groupe_id, etape, "En attente", (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur création étape." });
    res.status(201).json({ message: "Étape ajoutée !" });
  });
};


exports.update = (req, res) => {
  const { id } = req.params;
  const { statut, commentaire } = req.body;
  const date_avancement = (statut === 'Validée') ? new Date() : null;
  Avancement.update(id, statut, date_avancement, commentaire, (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur maj avancement." });
    res.json({ message: "Avancement mis à jour !" });
  });
};
