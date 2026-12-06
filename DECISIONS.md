# DECISIONS

Registro de decisiones (ADR). Cada una: contexto, decisión, coste.

## ADR-001 Stack
Una app React + Vite + react-router-dom, un proyecto de Vercel. Sin librerías de
animación ni de componentes. CSS plano con custom properties.

## ADR-002 Cuenta de Vercel
La cuenta original quedó bloqueada por la verificación en dos pasos. El proyecto
se publica desde una cuenta nueva conectada al repositorio de GitHub.

## ADR-003 Sin fuentes web
Pila de fuentes del sistema (`system-ui`) y `ui-monospace` para anotaciones.
Coste: menos personalidad tipográfica. Ganancia: 0 bytes de fuentes, nada que
cambie el layout al cargar, nada que invalide las medidas cacheadas (6.4).

## ADR-004 Sin secuestro del scroll
Ver MOTION.md §1.4. Scroll nativo siempre.

## ADR-005 Animaciones nativas por scroll (CSS `animation-timeline`)
Pendiente de prueba (fase 3.8). Decisión provisional: una sola implementación
en JavaScript (motor de `src/motion`) para que todas las piezas se comporten
igual y el panel de depuración vea todos los progresos. Revisar cuando se
pruebe una revelación con `animation-timeline: view()`.

## ADR-006 Transiciones de página y elemento compartido
View Transitions API (`document.startViewTransition` + `flushSync`) para el
fundido entre páginas y para el dibujo de la bici que viaja del índice a la
ficha (`view-transition-name: bike-<slug>`). Sin soporte: FLIP manual
(`src/motion/flip.js`). Con movimiento reducido: cambio instantáneo.
Duración ≤ 250 ms. El botón "atrás" no tiene transición (no se intercepta el
historial), pero restaura el scroll y el foco.

## ADR-007 Dibujos en vez de fotos en las bicis
Cada bici se muestra con su plano dibujado desde sus medidas reales. Es honesto
(no hay fotos de bicis reales todavía), pesa casi nada y se puede anotar.

## ADR-008 Rotación (5.3) aplazada
Necesita 36 fotos propias de una bici real. Hasta tenerlas no se construye; si
el peso no compensa en móvil, se sustituye por una buena foto. Ver ASSETS.md.

## ADR-009 Contenido sin JavaScript
`npm run build` hace tres cosas: el build normal, un build de servidor
(`src/entry-server.jsx`) y `scripts/prerender.js`, que escribe un HTML completo
por ruta (`dist/proceso.html`, `dist/bicis/cierzo.html`, `dist/404.html`...).
En el navegador, React hidrata ese HTML. Vercel sirve `/proceso` desde
`proceso.html` gracias a `cleanUrls`. Sin JavaScript: todo el texto se lee, el
montaje se ve terminado con los seis pasos, y el formulario se envía igual.
Una línea en <head> añade la clase `.js` a <html>; los estados ocultos de las
animaciones solo existen bajo esa clase.

## ADR-010 Límite de envíos en memoria
El endpoint limita 5 envíos por IP cada 10 minutos en memoria de la función.
En Vercel cada instancia tiene su propia memoria: es un freno, no una garantía.
Con Neon se movería a la base de datos junto con la bandeja de salida.
