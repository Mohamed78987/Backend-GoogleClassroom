const db = require('../config/db.config');

const Annonce = {};

Annonce.create = (classe_id, professeur_id, titre, contenu, fichier, lien, callback) => {
  db.query(
    "INSERT INTO annonces (classe_id, professeur_id, titre, contenu, fichier, lien) VALUES (?, ?, ?, ?, ?, ?)",
    [classe_id, professeur_id, titre, contenu, fichier, lien],
    callback
  );
};

Annonce.listByClasse = (classe_id, callback) => {
  db.query(
    "SELECT * FROM annonces WHERE classe_id = ? ORDER BY date_creation DESC",
    [classe_id],
    callback
  );
};

module.exports = Annonce;
