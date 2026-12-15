# Registro de cambios publicados de karensilva.mx

Una fila por cada despliegue a producción. Sirve para separar el antes y el después en Search
Console y GA4: 📊 SStats Karen Silva cruza estas fechas con sus lecturas.

**Quién la llena:** quien despliega, en el mismo momento y en un commit propio. La fila lleva la
versión del Worker que imprime `npx wrangler deploy` («Current Version ID») y las páginas cuyo HTML
cambió (`wrangler` las lista como «new or modified static assets»). Después de desplegar,
se avisa a Bing con `node bin/indexnow.mjs <esas rutas>`.

**Reglas** (lista SEO de Patricio, 2026-11-06):

- Un cambio grande, como una mudanza de URLs, de hospedaje o de títulos, se publica solo, con 28
  días de margen antes del siguiente.
- Antes de un cambio grande, SStats toma una línea base nueva en
  `~/.config/karensilva-stats/lineas-base/`.
- La fecha que cuenta es la del despliegue, no la del commit.

Horas en UTC. En CDMX son 6 horas menos.

| Despliegue (UTC) | Versión del Worker | Commits | Qué cambió | Páginas | ¿Cambio grande? |
|---|---|---|---|---|---|
| 2026-09-19 00:50 | `ce98033d` | `4f72b14` … `680eded` | Primera publicación en Cloudflare Workers. Antes estaba en Netlify. Logo nuevo, color de acción y favicon SVG. | Todas | Sí: mudanza de hospedaje |
| 2026-09-19 01:05 | `0eaceb20` | ninguno nuevo | Se volvió a desplegar sin commits nuevos. No se sabe qué cambió. | ? | ? |
| 2026-10-01 19:43 | `5b70b711` | `675fc8c` … `c477509` | Retiro de logos viejos y prototipo del nav móvil | `/preview/` | No |
| 2026-10-14 23:33 | `1a883f86` | `253b23a`, `8b99659` | GA4 con el evento `clic_whatsapp`, y el aviso de privacidad | Todas, más `/aviso-de-privacidad/` (nueva) | Sí: empieza la medición |
| 2026-10-15 00:18 | `c1e00f3d` | `00ac86b` | Estilo del enlace al aviso en el footer | Todas (el footer) | No |
| 2026-10-15 02:11 | `f0af96c8` | `3426fb0`, `9f6d14a` | Sitemap, `robots.txt`, canonical absoluto y `noindex` en design-system y `/preview/` | Todas (el `<head>`) | Sí: indexación |
| 2026-10-23 04:13 | `1229159e` | `585dff1` | Enlaces internos con barra final y `trailingSlash: 'always'` | Todas | Sí: URLs |
| 2026-10-23 05:56 | `f2c0dda9` | `1894d97` | `noindex` en el prototipo del nav móvil | `/preview/` | No |
| 2026-10-26 03:56 | `dbce2f82` | `2416de9` | 301 permanente de las rutas sin barra final a la versión con barra. Antes respondían con 307. | Todas las rutas sin barra | Sí: URLs |
| 2026-11-06 15:40 | `2e168e33` | `9d24bd9` | Duraciones: akáshicos de 60 a 90 minutos, y Rosas de «Aprox. 1 hora y media» a 60 minutos | `/servicios/akashicos/`, `/servicios/rosas/` | No |
| 2026-11-07 02:02 | `1be77bf5` | `0472f73` | Llave de IndexNow en la raíz. Primer aviso con `--todas`: 15 URLs, IndexNow respondió 202 | `/8355ff452871fec4993eced83904c8ef.txt` (nueva) | No |
| 2026-11-07 08:03 | `0ec16564` | `7a938fa`, `581b412`, `6fb5c6e` | Precios publicados (recuadro «Inversión» con MXN, CLP y USD) en canal, ankh, rosas, doula, comunicación animal y el pack, que ahora se llama «sanación integral». Rosas pasa a «Online y presencial en CDMX». Revisado por Karen. IndexNow: 202 para las 6 URLs | rosas, doula, especiales, comunicacion-animal, canal, ankh | Sí |
| 2026-11-11 01:36 | `dd552b1e` | `759ad16` | Precios copiados del panel de Karen: comunicación animal CLP 35,000 → 40,000; Sanación integral 2,366 / 123,000 / 133 → 2,300 MXN / 120,000 CLP / 130 USD. IndexNow: 200 para las 3 URLs | comunicacion-animal, doula, especiales | No |
| 2026-11-23 15:48 | `448c6657` | `f723217` | Duración de akáshicos de 90 a 60 minutos (vuelve a lo de antes del 2026-11-06), pedido de Patricio. IndexNow: 200 para 1 URL | `/servicios/akashicos/` | No |
| 2026-12-07 00:54 | `7b588fbe` | `4f44d68`, `f5272cd`, `e2440ca` | Formación de /sobre/ con el país de cada maestra y Chris Wilson en akáshicos; Banner 1 modal de fin de año en la portada. /talleres/: «Próximamente talleres 2027», talleres pasados y caja de suscripción que envía de verdad al Apps Script; se quita el regalo de la portada y cambia un párrafo del aviso de privacidad. IndexNow: 200 para las 4 URLs | `/`, `/sobre/`, `/talleres/`, `/aviso-de-privacidad/` | No |
| 2026-12-07 02:38 | `5516574a` | `2e3463c`, `3a1ed49`, `0b563c4`, `e772cff` | /talleres/: los vencidos pasan a la lista simple de pasados y cambia el texto de la caja de avisos; nueva prueba de textos repetidos. Portada: vuelve la caja de lista de correos (LeadMagnet). IndexNow: 200 para 2 URLs | `/`, `/talleres/` | No |
| 2026-12-11 04:20 | `eefe38d3` | `db1c9fa` | /terapias/: tarjeta de Doula del alma animal al final de la rejilla, validada por Patricio en capturas (2026-12-10). IndexNow: 200 para 1 URL | `/terapias/` | No |
| 2026-12-15 03:04 | `cc78475e` | `7dc9baa` | Registros akáshicos: se publica el precio (900 MXN, 40,000 CLP, 50 USD) y la modalidad «Online y presencial en CDMX», pedido de Patricio (2026-12-14). IndexNow: 200 para 1 URL | `/servicios/akashicos/` | No |

