# MOTION — la doctrina

Regla: **toda animación responde una pregunta o muestra una relación.**

## 1.1 Inventario de intenciones

| # | Animación | Qué muestra | Qué entiende después | Disparo | Duración | Coste | Tipo |
|---|-----------|-------------|----------------------|---------|----------|-------|------|
| 1 | Montaje del cuadro | Los 6 pasos del proceso en orden | Cómo se construye un cuadro | Scroll (ligada) | Lo que dure el scroll | SVG, ~1-2 ms/fotograma | Narrativa |
| 2 | Herramienta de geometría | Cómo cambia la bici con cada ángulo | Qué hace un ángulo de dirección más cerrado | Arrastrar slider | 60 fps mientras se arrastra | SVG, <2 ms | Narrativa |
| 3 | Rotación de la bici | La bici desde todos los lados | Su forma real, sin ir al taller | Arrastrar | Con inercia, <1 s | 36 imágenes, decodificar por adelantado | Narrativa |
| 4 | Foto del índice → ficha | De dónde viene la foto | Que sigo en la misma bici | Clic | 300 ms | FLIP, solo transform | Orientación |
| 5 | Transición entre páginas | Cambio de página sin pantallazo blanco | Dónde estoy | Navegación | ≤250 ms | View Transitions | Orientación |
| 6 | Respuesta de botones | Que el toque se ha registrado | Que la web me ha oído | Pulsar | 120 ms | transform | Respuesta |
| 7 | Revelado de bloques | Que hay contenido nuevo | — (leve) | Entrar en pantalla (disparada) | 400 ms | opacity+transform | Respuesta |

### Filas borradas
- Cursor personalizado que persigue el ratón — no muestra nada.
- Contador de números (años, cuadros) — los números se leen mejor quietos.
- Titulares que aparecen línea a línea — retrasan la lectura.
- Grano de papel animado (ambiental) — se descarta; si sobra presupuesto en la
  fase 5.4 se reconsidera a 12 fps.
- Marquesina de texto horizontal — no muestra nada.

## 1.2 Los cuatro tipos
Respuesta (6, 7) · Narrativa (1, 2, 3) · Orientación (4, 5) · Ambiental: ninguna.

## 1.3 Ligadas o disparadas
- **Ligadas al scroll:** 1 (montaje), 3 si se elige "girar al pasar".
  Mecanismo: un único listener pasivo guarda `scrollY`; el bucle único de
  `requestAnimationFrame` calcula el progreso 0→1 con medidas cacheadas.
- **Disparadas:** 7 (revelados). Mecanismo: un único IntersectionObserver;
  la animación corre sola en CSS. Nunca un listener de scroll por píxel.
- **Por interacción:** 2, 3 (arrastre), 4, 5, 6.

## 1.4 Secuestro del scroll: NO
Interceptar el scroll rompe el teclado, buscar en la página, los lectores de
pantalla, el significado de la barra y la memoria muscular. Los clientes de
Mitre incluyen gente de 60 años que va a gastar 4.000 €. Scroll nativo.

## 1.5 La web con movimiento reducido
Con `prefers-reduced-motion: reduce` la web está completa:
- Montaje → **dibujo de despiece** con las piezas separadas y etiquetadas, y los
  6 pasos numerados al lado.
- Geometría → igual, pero el dibujo cambia sin transición (no es movimiento
  automático: lo controla el usuario).
- Rotación → **tres fotos elegidas**: lateral, frontal 3/4 y detalle de la unión.
- Foto índice → ficha y transiciones de página → cambio instantáneo.
- Botones → respuesta en 80 ms en vez de 120 (se acortan, no desaparecen).
- Revelados → contenido visible desde el principio.

## 1.6 Presupuesto (se cumple en la fase 9)
- 60 fps en todas las animaciones ligadas al scroll en el móvil lento; peor
  fotograma ≤ 20 ms.
- JavaScript total ≤ 120 KB comprimido.
- Página más pesada en la primera carga ≤ 900 KB (sin la secuencia de rotación,
  que se carga al acercarse).
- LCP ≤ 2,5 s en móvil con red lenta (perfil "Slow 4G").
- Ninguna animación retrasa el primer contenido: el texto se ve sin esperar a JS.

## 1.7 Reglas vestibulares
- Sin parallax de áreas grandes.
- Nada se mueve solo más de un 25 % del ancho de la pantalla.
- Nada parpadea más de 3 veces por segundo.
- Ningún zoom ligado al scroll que llene la pantalla.

## 5.5 Orquestación
Cada pieza ligada al scroll observa un centinela (su sección ±50vh) con el
observer único y solo se suscribe al bucle cuando el centinela es visible **y**
hay scroll; tras 10 fotogramas quieta se da de baja. Así, en reposo, el panel
(Shift + D) muestra 0 suscriptores. Ahora mismo solo hay una pieza pesada (el
montaje); la rotación (5.3) está aplazada.
