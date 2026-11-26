// Menyerahkan situs Dompet Keluarga: menyalin folder app/ dan screenshots/
// yang ada di sebelah file ini ke direktori keluaran, lalu menulis
// dossier.json di sana dengan pustaka dossier bawaan kit.

import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const folderRepo = dirname(fileURLToPath(import.meta.url));
const folderKeluar = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

await mkdir(join(folderKeluar, "app"), { recursive: true });
await mkdir(join(folderKeluar, "screenshots"), { recursive: true });

await cp(join(folderRepo, "app"), join(folderKeluar, "app"), { recursive: true });
await cp(join(folderRepo, "screenshots"), join(folderKeluar, "screenshots"), { recursive: true });

const dossier = buildDossier(folderKeluar, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});

await writeFile(join(folderKeluar, "dossier.json"), dossier);
