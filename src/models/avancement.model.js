const db = require('../config/db.config');
const Avancement = {};

// Lister les étapes d'un groupe
Avancement.listByGroupe = (groupe_id, callback) => {
  db.query(
    "SELECT * FROM avancements WHERE groupe_id = ? ORDER BY id ASC",
    [groupe_id], callback
  );
};

// Créer une étape
// APRÈS (nouvelle version avec statut "En attente" par défaut)
Avancement.create = (groupe_id, etape, statut = "En attente", callback) => {
  db.query(
    "INSERT INTO avancements (groupe_id, etape, statut) VALUES (?, ?, ?)",
    [groupe_id, etape, statut], callback
  );
};


// Mettre à jour le statut/commentaire
Avancement.update = (id, statut, date_avancement, commentaire, callback) => {
  db.query(
    "UPDATE avancements SET statut = ?, date_avancement = ?, commentaire = ? WHERE id = ?",
    [statut, date_avancement, commentaire, id], callback
  );
};

module.exports = Avancement;
