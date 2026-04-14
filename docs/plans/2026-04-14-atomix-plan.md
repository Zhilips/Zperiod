# Atomix Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a Norwegian (bokmal) periodic table app for 8.-10. klasse students, forked from Zperiod.

**Architecture:** Clone Zperiod, keep the i18n `t()` function but strip it to a single Norwegian locale. Replace all English UI strings, element data, and ion data with Norwegian translations at 8.-10. klasse reading level. Rebrand to "Atomix" and deploy to Vercel.

**Tech Stack:** Vite, vanilla JS, Three.js (3D atoms), Vercel hosting.

---

## Key Files Reference

- `js/data/locales/ui/en.js` — 721 lines, all UI strings (buttons, labels, tooltips, tutorials)
- `js/data/elementsData.js` — 10,788 lines, all 118 elements (names, types, phases, properties)
- `en_source.json` — 2,291 lines, element locale data (history, STSE, uses, hazards)
- `js/data/ionsData.js` — 2,285 lines, all ion definitions with custom display data
- `js/modules/langController.js` — 314 lines, i18n controller with locale loaders
- `js/data/translations.js` — aggregator that imports all UI locales
- `index.html` — main HTML with SEO metadata and analytics scripts
- `script.js` — app entry point

---

### Task 1: Clone repo and initialize project

**Files:**
- Create: local clone of `Zhilips/Zperiod`

**Step 1: Clone the repo into the project directory**

```bash
cd /Users/kennethbareksten/Koding/periodic
git clone https://github.com/Zhilips/Zperiod.git .
```

Note: Clone into the existing directory (which only has `.claude/`).

**Step 2: Install dependencies**

```bash
npm install
```

**Step 3: Verify the dev server starts**

```bash
npm run dev
```

Expected: Vite dev server starts on localhost.

**Step 4: Commit baseline**

```bash
git checkout -b atomix-norsk
git add -A
git commit -m "chore: baseline clone of Zperiod"
```

---

### Task 2: Remove other locales and simplify i18n

**Files:**
- Delete: `js/data/locales/fr.js`, `js/data/locales/ru.js`, `js/data/locales/fa.js`, `js/data/locales/ur.js`, `js/data/locales/tl.js`, `js/data/locales/zh.js`, `js/data/locales/zhHant.js`, `js/data/locales/zhHantUi.js`
- Delete: `js/data/locales/ui/fr.js`, `js/data/locales/ui/ru.js`, `js/data/locales/ui/fa.js`, `js/data/locales/ui/ur.js`, `js/data/locales/ui/tl.js`, `js/data/locales/ui/zh.js`, `js/data/locales/ui/zh-Hant.js`
- Delete: all files in `js/data/locales/ions/` except keep structure
- Modify: `js/data/translations.js` — only import `enUI`
- Modify: `js/modules/langController.js` — strip to single-language, remove locale loaders and language switching

**Step 1: Delete all non-English locale files**

```bash
# Element locales
rm -f js/data/locales/fr.js js/data/locales/ru.js js/data/locales/fa.js
rm -f js/data/locales/ur.js js/data/locales/tl.js js/data/locales/zh.js
rm -f js/data/locales/zhHant.js js/data/locales/zhHantUi.js

# UI locales
rm -f js/data/locales/ui/fr.js js/data/locales/ui/ru.js js/data/locales/ui/fa.js
rm -f js/data/locales/ui/ur.js js/data/locales/ui/tl.js js/data/locales/ui/zh.js
rm -f js/data/locales/ui/zh-Hant.js

# Ion locales
rm -rf js/data/locales/ions/
```

**Step 2: Simplify translations.js**

Replace content with:

```js
import { enUI } from "./locales/ui/en.js";

export const translations = {
  "nb": enUI,
};
```

**Step 3: Simplify langController.js**

Strip to minimal single-language controller. Remove all locale loaders, SUPPORTED array, language switching UI. Keep the `t()` function working with "nb" as the only language.

