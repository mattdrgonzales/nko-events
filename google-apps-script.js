/**
 * Google Apps Script — No Ka 'Oi Quote Form Handler
 *
 * SETUP:
 * 1. Create a new Google Sheet (this will be your CRM)
 * 2. Add these headers to Row 1:
 *    Timestamp | Name | Phone | Email | Services | Event Address | Start Date | End Date | Hours Needed | Message
 * 3. Open Extensions > Apps Script
 * 4. Paste this entire file and save
 * 5. Click Deploy > New Deployment > Web App
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Copy the Web App URL and add it as GOOGLE_SHEETS_WEBHOOK_URL in Vercel env vars
 *
 * NOTIFICATION EMAIL:
 * Change the email address below to your friend's email (or multiple).
 */

var NOTIFICATION_EMAIL = "nokaoieventservices@gmail.com";

var SERVICE_LABELS = {
  "waste-management": "Waste Collection & Removal",
  "field-cleanup-staffing": "On-Site Cleanup Staffing",
  "setup-teardown": "Set-Up & Tear-Down",
  "pressure-washing": "Pressure Washing & Interior",
};

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet =
      SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Map service slugs to labels
    var services = (data.services || [])
      .map(function (s) {
        return SERVICE_LABELS[s] || s;
      })
      .join(", ");

    // Append row to sheet
    sheet.appendRow([
      new Date().toLocaleString("en-US", {
        timeZone: "America/Los_Angeles",
      }),
      data.name || "",
      data.phone || "",
      data.email || "",
      services,
      data.event_address || "",
      data.start_date || "",
      data.end_date || "",
      data.time_frame || "",
      data.message || "",
    ]);

    // Send email notification
    var subject = "New Quote Request — " + data.name + " — " + services;

    var body = "New quote request from the NKO website:\n\n";
    body += "Name: " + data.name + "\n";
    body += "Phone: " + data.phone + "\n";
    body += "Email: " + data.email + "\n";
    body += "Services: " + services + "\n";
    body += "Event Address: " + (data.event_address || "Not provided") + "\n";
    body += "Start Date: " + (data.start_date || "Not provided") + "\n";
    body += "End Date: " + (data.end_date || "Not provided") + "\n";
    body += "Hours Needed: " + (data.time_frame || "Not specified") + "\n";
    body += "Message: " + (data.message || "None") + "\n";

    MailApp.sendEmail(NOTIFICATION_EMAIL, subject, body);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    "NKO Quote webhook is active."
  ).setMimeType(ContentService.MimeType.TEXT);
}
