const db = require('../config/db.config');

const Travail = {};

Travail.create = (travail, callback) => {
  const sql = `INSERT INTO travaux (groupe_id, titre, description, fichier) VALUES (?, ?, ?, ?)`;
  db.query(sql, [travail.groupe_id, travail.titre, travail.description, travail.fichier], callback);
};

Travail.listByGroupe = (groupe_id, callback) => {
  db.query("SELECT * FROM travaux WHERE groupe_id = ?", [groupe_id], callback);
};

Travail.corriger = (id, fichier_correction, commentaire, callback) => {
  const sql = `
    UPDATE travaux 
    SET fichier_correction = ?, commentaire_correction = ?, date_correction = NOW()
    WHERE id = ?
  `;
  db.query(sql, [fichier_correction, commentaire, id], callback);
};


module.exports = Travail;
