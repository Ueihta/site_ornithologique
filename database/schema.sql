CREATE DATABASE ornithologie;
USE ornithologie;

CREATE TABLE taxonomie (
id_taxonomie INT AUTO_INCREMENT PRIMARY KEY,
ordre VARCHAR(100),
famille VARCHAR(100),
genre VARCHAR(100)
);

CREATE TABLE pays (
id_pays INT AUTO_INCREMENT PRIMARY KEY,
nom VARCHAR(100)
);

CREATE TABLE auteur (
id_auteur INT AUTO_INCREMENT PRIMARY KEY,
nom VARCHAR(100),
prenom VARCHAR(100),
email VARCHAR(150)
);

CREATE TABLE espece (
id_espece INT AUTO_INCREMENT PRIMARY KEY,
nom VARCHAR(150),
nombre_individus INT,
longevite INT,
taille INT,
poids INT,
id_taxonomie INT,
id_pays INT,
FOREIGN KEY (id_taxonomie) REFERENCES taxonomie(id_taxonomie),
FOREIGN KEY (id_pays) REFERENCES pays(id_pays)
);

CREATE TABLE image (
id_image INT AUTO_INCREMENT PRIMARY KEY,
type VARCHAR(50),
taille INT,
id_espece INT,
id_auteur INT,
FOREIGN KEY (id_espece) REFERENCES espece(id_espece),
FOREIGN KEY (id_auteur) REFERENCES auteur(id_auteur)
);