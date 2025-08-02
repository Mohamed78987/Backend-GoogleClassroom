const db = require('../config/db.config');

const User = {};

User.create = (user, callback) => {
  const sql = `INSERT INTO users (nom, prenom, email, mot_de_passe, role) VALUES (?, ?, ?, ?, ?)`;
  db.query(sql, [user.nom, user.prenom, user.email, user.mot_de_passe, user.role], callback);
};

User.findByEmail = (email, callback) => {
  const sql = `SELECT * FROM users WHERE email = ?`;
  db.query(sql, [email], callback);
};

module.exports = User;
