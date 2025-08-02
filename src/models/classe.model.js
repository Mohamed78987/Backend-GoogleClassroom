const db = require('../config/db.config');

const Classe = {};

Classe.create = (nom, code, professeur_id, callback) => {
  db.query(
    "INSERT INTO classes (nom, code, professeur_id) VALUES (?, ?, ?)",
    [nom, code, professeur_id],
    callback
  );
};

Classe.addEtudiantByCode = (code, etudiant_id, callback) => {
  db.query(
    "SELECT id FROM classes WHERE code = ?", [code], (err, result) => {
      if (err) return callback(err);
      if (result.length === 0) return callback(new Error("Classe non trouvée"));
      const classe_id = result[0].id;
      db.query(
        "INSERT INTO classes_etudiants (classe_id, etudiant_id) VALUES (?, ?)",
        [classe_id, etudiant_id],
        callback
      );
    }
  );
};

Classe.getByProfesseur = (professeur_id, callback) => {
  db.query("SELECT * FROM classes WHERE professeur_id = ?", [professeur_id], callback);
};

Classe.getForEtudiant = (etudiant_id, callback) => {
  db.query(
    "SELECT c.* FROM classes_etudiants ce JOIN classes c ON ce.classe_id = c.id WHERE ce.etudiant_id = ?",
    [etudiant_id],
    callback
  );
};

module.exports = Classe;
