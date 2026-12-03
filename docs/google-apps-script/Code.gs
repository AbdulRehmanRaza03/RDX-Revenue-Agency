/**
 * RDX Revenue Agency — Lead Form Handler (Google Apps Script)
 *
 * ============================================================================
 * CONFIG — EDIT THESE VALUES BEFORE DEPLOYING
 * ============================================================================
 */

var CONFIG = {
  // The email address that receives new-lead notifications (official RDX email).
  RECIPIENT_EMAIL: "rdxrevenueagency@gmail.com",

  // The name of the Google Spreadsheet and the tab (sheet) inside it.
  SPREADSHEET_NAME: "RDX Leads",
  SHEET_NAME: "Leads",

  // Shared secret token. The web app's server-side proxy adds this token.
  // This token is NOT a true secret if the site is deployed as a purely static
  // front end (it would be visible in browser code). Change this to a long
  // random string.
  SHARED_TOKEN: "CHANGE_ME_TO_A_LONG_RANDOM_STRING",

  // When true, send a short professional confirmation email to the lead.
  SEND_AUTO_REPLY: true,
};

var CACHE = CacheService.getScriptCache();

var PROSPECT_HEADERS = [
  "Timestamp",
  "Full Name",
  "Work Email",
  "Company",
  "Role",
  "Selected Offer",
  "Message",
  "Consent",
  "Source Page",
  "User Agent",
  "IP",
  "Status",
];

// ============================================================================
// WEB APP ENTRY POINT
// ============================================================================

/**
 * Handle POST to the deployed Web App.
 * The browser sends Content-Type text/plain with a JSON string body to avoid a
 * CORS preflight. This function parses it and processes the lead.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    // Can't acquire lock — still proceed, just without mutual exclusion.
  }

  var result;
  try {
    result = processRequest(e);
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Also handle GET so we can respond to a harmless health/ping check and to the
 * Apps Script redirect after initial deployment.
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: "RDX lead endpoint" }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ============================================================================
// REQUEST PROCESSING
// ============================================================================

function processRequest(e) {
  var data = parseBody(e);

  // Shared-secret token check.
  if (String(data.token || "") !== CONFIG.SHARED_TOKEN) {
    return { ok: false, error: "unauthorized" };
  }

  // Honeypot: bots that fill the hidden field are rejected (treated as success
  // to not reveal the trap).
  if (data.website && String(data.website).length > 0) {
    return { ok: true, ignored: true };
  }

  // Server-side duplicate / rate check via CacheService (same email within a
  // short window).
  var email = String(data.work_email || "").trim().toLowerCase();
  if (email) {
    var cacheKey = "lead_" + email;
    if (CACHE.get(cacheKey)) {
      return { ok: false, error: "duplicate", message: "Duplicate submission." };
    }
    CACHE.put(cacheKey, "1", 300); // 5 minutes
  }

  // Validate required fields + email format + length.
  var name = clean(data.full_name, 200);
  var workEmail = clean(data.work_email, 254);
  var company = clean(data.company_name, 200);
  var role = clean(data.role, 200);
  var offer = clean(data.selected_offer, 200);
  var message = clean(data.message, 2000);
  var consent = data.consent_given === true || data.consent_given === "true";
  var sourcePage = clean(data.source_page, 500);
  var userAgent = clean(data.user_agent, 500);
  var ip = clean(data.ip, 100);

  if (!name || !workEmail) {
    return { ok: false, error: "validation", message: "Name and email are required." };
  }
  if (!isValidEmail(workEmail)) {
    return { ok: false, error: "validation", message: "Invalid email." };
  }
  if (!consent) {
    return { ok: false, error: "validation", message: "Consent required." };
  }

  // Prepare row values (formula-injection sanitization).
  var row = [
    new Date(),
    name,
    workEmail,
    company,
    role,
    offer,
    message,
    consent ? "Yes" : "No",
    sourcePage,
    userAgent,
    ip,
    "New",
  ].map(sanitizeCell);

  // Run email + sheet independently; neither failure loses the other.
  var emailOk = true;
  var sheetOk = true;
  var emailErr = "";
  var sheetErr = "";

  try {
    sendNotificationEmail(name, workEmail, company, role, offer, message);
  } catch (err) {
    emailOk = false;
    emailErr = err && err.message ? String(err.message) : "email error";
  }

  try {
    appendToSheet(row);
  } catch (err) {
    sheetOk = false;
    sheetErr = err && err.message ? String(err.message) : "sheet error";
  }

  // Optional auto-reply to the lead.
  if (CONFIG.SEND_AUTO_REPLY) {
    try {
      sendAutoReply(workEmail, name);
    } catch (ignored) {
      // Auto-reply failure is non-fatal.
    }
  }

  var anyFailure = !emailOk || !sheetOk;
  var status = anyFailure ? "partial_error" : "ok";

  // If BOTH email and sheet failed, this is a real failure worth surfacing.
  if (!emailOk && !sheetOk) {
    status = "error";
  }

  return {
    ok: status === "ok",
    status: status,
    email: emailOk,
    sheet: sheetOk,
    message: anyFailure
      ? "Partial delivery: " + (emailOk ? "" : "email failed(" + emailErr + "); ") + (sheetOk ? "" : "sheet failed(" + sheetErr + ")")
      : "ok",
  };
}

// ============================================================================
// HELPERS
// ============================================================================

function parseBody(e) {
  if (!e) return {};
  var post = e.postData;
  if (!post) {
    // Some clients send params via query string for GET; not our path.
    return e.parameter || {};
  }
  var raw = "";
  try {
    raw = post.contents || "";
    // If posted as form-encoded (rare here), convert from e.parameters.
  } catch (e) {
    raw = "";
  }
  try {
    var parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (err) {
    return {};
  }
}

function clean(value, maxLen) {
  if (value === null || value === undefined) return "";
  var s = String(value).replace(/\s+/g, " ").trim();
  if (s.length > maxLen) s = s.substring(0, maxLen);
  return s;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Prevent formula injection in Google Sheets. Cells that begin with =, +, -, or
 * @ are prefixed with an apostrophe so they are stored as text.
 */
