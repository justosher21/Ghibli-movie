# 🎬 Ghibli Movies - Modern (Entrega)

Proyecto: Aplicación React que consume la API pública de Studio Ghibli y muestra películas.
Diseño: Tema colorido estilo Disney/Ghibli (TailwindCSS + Framer Motion).

## ✅ Características
- Listado de películas desde la API pública: `https://ghibliapi.vercel.app/films`
- Búsqueda por título/ descripción.
- Marcar/ desmarcar favoritos (persistidos en localStorage).
- Componentes organizados y comunicación por `props` y `React Context`.
- Diseño moderno con TailwindCSS, íconos Heroicons y animaciones con Framer Motion.

## 🧭 Estructura
```
ghibli-movies/
├─ public/
│  └─ index.html
├─ src/
│  ├─ api/ (consumo de API)
│  ├─ components/ (Header, MovieList, MovieItem, MovieDetails)
│  ├─ context/ (FavoritesContext)
│  ├─ styles/ (Tailwind CSS)
│  ├─ App.jsx
│  └─ index.js
├─ package.json
└─ README.md
```

## 🚀 Ejecutar localmente
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar la app:
   ```bash
   npm start
   ```

## 🗂️ Explicación para la entrega
- `App.jsx` gestiona la carga de los datos y el filtrado.  
- `Header.jsx` recibe `onSearch` y `searchValue` por props para controlar la búsqueda.  
- `MovieList` y `MovieItem` muestran los datos; `MovieItem` usa `FavoritesContext` para marcar favoritos (evita prop-drilling).  
- `MovieDetails` muestra la ficha de la película seleccionada.  

## 📌 Notas
- Si `npm start` da error sobre `react-scripts`, asegúrate de haber ejecutado `npm install` correctamente.  
- Tailwind ya está incluido en el proyecto; si prefieres no usar Tailwind, puedes reemplazar `src/styles/index.css`.
