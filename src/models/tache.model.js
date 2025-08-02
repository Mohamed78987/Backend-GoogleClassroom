const db = require('../config/db.config');
const Tache = {};

Tache.create = (classe_id, professeur_id, titre, consigne, deadline, fichier, callback) => {
  db.query(
    "INSERT INTO taches (classe_id, professeur_id, titre, consigne, deadline, fichier) VALUES (?, ?, ?, ?, ?, ?)",
    [classe_id, professeur_id, titre, consigne, deadline, fichier],
    callback
  );
};

Tache.listByClasse = (classe_id, callback) => {
  db.query(
    "SELECT * FROM taches WHERE classe_id = ? ORDER BY date_creation DESC",
    [classe_id],
    callback
  );
};

module.exports = Tache;