function sanitizeCell(value) {
  var s = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function appendToSheet(row) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
  } catch (err) {
    ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID") || "");
  }
  var sheet = getOrCreateSheet(ss);
  ensureHeaders(sheet);
  sheet.appendRow(row);
}

function getOrCreateSheet(ss) {
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  return sheet;
}

function ensureHeaders(sheet) {
  var range = sheet.getRange(1, 1, 1, PROSPECT_HEADERS.length);
  var values = range.getValues();
  var empty = values.length === 0 || values[0].every(function (c) { return !c; });
  if (empty) {
    range.setValues([PROSPECT_HEADERS]);
    sheet.getRange(1, 1, 1, PROSPECT_HEADERS.length).setFontWeight("bold");
  }
}

function sendNotificationEmail(name, email, company, role, offer, message) {
  var subject = "New Lead (" + (offer || "General") + ") — " + (company || "No company") + " — " + name;
  var body = [
    "A new lead was submitted on the RDX Revenue Agency website.",
    "",
    "Name: " + name,
    "Email: " + email,
    "Company: " + (company || "—"),
    "Role: " + (role || "—"),
    "Selected Offer: " + (offer || "General Inquiry"),
    "",
    "Message:",
    message || "—",
    "",
    "Reply directly to this email to contact the lead.",
  ].join("\n");

  MailApp.sendEmail({
    to: CONFIG.RECIPIENT_EMAIL,
    subject: subject,
    body: body,
    replyTo: email,
  });
}

function sendAutoReply(toEmail, name) {
  var subject = "We received your inquiry — RDX Revenue Agency";
  var body = [
    "Hi " + (name || "there") + ",",
    "",
    "Thank you for reaching out to RDX Revenue Agency. We have received your details and will review them shortly.",
    "",
    "This is an automated confirmation. We will follow up by email if we need anything further.",
    "",
    "Best regards,",
    "RDX Revenue Agency",
  ].join("\n");

  MailApp.sendEmail({
    to: toEmail,
    subject: subject,
    body: body,
  });
}
