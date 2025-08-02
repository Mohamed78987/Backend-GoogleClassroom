const Tache = require('../models/tache.model');

exports.create = (req, res) => {
  const { classe_id, professeur_id, titre, consigne, deadline } = req.body;
  let fichier = null;
  if (req.file) fichier = req.file.filename;
  Tache.create(classe_id, professeur_id, titre, consigne, deadline, fichier, (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur création tâche." });
    res.status(201).json({ message: "Tâche créée !" });
  });
};

exports.listByClasse = (req, res) => {
  const { classe_id } = req.params;
  Tache.listByClasse(classe_id, (err, taches) => {
    if (err) return res.status(500).json({ message: "Erreur." });
    res.status(200).json(taches);
  });
};
