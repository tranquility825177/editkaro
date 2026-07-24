/**
 * Editkaro.in — Google Apps Script Web App
 * -----------------------------------------
 * Receives POSTs from the home-page email collector and the contact form,
 * and appends each submission as a new row in a Google Sheet.
 *
 * SETUP
 * 1. Create a new Google Sheet. Add two tabs named exactly:
 *      "Newsletter"  with header row: Timestamp | Email
 *      "Contact"     with header row: Timestamp | Name | Email | Phone | Message
 * 2. In the Sheet, go to Extensions > Apps Script and paste this file's
 *    contents in as Code.gs.
 * 3. Click Deploy > New deployment > select type "Web app".
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the deployment URL and paste it into js/forms.js as
 *    EMAIL_ENDPOINT and CONTACT_ENDPOINT.
 */

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.type === 'newsletter') {
      const sheet = ss.getSheetByName('Newsletter');
      sheet.appendRow([new Date(), data.email]);
    } else if (data.type === 'contact') {
      const sheet = ss.getSheetByName('Contact');
      sheet.appendRow([new Date(), data.name, data.email, data.phone, data.message]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
