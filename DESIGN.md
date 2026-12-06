# DESIGN

## 2.1 Rechazo de los clichés del género
| Cliché | Decisión | Motivo |
|--------|----------|--------|
| Pantalla de carga con porcentaje | Fuera | No mediría nada real; el texto llega sin JS |
| Cursor personalizado / mancha | Fuera | No muestra nada y estorba a quien usa trackpad |
| Texto gigante en marquesina | Fuera | Ilegible y ambiental |
| Sección de scroll horizontal | Fuera | Rompe el scroll que la gente conoce |
| Distorsión WebGL al pasar sobre fotos | Fuera | Decoración para impresionar a otros devs |
| Capa de grano | Fuera por ahora | Ver MOTION §1.1 (ambiental descartada) |
| Números que cuentan hacia arriba | Fuera | Un precio que se mueve parece un truco |
| Titulares que aparecen línea a línea | Fuera | Retrasan la lectura |
| "Creamos experiencias digitales" | Fuera | Un soldador no habla así |

## 2.2 Clichés generales
- Tarjetas redondeadas iguales con la misma sombra → fuera: filas con líneas finas, como un plano.
- Etiquetas en MAYÚSCULAS sobre los títulos → fuera.
- Marcadores 01/02/03 → solo en el proceso, que **sí** es una secuencia.
- Metadatos con puntos medios → fuera: tablas o frases.
- Flechas pegadas a los enlaces → fuera.
- Una palabra del titular en otro color → fuera.

## 2.3 El material decide
Tomamos **la precisión del plano técnico**: papel claro, grafito, líneas finas y
cotas en rojo. Es lo que Inés y Tomás dibujan antes de cortar cualquier tubo, y
es lo que el cliente firma. La web se ve como ese plano: tranquila, exacta, y
con el rojo reservado para las medidas.

## 2.4 Tipografía
Una sola familia del sistema para todo el texto, y monoespaciada solo para
cotas, medidas y números de la geometría. Las líneas de cota y marcas de
medición aparecen **solo en los dibujos** (montaje, geometría, despiece) y en la
cabecera de la ficha de cada bici. En ningún otro sitio: así no es un disfraz.

## 2.5 Paleta (src/styles/tokens.css)
| Token | Valor | Trabajo |
|-------|-------|---------|
| `--paper` | #f4f1ea | Fondo |
| `--paper-deep` | #e8e3d8 | Campos y superficies hundidas |
| `--ink` | #1d1f1e | Texto |
| `--ink-soft` | #55584f | Texto secundario y bordes interactivos |
| `--rule` | #c9c4b8 | Líneas decorativas (nunca texto) |
| `--annotation` | #a8321c | Cotas y medidas: la voz de los diagramas |
| `--focus` | #1f4f8a | Anillo de foco |

Contraste comprobado con `npm test` (tests/contrast.test.js).

## 2.6 Dónde se gasta la audacia
En el montaje del cuadro ligado al scroll (fase 5.1). Todo lo demás es quieto.

## 2.7 Textos con la voz del taller
- **Titular:** "Cuadros de acero, a tu medida, de uno en uno."
- **Un paso del proceso:** "Corte e inglete. Cortamos cada tubo a mano y le
  damos forma para que abrace al siguiente. Si queda una holgura, se tira y se
  corta otro."
- **Botón de contacto:** "Pedir una sesión de ajuste"

## Estándar
Tokens como custom properties · contraste 4,5:1 texto y 3:1 bordes · CLS < 0,01 ·
objetivos táctiles de 44 px.
