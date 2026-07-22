// Copies files that are loaded at runtime via a string path (script.src,
// img.src, etc.) rather than a static import/`new URL()` reference. Vite
// can't see those paths, so it won't bundle or copy them — they must live
// in public/ under the exact same relative path the runtime code requests.
// Runs automatically before `vite build` via the npm "prebuild" hook.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const files = [
  "logo.svg",
  "three.min.js",
  "js/vendor/matter.min.js",
  "js/ion-animations.js",
  "js/worksheet-generator.js",
];

for (const relPath of files) {
  const src = join(root, relPath);
  const dest = join(root, "public", relPath);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
}

console.log(`Synced ${files.length} runtime asset(s) into public/`);
