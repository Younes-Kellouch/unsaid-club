/**
 * UNSAID waitlist — Google Apps Script backend (free).
 * 1. Create a Google Sheet named "UNSAID waitlist".
 * 2. Extensions > Apps Script, paste this whole file, Save.
 * 3. Deploy > New deployment > type "Web app":
 *      Execute as: Me    Who has access: Anyone
 * 4. Copy the Web app URL and paste it into SIGNUP_URL in index.html.
 */
const SHEET_NAME = 'Signups';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const email = String(data.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: 'invalid email' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(['Member #', 'Email', 'Instagram', 'Phone', 'Source', 'Signed up (UTC)']);
      sh.setFrozenRows(1);
    }

    // Already on the list? Return their existing number.
    const last = sh.getLastRow();
    if (last > 1) {
      const emails = sh.getRange(2, 2, last - 1, 1).getValues();
      for (let i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).toLowerCase() === email) {
          return json({ ok: true, member: sh.getRange(i + 2, 1).getValue(), existing: true });
        }
      }
    }

    const member = last; // header is row 1, so first signup = #1
    sh.appendRow([member, email, clip(data.instagram), clip(data.phone), clip(data.source), new Date()]);
    return json({ ok: true, member: member });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function clip(v) { return String(v || '').slice(0, 120); }
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
