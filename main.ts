import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './app/vendor/makefun-frontend.ts';

const repoRoot = resolve(fileURLToPath(new URL('.', import.meta.url)));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appSource = join(repoRoot, 'app');
const screenshotsSource = join(repoRoot, 'screenshots');
const appOutput = join(outputDir, 'app');
const screenshotsOutput = join(outputDir, 'screenshots');
const dossierOutput = join(outputDir, 'dossier.json');

function ensureOutputDirectories() {
  mkdirSync(outputDir, { recursive: true });
  mkdirSync(screenshotsOutput, { recursive: true });
}

function copyStaticAssets() {
  cpSync(appSource, appOutput, { recursive: true });
  if (existsSync(screenshotsSource)) {
    cpSync(screenshotsSource, screenshotsOutput, { recursive: true });
  }
}

function writeDossier() {
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(dossierOutput, dossier);
}

ensureOutputDirectories();
copyStaticAssets();
writeDossier();
