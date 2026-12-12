import "./styles/main.css";
import { initDatabase } from "./db/connection.js";
import { mountInboxPage } from "./pages/inboxPage.js";

/**
 * Inicializa la base de datos SQLite local al arrancar y renderiza la interfaz base.
 */
async function bootstrap() {
  const appContainer = document.getElementById("app");
  if (!appContainer) {
    return;
  }

  let dbStatus = {
    ready: false,
    text: "SQLite: inicializando...",
  };

  try {
    const { appliedMigrations } = await initDatabase();
    dbStatus = {
      ready: true,
      text:
        appliedMigrations > 0
          ? "SQLite: lista (migración inicial aplicada)"
          : "SQLite: conectada",
    };
  } catch (error) {
    console.error("Error al iniciar la base de datos SQLite:", error);
    dbStatus = {
      ready: false,
      text: "SQLite: error al conectar (ver consola)",
    };
  }

  mountInboxPage(appContainer, dbStatus);
}

bootstrap();
