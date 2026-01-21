## Autenticación con JWT – Backend

Proyecto desarrollado en **Node.js** con **Express**, **MongoDB Atlas**, **Mongoose**, **Sessions**, **JWT** y **Handlebars**, correspondiente a la **Clase 21** del curso **Programación Backend de Coderhouse**.

La aplicación extiende el entregable anterior (Cookies y Sessions) incorporando autenticación mediante JSON Web Tokens (JWT), hash de contraseñas y protección de rutas, cumpliendo con los requisitos del entregable.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- express-session
- connect-mongo
- jsonwebtoken (JWT)
- bcryptjs
- express-handlebars

## Instalación

1. Clonar o descargar el proyecto
2. Instalar dependencias:
   npm install
3. Levantar el servidor:
   npm start

## Uso
El servidor se ejecuta en:
   http://localhost:8080
   
## Funcionalidades

- Registro de usuarios con password hasheada (bcrypt)
- Login tradicional mediante sessions
- Login alternativo mediante JWT
- Generación de token JWT al autenticarse
- Protección de rutas privadas mediante Authorization Bearer Token
- Endpoint /sessions/current protegido por JWT
- Persistencia de sesiones en MongoDB Atlas
- Renderizado de vistas con Handlebars
- Logout de usuario

## Endpoints principales
Autenticación con Session:
1. POST /sessions/register
2. POST /sessions/login
3. GET /sessions/profile

Autenticación con JWT:
1. POST /sessions/login-jwt
2. GET /sessions/current (requiere token en header)

## Notas
El proyecto mantiene el sistema de sesiones del entregable anterior y agrega JWT como nueva estrategia de autenticación
El objetivo es practicar hash de contraseñas, JWT y protección de rutas
El token debe enviarse en el header:
   Authorization: Bearer <token>


## AUTOR: IGNACIO ESPECHE