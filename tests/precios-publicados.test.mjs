// Guardiana de precios: se pone roja si un precio publicado deja de mostrarse en el sitio.
// Pedido de Patricio, 2026-12-14. Sin build: importa los datos (.ts, Node ≥23.6 les quita los tipos)
// y lee las páginas .astro, sin contar comentarios.
//
// Un precio nuevo, o uno que cambia de página, se anota en PUBLICADOS en el mismo commit.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { precios } from "../src/data/precios.ts";
import { services, serviceSlugs } from "../src/data/services.ts";

const PUBLICADOS = [
  "akashicos en /servicios/akashicos/",
  "animal en /comunicacion-animal/",
  "animal en /servicios/doula/",
  "ankh en /servicios/ankh/",
  "canal en /servicios/canal/",
  "especial333 en /servicios/especiales/",
  "rosas en /servicios/rosas/",
];

const PAGINAS = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "pages");
const PLANTILLA = "servicios/[slug].astro";

const sinComentarios = (s) => s.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, "").replace(/(?<![:\\])\/\/.*$/gm, "");
const leer = (archivo) => sinComentarios(readFileSync(join(PAGINAS, archivo), "utf8"));
const escapar = (s) => s.replace(/[$]/g, "\\$&");

// ¿La página lee `fuente` (una expresión regular) y se la pasa a lineasInversion, directo o por una constante?
function pinta(codigo, fuente) {
  if (new RegExp(`lineasInversion\\(\\s*${fuente}\\s*\\)`).test(codigo)) return true;
  const constantes = codigo.matchAll(new RegExp(`const\\s+([\\w$]+)\\s*=[^;\\n]*?${fuente}`, "g"));
  return [...constantes].some(([, v]) => new RegExp(`lineasInversion\\(\\s*${escapar(v)}\\s*\\)`).test(codigo));
}

const plantilla = leer(PLANTILLA);
const pintaServicio = pinta(plantilla, "precios\\[\\s*service\\.precio\\s*\\]");
const pintaPack = pinta(plantilla, "precios\\[\\s*service\\.pack\\??\\.precio\\s*\\]");

function mostrados() {
  const out = new Set();
  for (const slug of serviceSlugs) {
    const s = services[slug];
    if (pintaServicio && precios[s.precio]) out.add(`${s.precio} en /servicios/${slug}/`);
    if (pintaPack && precios[s.pack?.precio]) out.add(`${s.pack.precio} en /servicios/${slug}/`);
  }
  for (const archivo of readdirSync(PAGINAS, { recursive: true })) {
    if (!archivo.endsWith(".astro") || archivo.includes("[")) continue;
    const codigo = leer(archivo);
    const ruta = `/${archivo.replace(/(^|\/)index\.astro$|\.astro$/, "")}/`.replace("//", "/");
    for (const [, llave] of codigo.matchAll(/\bprecios\.([\w$]+)/g)) {
      if (precios[llave] && pinta(codigo, `precios\\.${escapar(llave)}(?![\\w$])`)) out.add(`${llave} en ${ruta}`);
    }
  }
  return [...out].sort();
}

test("control positivo: precios.ts trae llaves", () => {
  assert.ok(Object.keys(precios).length > 0, "CONTROL FALLIDO: src/data/precios.ts trae 0 llaves; la prueba no está mirando nada");
});

test("la plantilla de servicios pinta el precio del servicio y el del pack", () => {
  assert.ok(pintaServicio, `src/pages/${PLANTILLA} ya no pasa precios[service.precio] a lineasInversion`);
  assert.ok(pintaPack, `src/pages/${PLANTILLA} ya no pasa precios[service.pack.precio] a lineasInversion`);
});

test("ninguna llave de precios queda huérfana", () => {
  const usadas = new Set(mostrados().map((m) => m.split(" ")[0]));
  const huerfanas = Object.keys(precios).filter((llave) => !usadas.has(llave));
  assert.equal(huerfanas.length, 0, `Precio huérfano: ${huerfanas.join(", ")}. Ninguna página lo muestra; mira «precio:» en src/data/services.ts o «precios.» en src/pages/.`);
});

test("cada precio publicado sigue en su página", () => {
  const hay = mostrados();
  const faltan = PUBLICADOS.filter((p) => !hay.includes(p));
  const sobran = hay.filter((p) => !PUBLICADOS.includes(p));
  assert.equal(faltan.length, 0, `Precio que dejó de mostrarse: ${faltan.join("; ")}. Mira src/data/services.ts o la página en src/pages/.`);
  assert.equal(sobran.length, 0, `Precio nuevo sin anotar: ${sobran.join("; ")}. Anótalo en PUBLICADOS (tests/precios-publicados.test.mjs).`);
});
