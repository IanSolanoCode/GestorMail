import { escapeHtml } from "../utils/escapeHtml.js";

/**
 * Renderiza la lista central de correos de relleno.
 * @param {object} params
 * @param {string} params.folderTitle
 * @param {Array<object>} params.emails
 * @param {string|null} params.selectedEmailId
 * @returns {string}
 */
export function renderMailList({ folderTitle, emails, selectedEmailId }) {
  const itemsHtml =
    emails.length === 0
      ? `<p class="empty-state">No hay correos de muestra en esta carpeta.</p>`
      : emails
          .map((mail) => {
            const isSelected = mail.id === selectedEmailId;
            return `
              <button
                type="button"
                class="mail-item ${isSelected ? "is-selected" : ""} ${mail.unread ? "is-unread" : ""}"
                data-mail-id="${escapeHtml(mail.id)}"
              >
                <div class="mail-item-top">
                  <span class="mail-sender">${escapeHtml(mail.fromName)}</span>
                  <span class="mail-date">${escapeHtml(mail.date)}</span>
                </div>
                <div class="mail-subject-row">
                  <span class="mail-subject">${escapeHtml(mail.subject)}</span>
                </div>
                <div class="mail-item-bottom">
                  <span class="mail-snippet">${escapeHtml(mail.snippet)}</span>
                  <span class="provider-pill">${escapeHtml(mail.provider)}</span>
                </div>
              </button>
            `;
          })
          .join("");

  return `
    <section class="mail-list-panel" aria-label="Lista de correos">
      <header class="mail-list-header">
        <div>
          <h2 class="panel-title">${escapeHtml(folderTitle)}</h2>
          <span class="panel-subtitle">${emails.length} mensajes de ejemplo</span>
        </div>
        <input
          type="search"
          class="search-input"
          placeholder="Buscar correos (próximamente)..."
          disabled
        />
      </header>

      <div class="mail-list-items">
        ${itemsHtml}
      </div>
    </section>
  `;
}
