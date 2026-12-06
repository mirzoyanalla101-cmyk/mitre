# Notas de la fase 0

## 0.1 El presupuesto de 16 ms

A 60 fotogramas por segundo, el navegador tiene unos 16 ms para cada fotograma.
En ese tiempo hace todo esto, en orden:

1. **JavaScript**: mi código (por ejemplo, el bucle de `requestAnimationFrame`).
2. **Style**: decide qué CSS se aplica a cada elemento.
3. **Layout**: calcula dónde va cada elemento y cuánto ocupa.
4. **Paint**: pinta los píxeles de cada elemento.
5. **Composite**: junta las capas y las manda a la pantalla (lo hace la GPU).

Si todo eso tarda más de 16 ms, el fotograma llega tarde y la animación da tirones.

### El experimento (`/lab`)

100 cajas se mueven con el mismo movimiento de dos formas: cambiando `left`
y cambiando `transform: translateX()`.

**Medición** (Chrome DevTools > Performance, CPU 4x slowdown, 5 s cada modo):

| Modo        | Layout por fotograma | Paint por fotograma | ¿Fotogramas lentos? |
| ----------- | -------------------- | ------------------- | ------------------- |
| `left`      | _rellenar_           | _rellenar_          | _rellenar_          |
| `transform` | _rellenar_           | _rellenar_          | _rellenar_          |

_(Rellenar con lo que se ve en el panel Performance.)_

### Por qué `transform` es barato y `left` no

- `left` es una propiedad de **layout**. Al cambiarla, el navegador tiene que
  recalcular la posición de las cajas (Layout) y volver a pintarlas (Paint)
  en cada fotograma. Con 100 cajas y un móvil lento, no le da tiempo.
- `transform` **no cambia el layout**. La caja se pinta una vez, y luego la GPU
  solo la mueve en el paso de Composite. Se salta Layout y Paint, así que es
  casi gratis.

### Regla para el proyecto

Solo animo `transform` y `opacity`. Nunca `left`, `top`, `width`, `height`
ni `margin`.

## 0.2 El compositor

El compositor es la parte del navegador que junta las capas ya pintadas y las
muestra. Puede trabajar en otro hilo (y en la GPU), así que lo que solo necesita
composición sigue fluido aunque el hilo principal esté ocupado con JavaScript.

- **Se animan sin el hilo principal:** `transform` y `opacity` (y `filter` en
  muchos navegadores). Todo lo demás pasa por Layout o Paint.
- **Qué crea una capa propia:** una animación activa de `transform`/`opacity`,
  `will-change: transform`, vídeo, canvas, `position: fixed` en algunos casos.
- **Por qué `will-change` en 40 elementos es peor que en ninguno:** cada capa
  ocupa memoria de la GPU (una imagen del tamaño del elemento). Con 40 capas el
  móvil se queda sin memoria, gasta tiempo subiendo texturas y se calienta.

**Regla:** `will-change` solo en el elemento que va a animarse, justo antes de
animarlo, y se quita al terminar. Nunca en CSS global.

## 0.3 Layout thrash

Página: `/lab/thrash`, con 300 barras.

- **Mal:** en el mismo bucle leo `offsetWidth` y escribo `style.width`. Cada
  lectura después de una escritura obliga al navegador a recalcular el layout
  en ese momento ("forced reflow"): 300 layouts en vez de uno.
- **Bien:** primero leo todas las medidas y las guardo en un array; después
  escribo todos los estilos. Un solo layout.

**Medición** (rellenar): Thrash: ___ ms · Agrupado: ___ ms.

**Regla:** dentro de un fotograma, nunca leer layout (`offsetWidth`,
`getBoundingClientRect`, `scrollHeight`...) después de escribir estilos. Las
medidas se toman fuera del fotograma y se guardan (lo hace `src/motion/measure.js`).

## 0.4 El móvil lento

_(Pendiente: qué móvil uso para probar.)_
