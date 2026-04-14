// =============================================================================
// Language Controller — Norwegian single-locale (nb)
// =============================================================================

import { translations } from "../data/translations.js";

const LANG = "nb";

export const elementLocales = {};
export const ionLocales = {};

// ── Public API ──

/** Lookup a translated string by dot-path key, e.g. t("nav.table", "Fallback") */
export function t(key, fallback) {
  const parts = key.split(".");
  let val = translations[LANG];
  for (const p of parts) {
    if (val == null) break;
    val = val[p];
  }
  return val != null ? val : (fallback !== undefined ? fallback : key);
}

export function getLang() {
  return LANG;
}

export function onLangChange() {
  // No-op: single language, no switching.
}

export function registerCacheCleanup() {
  // No-op: single language, no cache invalidation needed.
}

// ── DOM translation ──

export function applyStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
  });
}

// ── Init ──

export function initLangController() {
  document.documentElement.lang = "nb";
  applyStaticTranslations();
}
