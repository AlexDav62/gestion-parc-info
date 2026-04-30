const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware pour lire le JSON et servir les fichiers statiques
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- Connexion à la base de données ---
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',       // ← ton user MySQL
  password: 'root',       // ← ton mot de passe MySQL (vide si aucun)
  database: 'bts_parc_info'
});

// --- ROUTE GET : récupérer tous les équipements ---
app.get('/api/equipements', (req, res) => {
  try {
    pool.query('SELECT * FROM equipement', (err, results) => {
      if (err) {
        console.error('Erreur SQL:', err);
        return res.status(500).json({ erreur: 'Erreur serveur' });
      }
      res.json(results);
    });
  } catch (err) {
    res.status(500).json({ erreur: 'Erreur grggrg' });
  }
});

// --- ROUTE POST : ajouter un équipement ---
app.post('/api/equipements', (req, res) => {
  const { nom_materiel, type_materiel, adresse_ip } = req.body;

  // Validation des données (Bloc 3)
  if (!nom_materiel || !type_materiel) {
    return res.status(400).json({ erreur: 'nom_materiel et type_materiel sont obligatoires' });
  }

  // Requête préparée (Bloc 3 - protection injection SQL)
  const sql = 'INSERT INTO equipement (nom_materiel, type_materiel, adresse_ip) VALUES (?, ?, ?)';

  try {
    pool.execute(sql, [nom_materiel, type_materiel, adresse_ip || null], (err, result) => {
      if (err) {
        console.error('Erreur SQL:', err);
        return res.status(500).json({ erreur: 'Erreur serveur' });
      }
      res.status(201).json({ message: 'Équipement ajouté', id: result.insertId });
    });
  } catch (err) {
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// --- Démarrage du serveur ---
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});