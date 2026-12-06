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
