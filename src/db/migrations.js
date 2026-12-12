/**
 * Migraciones de la base de datos SQLite local.
 * Cada migración tiene una versión única, un nombre descriptivo y una lista de sentencias SQL.
 */
export const MIGRATIONS = [
  {
    version: 1,
    name: "001_initial_schema",
    statements: [
      // Cuentas de correo configuradas por el usuario (sin contraseñas en texto plano)
      `CREATE TABLE IF NOT EXISTS accounts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        provider TEXT NOT NULL CHECK (provider IN ('gmail', 'outlook', 'yahoo', 'icloud', 'imap')),
        email TEXT NOT NULL UNIQUE,
        display_name TEXT,
        color TEXT NOT NULL DEFAULT '#2563eb',
        imap_host TEXT,
        imap_port INTEGER,
        smtp_host TEXT,
        smtp_port INTEGER,
        is_active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );`,

      // Libreta de contactos local (opcionalmente asociada a una cuenta)
      `CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_id INTEGER REFERENCES accounts(id) ON DELETE SET NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        company TEXT,
        notes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        UNIQUE (account_id, email)
      );`,

      // Grupos o listas de contactos
      `CREATE TABLE IF NOT EXISTS contact_groups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        description TEXT,
        color TEXT NOT NULL DEFAULT '#475569',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );`,

      // Relación muchos-a-muchos entre grupos y contactos
      `CREATE TABLE IF NOT EXISTS contact_group_members (
        group_id INTEGER NOT NULL REFERENCES contact_groups(id) ON DELETE CASCADE,
        contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
        added_at TEXT NOT NULL DEFAULT (datetime('now')),
        PRIMARY KEY (group_id, contact_id)
      );`,

      // Plantillas reutilizables para redactar o responder correos
      `CREATE TABLE IF NOT EXISTS templates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_id INTEGER REFERENCES accounts(id) ON DELETE SET NULL,
        name TEXT NOT NULL,
        subject TEXT NOT NULL DEFAULT '',
        body TEXT NOT NULL DEFAULT '',
        category TEXT NOT NULL DEFAULT 'general',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );`,
    ],
  },
];

/**
 * Ejecuta todas las migraciones pendientes en orden.
 * @param {import("@tauri-apps/plugin-sql").default} db
 * @returns {Promise<number>} Cantidad de migraciones aplicadas en esta ejecución.
 */
export async function runMigrations(db) {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const rows = await db.select("SELECT version FROM schema_migrations;");
  const appliedVersions = new Set(rows.map((row) => row.version));

  let appliedCount = 0;

  for (const migration of MIGRATIONS) {
    if (appliedVersions.has(migration.version)) {
      continue;
    }

    for (const statement of migration.statements) {
      await db.execute(statement);
    }

    await db.execute(
      "INSERT INTO schema_migrations (version, name) VALUES ($1, $2);",
      [migration.version, migration.name]
    );
    appliedCount += 1;
  }

  return appliedCount;
}
