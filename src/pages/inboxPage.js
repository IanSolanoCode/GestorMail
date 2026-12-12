import { renderSidebar } from "../components/sidebar.js";
import { renderMailList } from "../components/mailList.js";
import { renderMailReader } from "../components/mailReader.js";

// Datos de relleno para visualizar la interfaz base sin conectar cuentas reales.
const DEMO_FOLDERS = [
  { id: "inbox", label: "Bandeja de entrada", count: 3 },
  { id: "sent", label: "Enviados", count: 0 },
  { id: "drafts", label: "Borradores", count: 0 },
  { id: "archive", label: "Archivados", count: 0 },
  { id: "trash", label: "Papelera", count: 0 },
];

const DEMO_ACCOUNTS = [
  { email: "usuario@gmail.com", provider: "Gmail", color: "#ea4335" },
  { email: "trabajo@outlook.com", provider: "Outlook", color: "#0078d4" },
  { email: "contacto@dominio.com", provider: "IMAP", color: "#0f766e" },
];

const DEMO_EMAILS = [
  {
    id: "mail-1",
    folderId: "inbox",
    fromName: "Equipo GestorMail",
    fromEmail: "hola@gestormail.local",
    toEmail: "usuario@gmail.com",
    provider: "Gmail",
    date: "10:24",
    dateFull: "Hoy, 10:24",
    unread: true,
    subject: "Bienvenido a la estructura inicial de GestorMail",
    snippet: "Esta pantalla base muestra las tres zonas principales del cliente...",
    body:
      "Hola,\n\n" +
      "Esta es la pantalla base de GestorMail con datos de relleno para validar el diseño de tres columnas: menú lateral, lista de correos y panel de lectura.\n\n" +
      "En la Fase 1 se conectará la primera cuenta de Gmail junto con la lectura, respuesta y envío real de mensajes.",
  },
  {
    id: "mail-2",
    folderId: "inbox",
    fromName: "Laura Méndez",
    fromEmail: "laura.mendez@ejemplo.com",
    toEmail: "trabajo@outlook.com",
    provider: "Outlook",
    date: "09:15",
    dateFull: "Hoy, 09:15",
    unread: true,
    subject: "Revisión de propuesta para el viernes",
    snippet: "Te comparto los puntos pendientes antes de la reunión semanal...",
    body:
      "Buenos días,\n\n" +
      "Te comparto los puntos pendientes para revisar antes de la reunión semanal del viernes.\n\n" +
      "Cuando implementes las plantillas en la Fase 3, podrás responder mensajes frecuentes como este en un clic.",
  },
  {
    id: "mail-3",
    folderId: "inbox",
    fromName: "Boletín Técnico",
    fromEmail: "noticias@boletin.ejemplo",
    toEmail: "contacto@dominio.com",
    provider: "IMAP",
    date: "Ayer",
    dateFull: "Ayer, 18:40",
    unread: true,
    subject: "Resumen semanal de desarrollo escritorio",
    snippet: "Novedades sobre aplicaciones locales con SQLite y JavaScript...",
    body:
      "Resumen de la semana:\n\n" +
      "1. Aplicaciones ligeras con Tauri v2 y JavaScript puro.\n" +
      "2. Almacenamiento local seguro con SQLite.\n" +
      "3. Organización modular para proyectos de portafolio.",
  },
  {
    id: "mail-4",
    folderId: "inbox",
    fromName: "Carlos Navarro",
    fromEmail: "c.navarro@ejemplo.com",
    toEmail: "usuario@gmail.com",
    provider: "Gmail",
    date: "12 dic",
    dateFull: "12 dic, 14:05",
    unread: false,
    subject: "Confirmación de agenda",
    snippet: "Perfecto, quedamos el martes por la tarde para comentarlo...",
    body:
      "Hola,\n\n" +
      "Perfecto, quedamos el martes por la tarde para comentar los detalles del proyecto.\n\n" +
      "Un saludo,\nCarlos",
  },
];

/**
 * Monta la vista principal de tres zonas y gestiona la selección de carpeta y correo de muestra.
 * @param {HTMLElement} container
 * @param {{ ready: boolean, text: string }} dbStatus
 */
export function mountInboxPage(container, dbStatus) {
  const state = {
    activeFolderId: "inbox",
    selectedEmailId: DEMO_EMAILS[0].id,
  };

  function render() {
    const activeFolder =
      DEMO_FOLDERS.find((folder) => folder.id === state.activeFolderId) ??
      DEMO_FOLDERS[0];
    const visibleEmails = DEMO_EMAILS.filter(
      (mail) => mail.folderId === state.activeFolderId
    );
    const selectedEmail =
      visibleEmails.find((mail) => mail.id === state.selectedEmailId) ??
      visibleEmails[0] ??
      null;

    container.innerHTML = `
      <div class="app-shell">
        ${renderSidebar({
          folders: DEMO_FOLDERS,
          activeFolderId: state.activeFolderId,
          accounts: DEMO_ACCOUNTS,
          dbStatus,
        })}
        ${renderMailList({
          folderTitle: activeFolder.label,
          emails: visibleEmails,
          selectedEmailId: selectedEmail ? selectedEmail.id : null,
        })}
        ${renderMailReader(selectedEmail)}
      </div>
    `;
  }

  // Delegación de eventos para cambiar carpeta o correo seleccionado sin reescribir listeners.
  container.addEventListener("click", (event) => {
    const folderBtn = event.target.closest("[data-folder-id]");
    if (folderBtn) {
      state.activeFolderId = folderBtn.dataset.folderId;
      const firstInFolder = DEMO_EMAILS.find(
        (mail) => mail.folderId === state.activeFolderId
      );
      state.selectedEmailId = firstInFolder ? firstInFolder.id : null;
      render();
      return;
    }

    const mailBtn = event.target.closest("[data-mail-id]");
    if (mailBtn) {
      state.selectedEmailId = mailBtn.dataset.mailId;
      render();
    }
  });

  render();
}
