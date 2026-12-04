# Cine List

Aplicación web full stack para explorar películas, series y series animadas, y llevar tu propia lista personal con estados y reseñas. Proyecto final del bootcamp de desarrollo web de TripleTen.

## Aplicación desplegada

- **Front end:** https://project-cine-list.vercel.app
- **API:** https://project-cine-list.onrender.com (estado: `/health`)
- **Base de datos:** MongoDB Atlas

> La API está en el plan gratuito de Render, que la apaga tras 15 minutos sin tráfico. La primera petición después de un rato (por ejemplo, el inicio de sesión) puede tardar cerca de un minuto en responder. Después funciona con normalidad.

## Funcionalidades

- Exploración por categorías (películas, series y series animadas) con búsqueda por título y botón "Cargar más".
- Registro e inicio de sesión con contraseña cifrada y sesión con token (JWT).
- Mi lista personal, independiente para cada cuenta: estado (Me gustó, Pendiente, No me gustó), filtros por estado y categoría, y reseña de cada título.
- Perfil editable: nombre, descripción, "Sobre mí" y foto.
- Rutas protegidas: sin sesión solo se ve la parte pública.
- Diseño adaptable desde 320px.

## Tecnologías

- **Front end:** React, TypeScript, Vite, React Router, HTML y CSS (flexbox y grid)
- **Back end:** Node.js, Express, TypeScript, Mongoose, JWT, bcrypt, express-rate-limit
- **Base de datos:** MongoDB Atlas
- **APIs externas:** [TMDB](https://www.themoviedb.org/) para los títulos y [DiceBear](https://www.dicebear.com/) para los avatares
- **Despliegue:** Vercel (front end) y Render (API)

## Estructura

```
project-cine-list/
├── client/   Aplicación React (Vite + TypeScript) "FRONT END"
└── server/   API con Express, TypeScript y Mongoose "BACK END"
```

## Rutas de la API

| Método | Ruta | Descripción | Protegida |
|---|---|---|---|
| GET | `/health` | Estado del servidor | No |
| POST | `/signup` | Crear cuenta | No |
| POST | `/signin` | Iniciar sesión (devuelve el token) | No |
| GET | `/users/me` | Datos del usuario actual | Sí |
| PATCH | `/users/me` | Editar el perfil | Sí |
| GET | `/entries` | Lista del usuario | Sí |
| POST | `/entries` | Agregar un título | Sí |
| PATCH | `/entries/:id` | Cambiar estado o reseña | Sí |
| DELETE | `/entries/:id` | Quitar un título | Sí |

## Atribución

This product uses the TMDB API but is not endorsed or certified by TMDB.

## AUTOR

BRAYAN STEVEN VELOZA CRUZ