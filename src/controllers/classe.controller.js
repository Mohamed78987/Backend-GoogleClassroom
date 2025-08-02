const Classe = require('../models/classe.model');
const db = require('../config/db.config');

exports.create = (req, res) => {
  const { nom, code, professeur_id } = req.body;
  Classe.create(nom, code, professeur_id, (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur création classe." });
    res.status(201).json({ message: "Classe créée !" });
  });
};

exports.addEtudiantByCode = (req, res) => {
  const { code, etudiant_id } = req.body;
  Classe.addEtudiantByCode(code, etudiant_id, (err, result) => {
    if (err) return res.status(400).json({ message: err.message || "Erreur inscription classe." });
    res.status(201).json({ message: "Inscription à la classe réussie !" });
  });
};

exports.getByProfesseur = (req, res) => {
  Classe.getByProfesseur(req.params.professeur_id, (err, classes) => {
    if (err) return res.status(500).json({ message: "Erreur." });
    res.status(200).json(classes);
  });
};

exports.getForEtudiant = (req, res) => {
  Classe.getForEtudiant(req.params.etudiant_id, (err, classes) => {
    if (err) return res.status(500).json({ message: "Erreur." });
    res.status(200).json(classes);
  });
};

/**
 * Affiche les membres d'une classe avec leur rôle (coordinateur ou étudiant)
 * Route à utiliser côté frontend : /api/classes/:id/etudiants
 */
exports.getEtudiantsOfClasse = (req, res) => {
  const classeId = req.params.id;
  db.query(`
    SELECT 
      u.id, u.nom, u.prenom, u.email,
      CASE
        WHEN EXISTS (
          SELECT 1 FROM groupes g
          WHERE g.id_classe = ? AND g.coordinateur_id = u.id
        )
        THEN 'coordinateur'
        ELSE 'etudiant'
      END AS role
    FROM classes_etudiants ce
    JOIN users u ON ce.etudiant_id = u.id
    WHERE ce.classe_id = ?
    GROUP BY u.id
  `, [classeId, classeId], (err, rows) => {
    if (err) return res.status(500).json({ message: "Erreur serveur" });
    res.json(rows);
  });
};

// Retourne les infos d'une classe (nom, code, etc.)
exports.getOne = (req, res) => {
  const classeId = req.params.id;
  db.query(
    "SELECT * FROM classes WHERE id = ?",
    [classeId],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Erreur serveur." });
      if (results.length === 0) return res.status(404).json({ message: "Classe non trouvée." });
      res.json(results[0]);
    }
  );
};
