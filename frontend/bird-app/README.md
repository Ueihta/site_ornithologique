# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🐦 Ornithologie - Guide des oiseaux du monde

## 📖 Présentation

Ce projet est une application web permettant de consulter et d’enrichir un guide encyclopédique des oiseaux du monde.

L’utilisateur peut :

- consulter les espèces d’oiseaux
- afficher les informations détaillées d’une espèce
- ajouter une nouvelle espèce
- trier les espèces selon différents critères (taille, poids, longévité, nombre d'individus)
- ajouter des images associées aux espèces

L’application est composée de :

- un **frontend React (Vite)**
- une **API Flask**
- une **base de données MySQL**

---

# ⚙️ Technologies utilisées

Frontend :

- React
- Vite
- React Router

Backend :

- Python
- Flask
- Flask-CORS

Base de données :

- MySQL

---

# 📂 Structure du projet

site_ornithologique
│
├── backend
│ ├── app.py
│ ├── database.py
│ └──routes.py
│
├── database
│ └── schema.sql
│
├── frontend
│ ├── bird-app
│ │ ├── node_modules
│ │ ├── public
│ │ └── src
│ │ ├── assets
│ │ ├── components
│ │ ├── pages
│ │ └── styles
│ ├── App.jsx
│ ├── main.jsx
│ └── README.md

---

# 🗄️ Installation de la base de données

Créer la base de données dans MySQL :

````sql
CREATE DATABASE ornithologie;
USE ornithologie;

Importer ensuite le fichier :

database/schema.sql
🚀 Lancer le Backend (Flask)

Se placer dans le dossier backend :

cd backend

Installer les dépendances :

pip install flask flask-cors mysql-connector-python

Lancer le serveur :

python app.py

Le serveur sera disponible sur :

http://localhost:5000
🌐 Lancer le Frontend (React)

Se placer dans le dossier React :

cd bird-app

Installer les dépendances :

npm install

Lancer l'application :

npm run dev

Le site sera accessible sur :

http://localhost:5173
📡 API Endpoints
Récupérer toutes les espèces
GET /species
Récupérer une espèce spécifique
GET /species/{id}
Ajouter une espèce
POST /species

Body JSON :

{
  "name": "Aigle Royal",
  "lifespan": 25,
  "size": 90,
  "weight": 5000
}
Supprimer une espèce
DELETE /species/{id}
📸 Fonctionnalités de l'application

L’application contient plusieurs pages :

Page 1 : Ajouter une espèce

Formulaire permettant d’ajouter une nouvelle espèce d’oiseau.

Page 2 : Liste des espèces

Affichage des espèces sous forme de cartes.

Page 3 : Détail d'une espèce

Présentation détaillée d’une espèce.

Page 4 : Tableau des espèces

Tableau affichant plusieurs espèces avec possibilité de tri.

Page 5 : Ajouter une image

Ajout d’images pour une espèce existante.

🤖 Bonus (IA)

Une fonctionnalité bonus peut permettre de détecter automatiquement l’espèce d’un oiseau à partir d’une image grâce à un modèle de reconnaissance d’images.

👨‍💻 Auteur

Projet réalisé dans le cadre d'un TP de développement web.


✅ Tu peux maintenant :

1. Créer le fichier :

README.md


2. Coller ce contenu dedans.

3. Faire :

```bash
git add README.md
git commit -m "Ajout README"
git push
````
