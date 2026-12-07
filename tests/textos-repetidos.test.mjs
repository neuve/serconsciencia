// Guardiana de repeticiones (§18 del CLAUDE.md global): dos textos de la misma página que dicen lo mismo
// con las mismas palabras suenan cacofónicos («Próximamente talleres 2027» + «los talleres de 2027»).
// Una repetición es un par de palabras con contenido (sin «de», «la», «tu»…) que aparece en dos textos
// distintos del mismo archivo .astro. Trinquete: tests/textos-repetidos.base.json congela las que ya había.
//
//   npm test
//   node tests/textos-repetidos.test.mjs --congelar     # reescribe la base (nunca corre solo)
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { textosDeArchivo } from "./lib/senales.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = join(RAIZ, "tests", "textos-repetidos.base.json");
const STOP = new Set("de la el los las un una y o en a que se tu tus te con por para al del es no lo su sus mi me".split(" "));

function archivos(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out.push(...archivos(p));
    else if (/\.astro$/.test(n)) out.push(p);
  }
  return out;
}

// Los textos del extractor, más los de tipo «palabra 2027» entre etiquetas, que el extractor no ve.
export function textosDe(contenido) {
  const out = textosDeArchivo(contenido).map((t) => t.texto);
  for (const l of contenido.split("\n")) {
    if (!/<[a-zA-Z/]/.test(l)) continue;
    for (const trozo of l.replace(/\{[^}]*\}/g, "X").split(/<[^>]*>/)) {
      const t = trozo.trim();
      if (/[a-záéíóúñ]{3,}\s+\d{2,}/i.test(t) && !out.includes(t)) out.push(t);
    }
  }
  return out.filter((t) => !/[();=]/.test(t)); // lo que parece código no es un texto de pantalla
}

export function repeticiones(textos) {
  const m = new Map();
  for (const t of new Set(textos)) {
    const w = t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9]+/g)?.filter((x) => !STOP.has(x)) ?? [];
    for (const b of new Set(w.slice(0, -1).map((x, i) => `${x} ${w[i + 1]}`))) {
      if (!m.has(b)) m.set(b, []);
      m.get(b).push(t);
    }
  }
  return [...m].filter(([, ts]) => ts.length > 1).map(([par, ts]) => ({ par, textos: ts }));
}

function leer() {
  const out = [];
  for (const p of archivos(join(RAIZ, "src")).sort()) {
    const archivo = relative(RAIZ, p).split("\\").join("/");
    for (const r of repeticiones(textosDe(readFileSync(p, "utf8")))) out.push({ archivo, ...r });
  }
  return out;
}
const clave = (e) => `${e.archivo}\t${e.par}`;

if (process.argv.includes("--congelar")) {
  const lista = leer();
  writeFileSync(BASE, JSON.stringify(lista, null, 2) + "\n");
  console.log(`base congelada: ${lista.length} repeticiones → ${relative(RAIZ, BASE)}`);
  process.exit(0);
}

test("controles positivos: detecta la repetición conocida y leyó el sitio", () => {
  const CONTROL = ["Próximamente <span>talleres 2027.</span>", 'description="Deja tu correo para saber cuándo se abren los talleres de 2027."'].join("\n");
  const r = repeticiones(textosDe(CONTROL));
  assert.ok(r.some((x) => x.par === "talleres 2027"), `CONTROL FALLIDO: no detectó «talleres 2027» repetido en el ejemplo (dio ${JSON.stringify(r)})`);
  assert.ok(archivos(join(RAIZ, "src")).length >= 10, "CONTROL FALLIDO: se leyeron menos de 10 archivos .astro");
});

test("ninguna repetición nueva entre textos de la misma página", () => {
  const congeladas = new Set(JSON.parse(readFileSync(BASE, "utf8")).map(clave));
  const nuevas = leer().filter((e) => !congeladas.has(clave(e)));
  assert.equal(nuevas.length, 0, `Repetición nueva (${nuevas.length}). Cambia un texto, o consulta con Patricio antes de congelar:\n\n${nuevas.map((e) => `${e.archivo}  «${e.par}»\n   en: ${e.textos.map((t) => `«${t}»`).join(" · ")}`).join("\n\n")}\n`);
});

test("la base no tiene renglones que ya no aparecen", () => {
  const vivas = new Set(leer().map(clave));
  const muertas = JSON.parse(readFileSync(BASE, "utf8")).filter((e) => !vivas.has(clave(e)));
  assert.equal(muertas.length, 0, `Entradas de tests/textos-repetidos.base.json que ya no existen (${muertas.length}); bórralas:\n${muertas.map((e) => `${e.archivo}  «${e.par}»`).join("\n")}\n`);
});
