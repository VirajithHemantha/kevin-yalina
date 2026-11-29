// Saves the website's RSVPs and wishes into this Google Sheet.
// Paste into the sheet's Extensions > Apps Script, then deploy as a Web app.

const TABS = {
  rsvp: { name: "RSVP", headers: ["Date", "Name", "Attendance", "Guests", "Message"] },
  wish: { name: "Wishes", headers: ["Date", "Name", "Message", "Hide"] },
};

function getTab(type) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const tab = TABS[type];
  let sheet = book.getSheetByName(tab.name);
  if (!sheet) {
    sheet = book.insertSheet(tab.name);
    sheet.appendRow(tab.headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Limit the length, and stop text such as =IMPORTXML(...) from running as a formula
function clean(value, max) {
  const text = String(value || "").trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// The website sends a new RSVP or wish
function doPost(e) {
  const p = (e && e.parameter) || {};
  const name = clean(p.name, 80);
  const msg = clean(p.msg, 1000);

  if (!TABS.hasOwnProperty(p.type) || !name || (p.type === "wish" && !msg)) {
    return json({ ok: false });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // two guests sending at the same moment
  try {
    const row =
      p.type === "rsvp"
        ? [new Date(), name, clean(p.attend, 30), clean(p.count, 5), msg]
        : [new Date(), name, msg, ""];
    getTab(p.type).appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

// The website asks for the wishes to show. RSVPs are never sent out.
function doGet() {
  const rows = getTab("wish").getDataRange().getValues().slice(1);
  const wishes = rows
    .filter((r) => r[1] && !String(r[3]).trim()) // type anything in "Hide" to remove a wish from the site
    .map((r) => ({ at: new Date(r[0]).getTime(), name: String(r[1]), msg: String(r[2]) }))
    .reverse()
    .slice(0, 200);
  return json({ ok: true, wishes });
}

// Optional: run once from the editor to create both tabs and grant permission
function setup() {
  getTab("rsvp");
  getTab("wish");
}
