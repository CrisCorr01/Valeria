// Pega este código en Apps Script (ver LEEME-REGISTRO.md).
const NOTIFY_EMAIL = ""; // opcional: tu correo para recibir un aviso en cada apertura nueva; vacío = sin correo

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Fecha y hora (hoja)", "Evento", "Día", "Título", "Primera vez", "Total abiertos", "Días abiertos", "Fecha del dispositivo", "Nota"]);
    sheet.setFrozenRows(1);
  }
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput("bad"); }
  sheet.appendRow([new Date(), d.type || "", d.day || "", d.title || "", d.firstTime === undefined ? "" : (d.firstTime ? "Sí" : "No, la volvió a abrir"),
    d.totalOpened || 0, d.openedDays || "", d.deviceDate || "", d.note || ""]);
  if (NOTIFY_EMAIL && d.type === "open" && d.firstTime) {
    MailApp.sendEmail(NOTIFY_EMAIL, "Abrió el día " + d.day, "Abrió: " + d.title + "\nLlevan " + d.totalOpened + " de 24.");
  }
  return ContentService.createTextOutput("ok");
}
