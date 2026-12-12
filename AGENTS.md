# AGENTS.md — Guía del proyecto GestorMail

## Descripción del proyecto

**GestorMail** es un cliente de correo de escritorio para portafolio que unifica varias cuentas (Gmail, Outlook, Yahoo, iCloud e IMAP) en una sola bandeja de entrada, con plantillas de respuesta, agenda de contactos y grupos de contactos. Funciona completamente en local, sin servidor ni backend externo.

El desarrollador principal domina HTML, CSS y JavaScript, y no trabaja directamente con Rust: la lógica de negocio, la UI y las migraciones de SQLite deben mantenerse en JavaScript siempre que sea posible.

## Stack

- **Escritorio**: Tauri v2
- **Frontend**: Vite + JavaScript puro (ES Modules, sin frameworks), HTML y CSS
- **Base de datos**: SQLite local con `@tauri-apps/plugin-sql` (`tauri-plugin-sql` con feature `sqlite`)
- **Sin backend externo**: toda persistencia y comunicación ocurre desde la app de escritorio.

## Estructura de carpetas

```text
GestorMail/
├── index.html                  # Documento HTML raíz para Vite
├── package.json                # Scripts y dependencias JS (@tauri-apps/api, plugin-sql, vite)
├── vite.config.js              # Configuración de Vite (puerto 1420)
├── .github/workflows/
│   └── release.yml             # Compilación multiplataforma al publicar tags v*
├── src/
│   ├── main.js                 # Arranque: inicializa SQLite y monta la vista base
│   ├── components/             # Componentes de interfaz reutilizables (sidebar, lista, lector)
│   ├── pages/                  # Vistas principales de la aplicación
│   ├── services/               # Acceso futuro a APIs de correo (Gmail, Outlook, IMAP)
│   ├── db/                     # Conexión a SQLite y migraciones de esquema
│   ├── styles/                 # Hojas de estilo CSS
│   └── utils/                  # Funciones auxiliares puras
└── src-tauri/                  # Configuración y plugins mínimos de Tauri v2 en Rust
    ├── Cargo.toml
    ├── tauri.conf.json
    ├── capabilities/default.json
    └── src/
```

## Hoja de ruta por fases

1. **Fase 1 — Una cuenta de Gmail**: conectar una cuenta de Gmail (OAuth2), sincronizar bandeja y carpetas, leer correos, responder y enviar mensajes nuevos.
2. **Fase 2 — Múltiples cuentas y bandeja unificada**: soportar Outlook, Yahoo, iCloud e IMAP genérico, y mostrar todos los correos juntos en una bandeja unificada con filtros por cuenta.
3. **Fase 3 — Plantillas, contactos y grupos**: gestión completa de contactos, agrupación en listas (`contact_groups`, `contact_group_members`) y plantillas reutilizables (`templates`) al redactar o responder.

## Reglas de trabajo

- **Trabajar una fase a la vez**: no mezclar ni adelantar funcionalidades de fases posteriores hasta completar la fase activa.
- **Código simple y comentado**: JavaScript claro, modular y sin sobreingeniería, con comentarios breves que expliquen el porqué de las decisiones.
- **Nada de contraseñas ni claves en el código**: nunca escribir contraseñas, tokens OAuth, client secrets ni credenciales reales en archivos fuente, configuraciones o commits (usar variables de entorno locales fuera de Git o almacenamiento seguro del sistema cuando corresponda).
