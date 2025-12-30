# Exercice - Vue 3 & Vite (Météo)

## Objectif

Créer une application Vue 3 permettant :

- d’afficher la météo de Sainte-Croix
- de rechercher la météo d’une ville
- de naviguer entre plusieurs pages avec Vue Router

---

## Technologies

- Vue 3
- Vite
- Composition API (`<script setup>`)
- Vue Router 4
- Axios
- OpenWeather API

---

## Installation

```bash
npm install
npm run dev
```

Application accessible sur : http://localhost:5173

---

## Configuration API

Créer un fichier `.env` à la racine :

```env
VITE_OWM_API_KEY=your_api_key_here
```

Le fichier `.env` ne doit pas être versionné.

---

## Structure principale

```
src/
├── App.vue
├── main.js
├── router/index.js
├── components/WeatherForm.vue
├── views/
│   ├── WeatherSteCroixView.vue
│   ├── WeatherView.vue
│   └── AboutView.vue
└── services/WeatherService.js
```

---

## Concepts abordés

- Composition API (`ref`, `computed`, `onMounted`)
- Props et emits
- Vue Router
- Appels API avec Axios
- Variables d’environnement (Vite)
