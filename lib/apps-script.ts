/**
 * Server-only configuration for the primary lead channel (Google Apps Script).
 * The shared secret token is read from the server environment and is NEVER
 * exposed to the browser.
 */

export function getAppsScriptConfig() {
  return {
    endpoint: process.env.APPS_SCRIPT_URL ?? "",
    token: process.env.APPS_SCRIPT_TOKEN ?? "",
  };
}

export function isAppsScriptConfigured(): boolean {
  const { endpoint, token } = getAppsScriptConfig();
  return Boolean(endpoint && token);
}