```js
import { translations } from "../data/translations.js";

const lang = "nb";

export const elementLocales = {};
export const ionLocales = {};

export function t(key) {
  const keys = key.split(".");
  let val = translations[lang];
  for (const k of keys) {
    if (val == null) return key;
    val = val[k];
  }
  return val ?? key;
}

export function getLang() { return lang; }

export function initLangController() {
  // Single language, no switching needed
  document.documentElement.lang = "nb";
}

export function onLangChange() { /* no-op */ }
export function registerCacheCleanup() { /* no-op */ }
```

Note: Some modules import `onLangChange`, `registerCacheCleanup`, and `t` from langController. Keep exports but simplify.

**Step 4: Find and remove language-switcher UI in index.html**

Search for language selector dropdown/button in `index.html` and remove or hide it.

**Step 5: Verify build works**

```bash
npm run dev
```

Expected: App loads without errors in console (English text still showing at this point).

**Step 6: Commit**

```bash
git add -A
git commit -m "chore: strip i18n to single Norwegian locale"
```

---

### Task 3: Translate UI strings to Norwegian

**Files:**
- Modify: `js/data/locales/ui/en.js` (rename export to `nbUI` or keep `enUI` name for compatibility)

**Step 1: Translate all ~721 lines of UI strings**

This is the largest UI translation task. Translate ALL strings in `js/data/locales/ui/en.js` to Norwegian bokmal, using language appropriate for 8.-10. klasse. Key sections:

- `nav` — Tabell, Ioner, Verktoy, Arbeidsark, Innstillinger
- `search` — Sok..., Ingen grunnstoff funnet
- `elementL1` through `elementL4` — all element detail labels
- `tools` — all chemistry tool names, descriptions, grades ("8.-10. klasse")
- `welcome` — Atomix branding, Norwegian intro text
- `changelog` — translate or remove
- `virtualLab` — all experiment descriptions
- `tutorials` — all tutorial step descriptions
- `assistant` — AI assistant strings
- `onboarding` — Norwegian welcome phrases ("Velkommen til Atomix" etc.)

Important translation guidelines:
- Use standard norske fagtermer: "grunnstoff", "atom", "molekyl", "mol", "elektron", "proton", "notron"
- "Grade 9-12" -> "8.-10. klasse"
- "Zperiod" -> "Atomix" everywhere
- Keep chemical formulas and symbols unchanged (H2O, NaCl, etc.)
- Use "du/deg" (informal) when addressing the student

**Step 2: Update translations.js import if export name changed**

**Step 3: Verify UI shows Norwegian text**

```bash
npm run dev
```

Browse all pages: table, ions, tools, settings. Verify Norwegian text appears.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: translate all UI strings to Norwegian bokmal"
```

---

### Task 4: Translate element data

**Files:**
- Modify: `js/data/elementsData.js` — translate `name`, `type`, `phaseAtSTP`, `commonIons` text for all 118 elements
- Modify: `en_source.json` — translate `history`, `stse`, `uses`, `hazards` for all 118 elements

**Step 1: Translate element names and basic properties in elementsData.js**

For each of the 118 elements, translate:
- `name`: Norwegian name (e.g., "Hydrogen" -> "Hydrogen", "Helium" -> "Helium", "Lithium" -> "Litium", "Carbon" -> "Karbon", "Nitrogen" -> "Nitrogen", "Oxygen" -> "Oksygen", etc.)
- `type`: "Other nonmetal" -> "Ikke-metall", "Noble gas" -> "Edelgass", "Alkali metal" -> "Alkalimetall", etc.
- `phaseAtSTP`: "Gas" -> "Gass", "Liquid" -> "Vaske", "Solid" -> "Fast stoff"
- `commonIons` text descriptions

Note: Many element names are the same or very similar in Norwegian. Chemical symbols (H, He, Li) stay the same.

**Step 2: Translate en_source.json**

For all 118 elements, translate:
- `history.discoveredBy` — keep names, translate surrounding text
- `stse` array — translate to Norwegian, simplify for 8.-10. klasse
- `uses` array — Norwegian translations
- `hazards` array — Norwegian translations

**Step 3: Verify element modal shows Norwegian**

Click several elements in the periodic table and verify all 4 detail levels show Norwegian text.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: translate element data to Norwegian"
```

