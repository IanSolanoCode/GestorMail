import { escapeHtml } from "../utils/escapeHtml.js";

/**
 * Renderiza el menú lateral con carpetas, cuentas de ejemplo y estado de SQLite.
 * @param {object} params
 * @param {Array<{ id: string, label: string, count: number }>} params.folders
 * @param {string} params.activeFolderId
 * @param {Array<{ email: string, provider: string, color: string }>} params.accounts
 * @param {{ ready: boolean, text: string }} params.dbStatus
 * @returns {string}
 */
export function renderSidebar({ folders, activeFolderId, accounts, dbStatus }) {
  const folderItems = folders
    .map((folder) => {
      const isActive = folder.id === activeFolderId;
      return `
        <button
          type="button"
          class="sidebar-item ${isActive ? "is-active" : ""}"
          data-folder-id="${escapeHtml(folder.id)}"
        >
          <span>${escapeHtml(folder.label)}</span>
          ${folder.count > 0 ? `<span class="badge">${folder.count}</span>` : ""}
        </button>
      `;
    })
    .join("");

  const accountItems = accounts
    .map(
      (account) => `
        <li class="account-item">
          <span class="account-dot" style="background-color: ${escapeHtml(account.color)};"></span>
          <div class="account-meta">
            <span class="account-email">${escapeHtml(account.email)}</span>
            <span class="account-provider">${escapeHtml(account.provider)}</span>
          </div>
        </li>
      `
    )
    .join("");

  return `
    <aside class="sidebar" aria-label="Menú lateral">
      <div class="sidebar-header">
        <h1 class="app-title">GestorMail</h1>
        <button type="button" class="btn-primary" disabled title="Disponible en la Fase 1">
          + Redactar
        </button>
      </div>

      <section class="sidebar-section">
        <h2 class="section-label">Carpetas</h2>
        <nav class="folder-list">
          ${folderItems}
        </nav>
      </section>

      <section class="sidebar-section">
        <h2 class="section-label">Cuentas (demo)</h2>
        <ul class="account-list">
          ${accountItems}
        </ul>
      </section>

      <footer class="sidebar-footer">
        <span class="db-indicator ${dbStatus.ready ? "is-ok" : "is-error"}">
          ${escapeHtml(dbStatus.text)}
        </span>
      </footer>
    </aside>
  `;
}
