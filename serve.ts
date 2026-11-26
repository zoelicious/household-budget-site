// Server kecil untuk mencoba situs di komputer sendiri.
// Jalankan: node serve.ts --port 8080
// Lalu buka alamat yang tercetak di terminal.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, resolve, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const folderApp = resolve(join(fileURLToPath(new URL(".", import.meta.url)), "app"));
const argumen = process.argv.slice(2);
const posisiPort = argumen.indexOf("--port");
const diminta = posisiPort === -1 ? 8080 : Number(argumen[posisiPort + 1]);
const port = Number.isInteger(diminta) && diminta > 0 && diminta < 65536 ? diminta : 8080;

const tipe = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const server = createServer(async (permintaan, jawaban) => {
  let jalur = "/";
  try {
    jalur = decodeURIComponent(new URL(permintaan.url ?? "/", "http://localhost").pathname);
  } catch {
    jawaban.writeHead(400).end("alamat tidak bisa dibaca");
    return;
  }
  if (jalur.endsWith("/")) jalur += "index.html";
  const berkas = resolve(join(folderApp, normalize(jalur)));
  if (berkas !== folderApp && !berkas.startsWith(folderApp + "/")) {
    jawaban.writeHead(403).end("tidak diizinkan");
    return;
  }
  try {
    const isi = await readFile(berkas);
    jawaban.writeHead(200, {
      "content-type": tipe[extname(berkas).toLowerCase()] ?? "application/octet-stream",
      "content-length": isi.length,
      "cache-control": "no-store",
    });
    jawaban.end(isi);
  } catch {
    jawaban.writeHead(404).end("tidak ketemu");
  }
});

server.listen(port, () => {
  console.log("Dompet Keluarga jalan di http://localhost:" + port);
});
