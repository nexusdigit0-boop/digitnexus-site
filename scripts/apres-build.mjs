/**
 * Lancé automatiquement après `npm run build`.
 * Sur Windows, Next.js range certains fichiers de préchargement dans des sous-dossiers
 * (__next.services/__PAGE__.txt) alors que le navigateur demande __next.services.__PAGE__.txt.
 * On les recopie au bon nom pour que la navigation reste instantanée. Sous Linux (Vercel), rien à faire.
 */
import { copyFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

let copied = 0;
function flatten(dir, folder, prefix) {
  for (const e of readdirSync(folder, { withFileTypes: true })) {
    const name = `${prefix}.${e.name}`;
    if (e.isDirectory()) flatten(dir, join(folder, e.name), name);
    else { copyFileSync(join(folder, e.name), join(dir, name)); copied++; }
  }
}
function visit(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    if (e.name.startsWith("__next.")) flatten(dir, join(dir, e.name), e.name);
    else visit(join(dir, e.name));
  }
}
visit("out");
console.log(`Préchargement : ${copied} fichier(s) ajusté(s).`);
