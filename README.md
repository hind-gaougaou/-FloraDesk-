FloraDesk — Gestion d'Inventaire & Météo Agricole

FloraDesk est une application web responsive développée en Vanilla JavaScript (ES6+) pour la gestion d'inventaire d'une pépinière, le suivi des stocks en temps réel et l'aide à la décision agronomique via les données météorologiques.

Aperçu du tableau de bord

Vue d'ensemble, KPIs et Météo agricole

Conseils d'arrosage et recherche de ville

Catalogue des plantes, filtres, tri et alertes de stock critique

Fonctionnalités principales

Chargement des données (../data/plantes.json) : récupération asynchrone de l'inventaire avec gestion des états de chargement, d'erreur et de liste vide.

CRUD complet des plantes :

Ajouter une nouvelle plante via une boîte de dialogue (<dialog>) avec attribution d'un identifiant unique (plants.length + 1) et image par défaut si le champ est laissé vide.

Modifier les informations d'une plante existante (nom commun, nom scientifique, catégorie, exposition, arrosage, quantité, prix unitaire, image).

Supprimer une plante avec confirmation et mise à jour immédiate de la liste et des indicateurs.

Validation des formulaires par expressions régulières (Regex) :

Validation en temps réel (input) et à la soumission (submit) pour les textes, entiers, prix positifs et URLs d'images, avec affichage clair des messages d'erreur.

Indicateurs clés (KPIs) dynamiques :

Nombre de références (plants.length).

Quantité totale en stock calculée avec reduce.

Valeur totale du stock (DH) calculée avec reduce (quantité × prix unitaire).

Stock critique filtré avec filter pour les variétés dont la quantité est inférieure ou égale à 5 (avec badge Stock critique sur la carte).

Recherche, filtrage et tri :

Recherche instantanée par nom commun ou nom scientifique.

Filtrage par catégorie (avec gestion du cas où aucune plante ne correspond).

Tri par nom (A–Z / Z–A), prix unitaire (croissant / décroissant) et quantité (croissante / décroissante).

Météo agricole intégrée (Open-Meteo & Geocoding API via Axios) :

Chargement initial sur Youssoufia et recherche par nom de ville.

Affichage de la température, couverture nuageuse, humidité, précipitations et vitesse du vent, accompagné d'un conseil agronomique automatique (#meteo-conseil).

Stack technique

HTML5 & CSS3 (mise en page responsive, <dialog>, cartes et badges d'état)

Vanilla JavaScript (ES6+) (async/await, fetch, filter, reduce, sort, Regex)

Axios (requêtes vers les APIs Open-Meteo Geocoding & Forecast)

Source de données locale : ../data/plantes.json

Structure du projet

├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── images/
│   └── img1.jpg
└── data/
|   └── plantes.json
|____ .gitignore