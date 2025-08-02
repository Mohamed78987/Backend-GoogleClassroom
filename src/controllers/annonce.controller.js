const Annonce = require('../models/annonce.model');

exports.create = (req, res) => {
  const { classe_id, professeur_id, titre, contenu, lien } = req.body;
  let fichier = null;
  if (req.file) {
    fichier = req.file.filename;
  }
  Annonce.create(classe_id, professeur_id, titre, contenu, fichier, lien, (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur création annonce." });
    res.status(201).json({ message: "Annonce publiée !" });
  });
};

exports.listByClasse = (req, res) => {
  const { classe_id } = req.params;
  Annonce.listByClasse(classe_id, (err, annonces) => {
    if (err) return res.status(500).json({ message: "Erreur." });
    res.status(200).json(annonces);
  });
};
