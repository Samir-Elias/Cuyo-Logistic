/**
 * Registro de consultas de la web de Logística Cuyo → Google Sheets.
 *
 * Instalación: ver docs/registro-de-consultas.md
 * Se puede usar como proyecto INDEPENDIENTE (script.google.com) que escribe en una planilla
 * existente (por ejemplo la de Liquid Solutions), en su propia pestaña, sin tocar otros scripts.
 * 1) Completar SPREADSHEET_ID (el código largo de la URL de la planilla) y TOKEN.
 * 2) Implementar → Nueva implementación → Aplicación web → Ejecutar como: Yo · Acceso: Cualquier usuario.
 */

const TOKEN = 'CAMBIAR-POR-UNA-CLAVE-LARGA';
// ID de la planilla: https://docs.google.com/spreadsheets/d/ESTE_CODIGO/edit
// Si se deja vacío, usa la planilla a la que está vinculado el script.
const SPREADSHEET_ID = '';
const SHEET_NAME = 'Logística Cuyo';
const TZ = 'America/Argentina/Mendoza';

const HEADERS = [
  'Fecha', 'Canal', 'Desde', 'Nombre / Empresa', 'Email', 'Teléfono', 'Servicio',
  'Mensaje', 'Dispositivo', 'País', 'Ciudad', 'Vino desde', 'Campaña', 'Página',
];

const CHANNEL = { whatsapp: 'WhatsApp', phone: 'Teléfono', email: 'Email', form: 'Formulario → WhatsApp' };

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad json' });
  }
  if (!body || body.token !== TOKEN) return json_({ ok: false, error: 'unauthorized' });

  const l = body.lead || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    const fecha = l.ts ? Utilities.formatDate(new Date(l.ts), TZ, 'yyyy-MM-dd HH:mm:ss') : '';
    sh.appendRow([
      fecha, CHANNEL[l.channel] || l.channel, l.source, l.name, l.email, l.phone, l.service,
      l.message, l.device, l.country, l.city, l.referrer, l.utm, l.page,
    ].map(safe_));
    SpreadsheetApp.flush(); // la consulta queda escrita antes de seguir
    // El contador nunca frena el registro: si falla, la consulta ya quedó guardada arriba.
    try { resumen_(ss, sh); SpreadsheetApp.flush(); } catch (err) { console.error(err); }
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Contador: rehace la pestaña "Logística Cuyo · Resumen" con las consultas por mes y por botón.
function resumen_(ss, sh) {
  const tz = ss.getSpreadsheetTimeZone();
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues();
  const cols = [CHANNEL.whatsapp, CHANNEL.form, CHANNEL.phone, CHANNEL.email];
  const meses = {}, desde = {}, total = [0, 0, 0, 0];
  rows.forEach(function (r) {
    const mes = Object.prototype.toString.call(r[0]) === '[object Date]' ? Utilities.formatDate(r[0], tz, 'yyyy-MM') : String(r[0]).slice(0, 7);
    const c = cols.indexOf(r[1]);
    if (!mes || c < 0) return;
    desde[r[2]] = (desde[r[2]] || 0) + 1;
    // Los botones que aparecen después de enviar el formulario son la misma consulta: no suman de nuevo.
    if (r[2] === 'formulario-reintento') return;
    (meses[mes] = meses[mes] || [0, 0, 0, 0])[c]++;
    total[c]++;
  });
  const sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
  const out = [['Mes', 'WhatsApp', 'Formulario', 'Teléfono', 'Email', 'Total'], ['TOTAL'].concat(total, sum(total))];
  // El apóstrofo evita que Sheets convierta "2026-12" en una fecha.
  Object.keys(meses).sort().reverse().forEach(function (m) { out.push(["'" + m].concat(meses[m], sum(meses[m]))); });
  out.push(['', '', '', '', '', ''], ['Desde qué botón', 'Consultas', '', '', '', '']);
  const titulo2 = out.length;
  Object.keys(desde).sort(function (a, b) { return desde[b] - desde[a]; }).forEach(function (k) { out.push([safe_(k), desde[k], '', '', '', '']); });

  const name = SHEET_NAME + ' · Resumen';
  const res = ss.getSheetByName(name) || ss.insertSheet(name);
  res.clear();
  res.getRange(1, 1, out.length, 6).setValues(out);
  [1, 2, titulo2].forEach(function (n) { res.getRange(n, 1, 1, 6).setFontWeight('bold'); });
  res.getRange(1, 8).setValue('Esta pestaña se rehace sola con cada consulta: lo que se escriba acá se borra.');
}

// Evita que un texto que empieza con = + - @ se interprete como fórmula.
function safe_(v) {
  const s = v == null ? '' : String(v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
