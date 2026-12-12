# GestorMail
<<<<<<< HEAD

Cliente de correo de escritorio multiplataforma que unifica múltiples cuentas (Gmail, Outlook, Yahoo, iCloud e IMAP) en una sola bandeja de entrada, con soporte para plantillas de correo, contactos y grupos de contactos. Proyecto de portafolio 100 % local, sin servidor ni backend externo.

## Stack tecnológico

- **Contenedor de escritorio**: [Tauri v2](https://v2.tauri.app/)
- **Frontend**: Vite + JavaScript puro (sin frameworks), HTML y CSS
- **Base de datos local**: SQLite mediante `@tauri-apps/plugin-sql` (`tauri-plugin-sql`)
- **Arquitectura**: 100 % local en el equipo del usuario

## Requisitos previos

- **Node.js** (v18 o superior) y **npm**
- **Rust** y **Cargo** (`rustup`)
- Prerrequisitos nativos de Tauri v2 según tu sistema operativo (en Windows: Microsoft C++ Build Tools y WebView2).

## Cómo ejecutarlo en desarrollo

1. Instala las dependencias de Node.js:
   ```bash
   npm install
   ```
2. Inicia la aplicación de escritorio en modo desarrollo (Vite + Tauri):
   ```bash
   npm run tauri dev
   ```
3. Para generar el instalador de producción localmente:
   ```bash
   npm run tauri build
   ```
=======
aplicación que te permite enviar, recibir y organizar tus correos desde un solo lugar, unificando distintas cuentas
>>>>>>> 87da5af5bcf3a57ac34af3d2600c4c3947d8686d