**De dónde salen los datos de las filas anteriores al 2026-11-06.** Las fechas y versiones son de
`npx wrangler deployments list` (leído el 2026-11-06; el control positivo es que la última versión
coincide con la que imprimió el despliegue de ese día). **Qué commit va en cada despliegue es una
inferencia**: se asignó el último commit anterior a la hora del despliegue. Un despliegue pudo
salir de un árbol con cambios sin comitear, y eso no queda en ningún registro. Desde el
2026-11-06 cada fila se anota al desplegar, sin inferir.

La línea base 2026-11-06 de SStats se tomó contra `2416de9`, antes de la fila del 2026-11-06.
Search Console seguía mostrando casi todas las URLs sin barra final, a 11 días del 301.

## Lecturas de SStats

Una cada 15 días. La hace 📊 SStats Karen Silva con `linea-base.mjs`, en ventanas de 28 días, y la
compara contra la anterior y contra las filas de arriba que caen en la ventana.

| Lectura | Fecha | Ventanas | Archivo | Notas |
|---|---|---|---|---|
| línea base | 2026-11-06 | GSC 2026-10-07 a 2026-11-03 · GA4 2026-10-09 a 2026-11-05 | `base-2026-11-06.json` | Tomada contra `2416de9`, antes de `9d24bd9` |
| lectura 1 | 2026-11-12 (programada) | GSC 2026-10-13 a 2026-11-09 · GA4 2026-10-15 a 2026-11-11 | `base-2026-11-12.json` | Toda la ventana es posterior al 301. `9d24bd9` cae dentro, así que es un cambio chico en la ventana, no un antes y después |

El recordatorio de la lectura no vive en ningún programador. Si la sesión de SStats se cerró, la
reactiva Patricio o 🧭 S0 Lokinet con esta tabla.
