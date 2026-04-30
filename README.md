# Gestion de Parc Informatique

API REST Node.js/Express avec interface web pour gérer des équipements informatiques.

## Prérequis
- Node.js installé
- MySQL démarré

## Installation

```bash
npm install
```

## Lancer le serveur

```bash
node server.js
```

L'API écoute sur **http://localhost:3000**

## Routes disponibles

| Méthode | Route             | Description                  |
|---------|-------------------|------------------------------|
| GET     | /api/equipements  | Récupère tous les équipements |
| POST    | /api/equipements  | Ajoute un nouvel équipement  |