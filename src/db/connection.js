import Database from "@tauri-apps/plugin-sql";
import { runMigrations } from "./migrations.js";

const DB_URL = "sqlite:gestormail.db";

let dbInstance = null;

/**
 * Abre la conexión única a SQLite, activa las claves foráneas y ejecuta las migraciones iniciales.
 * @returns {Promise<{ db: Database, appliedMigrations: number }>}
 */
export async function initDatabase() {
  if (!dbInstance) {
    dbInstance = await Database.load(DB_URL);
  }

  // En SQLite las claves foráneas vienen desactivadas por defecto en cada conexión.
  await dbInstance.execute("PRAGMA foreign_keys = ON;");

  const appliedMigrations = await runMigrations(dbInstance);

  return {
    db: dbInstance,
    appliedMigrations,
  };
}

/**
 * Devuelve la instancia ya abierta de la base de datos.
 * @returns {Database}
 */
export function getDatabase() {
  if (!dbInstance) {
    throw new Error("La base de datos aún no ha sido inicializada.");
  }
  return dbInstance;
}
