# API Usuarios

API REST construida con Next.js (App Router), MySQL y JWT para registro de usuarios, inicio de sesión y consulta de perfil y listado.

## Requisitos
- Node.js 22+
- MySQL 8+

## Variables de entorno
Copia `.env.example` a `.env.local` y completa los valores correspondientes (`MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD`, `MYSQLDATABASE` y `JWT_SECRET`). No subas `.env.local` al repositorio.

## Ejecutar en local
```bash
npm install
npm run dev

Endpoints

Método,Ruta,Token
POST,/api/auth/register,No
POST,/api/auth/login,No
GET,/api/usuarios/me,Sí
GET,/api/usuarios,Sí
GET,/api/health,No

Despliegue
URL: https://tu-dominio.up.railway.app