const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes principales de l’API
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/groupes', require('./src/routes/groupe.routes'));
app.use('/api/users', require('./src/routes/user.routes'));
app.use('/api/travaux', require('./src/routes/travail.routes'));
app.use('/api/avancements', require('./src/routes/avancement.routes'));
app.use('/api/classes', require('./src/routes/classe.routes'));
app.use('/api/annonces', require('./src/routes/annonce.routes'));
app.use('/api/taches', require('./src/routes/tache.routes'));

// Dossiers statiques
app.use('/uploads', express.static('uploads'));

// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur backend lancé sur le port ${PORT}`);
});
