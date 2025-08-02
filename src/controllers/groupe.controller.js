const Groupe = require('../models/groupe.model');
const db = require('../config/db.config');



// Créer un groupe (avec id_classe)
exports.create = (req, res) => {
  const { nom, classe_id, coordinateur_id } = req.body; // <- récupère le bon champ envoyé du frontend

  // Vérification minimale
  if (!nom || !classe_id || !coordinateur_id) {
    return res.status(400).json({ message: "Nom, classe et coordinateur obligatoires" });
  }

  Groupe.create(nom, classe_id, coordinateur_id, (err, result) => {
  if (err) return res.status(500).json({ message: "Erreur création groupe." });
  // On récupère l'ID du groupe créé
  const groupeId = result.insertId;
  // Ajoute automatiquement le coordinateur comme membre
  Groupe.addEtudiant(groupeId, coordinateur_id, (err2) => {
    if (err2) {
      return res.status(201).json({ message: "Groupe créé mais erreur lors de l’ajout du coordinateur comme membre." });
    }
    res.status(201).json({ message: "Groupe créé !" });
  });
});

};

exports.list = (req, res) => {
  Groupe.findAll((err, groupes) => {
    if (err) return res.status(500).json({ message: "Erreur." });
    res.status(200).json(groupes);
  });
};

exports.addEtudiant = (req, res) => {
  const { groupe_id, etudiant_id } = req.body;
  Groupe.addEtudiant(groupe_id, etudiant_id, (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur ajout étudiant." });
    res.status(201).json({ message: "Étudiant ajouté au groupe !" });
  });
};

exports.getEtudiants = (req, res) => {
  const groupe_id = req.params.id;
  Groupe.getEtudiants(groupe_id, (err, etudiants) => {
    if (err) return res.status(500).json({ message: "Erreur." });
    res.status(200).json(etudiants);
  });
};

exports.listAllGroupes = (req, res) => {
  const db = require('../config/db.config');
  db.query("SELECT id, nom FROM groupes", (err, result) => {
    if (err) return res.status(500).json({ message: "Erreur serveur." });
    res.status(200).json(result);
  });
};

exports.removeEtudiant = (req, res) => {
  const { groupe_id, etudiant_id } = req.body;
  // On va d'abord vérifier que ce n'est pas le coordinateur qu'on veut retirer
  db.query(
    "SELECT coordinateur_id FROM groupes WHERE id = ?",
    [groupe_id],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Erreur serveur." });
      if (results.length === 0) return res.status(404).json({ message: "Groupe non trouvé" });
      if (results[0].coordinateur_id == etudiant_id) {
        return res.status(400).json({ message: "Impossible de retirer le coordinateur du groupe." });
      }
      // Si ce n'est pas le coordinateur, on peut supprimer
      Groupe.removeEtudiant(groupe_id, etudiant_id, (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur retrait étudiant." });
        res.status(200).json({ message: "Étudiant retiré du groupe !" });
      });
    }
  );
};

// GET /api/groupes/classe/:classeId?user_id=XXX
exports.listByClasse = (req, res) => {
  const classeId = req.params.classeId;
  const userId = req.query.user_id; // ID de l'étudiant connecté

  // D'abord, récupérer tous les groupes de la classe, avec le coordinateur
  const sqlGroupes = `
    SELECT 
      g.id, 
      g.nom, 
      g.id_classe, 
      g.coordinateur_id,
      u.nom AS coordinateurNom,
      u.prenom AS coordinateurPrenom,
      CASE WHEN g.coordinateur_id = ? THEN 1 ELSE 0 END AS isCoordinateur
    FROM groupes g
    LEFT JOIN users u ON g.coordinateur_id = u.id
    WHERE g.id_classe = ?
  `;
  db.query(sqlGroupes, [userId, classeId], (err, groupes) => {
    if (err) {
      console.error("Erreur SQL (listByClasse):", err);
      return res.status(500).json({ message: "Erreur serveur.", error: err });
    }
    if (groupes.length === 0) return res.json([]);

    // Pour chaque groupe, on récupère les membres (jointure groupe_etudiants + users)
    const groupeIds = groupes.map(g => g.id);
    const sqlMembres = `
      SELECT ge.groupe_id, u.id AS membreId, u.nom, u.prenom
      FROM groupe_etudiants ge
      JOIN users u ON ge.etudiant_id = u.id
      WHERE ge.groupe_id IN (${groupeIds.map(() => '?').join(',')})
    `;
    db.query(sqlMembres, groupeIds, (err2, membres) => {
      if (err2) {
        console.error("Erreur SQL (membres groupes):", err2);
        return res.status(500).json({ message: "Erreur serveur membres.", error: err2 });
      }
      // On regroupe les membres par groupe
      const membresByGroupe = {};
      membres.forEach(m => {
        if (!membresByGroupe[m.groupe_id]) membresByGroupe[m.groupe_id] = [];
        membresByGroupe[m.groupe_id].push({
          id: m.membreId,
          nom: m.nom,
          prenom: m.prenom,
        });
      });
      // Construction du résultat final
      const result = groupes.map(g => ({
        id: g.id,
        nom: g.nom,
        isCoordinateur: !!g.isCoordinateur,
        coordinateurNom: `${g.coordinateurPrenom ? g.coordinateurPrenom : ''} ${g.coordinateurNom ? g.coordinateurNom : ''}`.trim(),
        membres: membresByGroupe[g.id] || []
      }));
      res.json(result);
    });
  });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM groupes WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("Erreur suppression groupe :", err);
      return res.status(500).json({ message: "Erreur suppression groupe" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Groupe non trouvé" });
    }

    res.json({ message: "Groupe supprimé" });
  });
};




