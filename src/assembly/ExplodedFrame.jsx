import { STEPS } from '../data/process.js';
import { PTS, TUBES, VIEWBOX, explodeOffset, BIKE } from './layout.js';
import './assembly.css';

// 1.5 Versión estática del montaje: un despiece con las piezas separadas y
// etiquetadas, y los seis pasos numerados. Tiene que valer por sí sola.
export default function ExplodedFrame() {
  return (
    <section className="exploded" aria-labelledby="exploded-title">
      <h2 id="exploded-title">Las piezas de un cuadro</h2>
      <svg viewBox={VIEWBOX} role="img" aria-label="Despiece del cuadro: seis tubos separados con su nombre">
        {TUBES.map((t) => {
          const o = explodeOffset(t, 140);
          const mx = (t.a.x + t.b.x) / 2 + o.x;
          const my = (t.a.y + t.b.y) / 2 + o.y;
          return (
            <g key={t.id} transform={`translate(${o.x} ${o.y})`}>
              <line className="asm-tube" x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} strokeWidth={t.w} style={{ stroke: BIKE.paint }} />
              <text className="asm-label" x={mx - o.x} y={my - o.y - t.w} textAnchor="middle">{t.label}</text>
            </g>
          );
        })}
        <circle className="asm-weld" cx={PTS.bb.x} cy={PTS.bb.y} r="34" />
        <text className="asm-label" x={PTS.bb.x} y={PTS.bb.y + 80} textAnchor="middle">Pedalier</text>
      </svg>
      <ol className="steps-static">
        {STEPS.map((s) => (
          <li key={s.id}><strong>{s.title}.</strong> {s.text}</li>
        ))}
      </ol>
    </section>
  );
}