---

### Task 5: Translate ion data

**Files:**
- Modify: `js/data/ionsData.js` — translate `name`, `customData` text fields for all ions

**Step 1: Translate ion names and display data**

For each ion in `ionsData.js`, translate:
- `name`: ion name to Norwegian
- `sectionName`, `groupName`: section/group headers
- `customData.level1` through `level4`: all descriptive text fields
- Keep chemical formulas, charges, and numeric values unchanged

**Step 2: Verify ions page shows Norwegian**

Navigate to the Ions tab. Click several ions and verify Norwegian text.

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: translate ion data to Norwegian"
```

---

### Task 6: Rebrand to Atomix

**Files:**
- Modify: `index.html` — title, meta tags, structured data, Open Graph
- Modify: `logo.svg` — update text if it contains "Zperiod"
- Modify: `js/data/locales/ui/en.js` — any remaining "Zperiod" references
- Modify: `package.json` — name field
- Modify: `robots.txt`, `sitemap.xml` — update URLs

**Step 1: Update index.html metadata**

- `<title>` -> "Atomix | Interaktivt Periodesystem for 8.-10. klasse"
- All `<meta>` descriptions -> Norwegian, Atomix branding
- `og:site_name` -> "Atomix"
- `og:locale` -> "nb_NO"
- Structured data: update name, description, educationalLevel
- Remove Clarity and Google Analytics scripts entirely

**Step 2: Update package.json**

```json
{
  "name": "atomix",
  ...
}
```

**Step 3: Update robots.txt and sitemap.xml**

Replace zperiod.app URLs with the Vercel deployment URL (or placeholder).

**Step 4: Check for any remaining "Zperiod" strings**

```bash
grep -ri "zperiod" --include="*.js" --include="*.html" --include="*.json" --include="*.css"
```

Replace all occurrences with "Atomix".

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: rebrand to Atomix with Norwegian metadata"
```

---

### Task 7: Clean up and verify build

**Files:**
- Delete: `fix_quotes.py`, `fix_quotes_2.py`, `fix_quotes_3.py`, `patch.js`, `patch.py`, `analyze_data.py` (utility scripts from original)
- Delete: `scripts/` directory (i18n generation scripts no longer needed)
- Delete: `test.html` if not needed
- Modify: `js/data/translations.js.tmp` — delete if exists

**Step 1: Remove unnecessary files**

```bash
rm -f fix_quotes.py fix_quotes_2.py fix_quotes_3.py patch.js patch.py analyze_data.py test.html
rm -f js/data/translations.js.tmp js/data/ionsData\ copy.js
rm -rf scripts/
```

**Step 2: Run build**

```bash
npm run build
```

Expected: Build succeeds with no errors.

**Step 3: Preview production build**

```bash
npm run preview
```

Browse the app thoroughly: periodic table, element modals (all 4 levels), ions page, all tools, settings.

**Step 4: Commit**

```bash
git add -A
git commit -m "chore: remove unused files and verify build"
```

---

### Task 8: Deploy to Vercel

**Step 1: Initialize git remote**

```bash
git remote set-url origin <new-repo-url>
# or create new repo on GitHub first
```

**Step 2: Deploy with Vercel**

```bash
npx vercel --yes
```

Or use Vercel dashboard to import the repo.

**Step 3: Verify live deployment**

Open the Vercel URL and verify the app works end-to-end.

**Step 4: Commit any Vercel config changes**

```bash
git add -A
git commit -m "chore: add Vercel deployment config"
```

---

## Execution Notes

- **Tasks 3, 4, 5 are the heavy lifting** — translating ~14,000 lines of content. These should be done by subagents in parallel since they modify different files.
- **Translation quality matters** — use standard Norwegian chemistry terminology, keep it accessible for 14-16 year olds.
- **Keep chemical formulas, symbols, and numbers unchanged** — only translate descriptive text.
- **The `t()` function** uses dot-notation keys like `t("nav.table")`. Ensure all keys remain identical; only values change.
