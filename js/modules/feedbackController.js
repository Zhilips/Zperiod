const FEEDBACK_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1470782870527414455/0c9YPJ-nWeAQ3FDyO7xou9TivkdrPWGmtISAS4MRyY9RKldhtsqekHfbPuhuYIMyVduU";

export const SUCCESS_ICON_SVG =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

export async function submitSuggestion(text, options = {}) {
  const trimmed = text?.trim();
  if (!trimmed) return false;

  const { source = "Atomix" } = options;
  const sourceLabel = source ? ` from ${source}` : "";

  try {
    await fetch(FEEDBACK_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `📬 **New Suggestion${sourceLabel}**\n> ${trimmed}\n\n_Sent at ${new Date().toLocaleString()}_`,
      }),
    });
    return true;
  } catch {
    return false;
  }
}

export function flashSentState(button, options = {}) {
  if (!button) return;

  const {
    successClass = "sent",
    duration = 1000,
    originalHTML,
    successHTML,
    onReset,
  } = options;

  button.classList.add(successClass);
  if (successHTML) {
    button.innerHTML = successHTML;
  }

  window.setTimeout(() => {
    button.classList.remove(successClass);
    if (originalHTML) {
      button.innerHTML = originalHTML;
    }
    if (typeof onReset === "function") onReset();
  }, duration);
}
