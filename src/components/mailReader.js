import { escapeHtml } from "../utils/escapeHtml.js";

/**
 * Renderiza el panel derecho de lectura para el correo seleccionado.
 * @param {object|null} mail
 * @returns {string}
 */
export function renderMailReader(mail) {
  if (!mail) {
    return `
      <main class="mail-reader-panel" aria-label="Panel de lectura">
        <div class="reader-empty">
          <p>Selecciona un correo de la lista para leer su contenido.</p>
        </div>
      </main>
    `;
  }

  const paragraphs = mail.body
    .split("\n\n")
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");

  return `
    <main class="mail-reader-panel" aria-label="Panel de lectura">
      <header class="reader-header">
        <div class="reader-title-row">
          <h2 class="reader-subject">${escapeHtml(mail.subject)}</h2>
          <span class="provider-pill">${escapeHtml(mail.provider)}</span>
        </div>

        <div class="reader-meta">
          <div>
            <strong>${escapeHtml(mail.fromName)}</strong>
            <span class="meta-muted">&lt;${escapeHtml(mail.fromEmail)}&gt;</span>
          </div>
          <span class="meta-muted">${escapeHtml(mail.dateFull)}</span>
        </div>

        <div class="reader-to meta-muted">
          Para: ${escapeHtml(mail.toEmail)}
        </div>

        <div class="reader-actions">
          <button type="button" class="btn-secondary" disabled>Responder</button>
          <button type="button" class="btn-secondary" disabled>Reenviar</button>
          <button type="button" class="btn-secondary" disabled>Archivar</button>
        </div>
      </header>

      <article class="reader-body">
        ${paragraphs}
      </article>
    </main>
  `;
}
