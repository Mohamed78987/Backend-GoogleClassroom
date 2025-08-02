const db = require('../config/db.config');

const Groupe = {};

// Création d'un groupe (avec nom, id_classe, coordinateur)
Groupe.create = (nom, id_classe, coordinateur_id, callback) => {
  db.query(
    "INSERT INTO groupes (nom, id_classe, coordinateur_id) VALUES (?, ?, ?)",
    [nom, id_classe, coordinateur_id],
    callback
  );
};

// Liste de tous les groupes
Groupe.findAll = (callback) => {
  db.query("SELECT * FROM groupes", callback);
};

// Ajout d'un étudiant dans le groupe (table d'association)
Groupe.addEtudiant = (groupe_id, etudiant_id, callback) => {
  db.query(
    "INSERT INTO groupe_etudiants (groupe_id, etudiant_id) VALUES (?, ?)",
    [groupe_id, etudiant_id],
    callback
  );
};

// Obtenir la liste des étudiants d'un groupe
Groupe.getEtudiants = (groupe_id, callback) => {
  db.query(
    "SELECT u.id, u.nom, u.prenom, u.email FROM groupe_etudiants ge JOIN users u ON ge.etudiant_id = u.id WHERE ge.groupe_id = ?",
    [groupe_id],
    callback
  );
};

// Supprimer un étudiant du groupe
Groupe.removeEtudiant = (groupe_id, etudiant_id, callback) => {
  db.query(
    "DELETE FROM groupe_etudiants WHERE groupe_id = ? AND etudiant_id = ?",
    [groupe_id, etudiant_id],
    callback
  );
};

// Lister les groupes d'une classe spécifique
Groupe.findByClasse = (id_classe, callback) => {
  db.query(
    "SELECT * FROM groupes WHERE id_classe = ?",
    [id_classe],
    callback
  );
};

module.exports = Groupe;