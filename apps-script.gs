// Google Sheet > Extensions > Apps Script, paste this.
// Deploy > New deployment > Web app > Execute as: Me, Access: Anyone.
const sheet = () => SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
const json = (data) => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
// Prevent spreadsheet formula injection
const clean = (v, max) => String(v || "").slice(0, max).replace(/^[=+\-@]/, "'$&");

function doGet() {
  const rows = sheet().getDataRange().getValues().filter((r) => r[1]);
  return json(rows.reverse().slice(0, 200).map(([, name, attend, message]) => ({ name, attend, message })));
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (!d.name || !d.message) return json({ ok: false });
  sheet().appendRow([new Date(), clean(d.name, 80), clean(d.attend, 20), clean(d.message, 500)]);
  return json({ ok: true });
}
