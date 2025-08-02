const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

exports.register = (req, res) => {
  const { nom, prenom, email, mot_de_passe, role } = req.body;
  if (!nom || !prenom || !email || !mot_de_passe || !role) {
    return res.status(400).json({ message: 'Tous les champs sont requis.' });
  }
  User.findByEmail(email, (err, data) => {
    if (data && data.length > 0) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé.' });
    }
    const hashedPassword = bcrypt.hashSync(mot_de_passe, 8);
    const newUser = { nom, prenom, email, mot_de_passe: hashedPassword, role };
    User.create(newUser, (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur.' });
      res.status(201).json({ message: 'Inscription réussie !' });
    });
  });
};

exports.login = (req, res) => {
  const { email, mot_de_passe } = req.body;
  if (!email || !mot_de_passe) {
    return res.status(400).json({ message: 'Tous les champs sont requis.' });
  }
  User.findByEmail(email, (err, data) => {
    if (err || !data || data.length === 0) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    }
    const user = data[0];
    const passwordIsValid = bcrypt.compareSync(mot_de_passe, user.mot_de_passe);
    if (!passwordIsValid) {
      return res.status(401).json({ message: 'Mot de passe incorrect.' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.status(200).json({
      message: 'Connexion réussie',
      token,
      utilisateur: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
      },
    });
  });
};
