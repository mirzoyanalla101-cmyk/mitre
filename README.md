# Mitre

Web guiada por animación para un taller de cuadros de bici a medida (inventado).
React + Vite, sin librerías de animación. Proyecto de clase.

## Arrancar
```bash
npm install
npm run dev     # http://localhost:5173
npm test        # contraste, progreso, easing, geometría, validación del formulario
npm run build
```
Panel de depuración: **Shift + D** (en desarrollo, o con `?debug` en la URL).

## Dónde está cada cosa
- `BRAND.md`, `MOTION.md`, `DESIGN.md`, `DECISIONS.md`, `ASSETS.md`, `NOTES.md`
- `src/motion/` — el motor: un bucle rAF, un listener de scroll, un observer,
  medidas cacheadas, progreso, easing, muelle, movimiento reducido, FLIP, transiciones
- `src/assembly/` — el cuadro que se monta con el scroll y su despiece estático
- `src/geometry/` — cálculo de la geometría y la herramienta con controles
- `api/enquiry.js` — el único endpoint
- `/lab` y `/lab/thrash` — experimentos de la fase 0

## Honestidad
- El taller, las personas y las bicis son inventados.
- No hay fotos todavía: los dibujos se generan con código desde medidas reales.
- Pendiente: fotos propias, rotación, prerender para leer sin JavaScript,
  mediciones en móvil lento y las pruebas con personas (fase 9).

## Pruebas finales (fase 9) — rellenar
| Prueba | Fecha | Quién / dispositivo | Resultado | Qué no arreglé |
| ------ | ----- | ------------------- | --------- | -------------- |
| Móvil lento: alguien recorre toda la web; apunto cada tirón y dónde | | | | |
| Explicación: tras /proceso, ¿sabe contar cómo se hace un cuadro? | | | | |
| Movimiento reducido: ¿qué echa de menos alguien que solo ve esa versión? | | | | |
| Diez segundos (5 personas): ¿qué es esto y qué quería que hicieras? | | | | |

## Mediciones (fase 9) — rellenar
| Medida | Objetivo | Resultado |
| ------ | -------- | --------- |
| Peor fotograma del montaje en el móvil lento (Shift + D) | ≤ 20 ms | |
| LCP en móvil (Lighthouse, Slow 4G) | ≤ 2,5 s | |
| CLS | < 0,01 | |
| INP | < 100 ms | |
| JavaScript comprimido | ≤ 120 KB | 92,9 KB |
| Accesibilidad (Lighthouse) | 100 | |
| Memoria tras 5 minutos de uso | plana | |
