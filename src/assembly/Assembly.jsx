import { useCallback, useRef } from 'react';
import { STEPS } from '../data/process.js';
import { useScrollProgress, RANGES, segment, easeOutCubic, useReducedMotion } from '../motion/index.js';
import { PTS, TUBES, JOINTS, VIEWBOX, explodeOffset, stageRange, BIKE, GEO } from './layout.js';
import ExplodedFrame from './ExplodedFrame.jsx';
import './assembly.css';

// 5.1 El cuadro se monta con el scroll. La barra de scroll es la línea de tiempo:
// hacia abajo avanza, hacia arriba retrocede. React pinta el SVG una vez; después
// cada fotograma solo cambia atributos (transform, opacity, dashoffset) por ref.
// Sin JavaScript (sin la clase .js en <html>) se ve el cuadro terminado y todos
// los pasos: los estados iniciales ocultos están en el CSS bajo `.js`.
const OFFSETS = TUBES.map((t) => explodeOffset(t, 320));

export default function Assembly() {
  const reduced = useReducedMotion();
  return reduced ? <ExplodedFrame /> : <AssemblyAnimated />;
}

function AssemblyAnimated() {
  const section = useRef(null);
  const sentinel = useRef(null);
  const r = useRef({ dims: null, plan: [], tubes: [], paint: [], tacks: [], welds: [], steps: [], fork: null });

  const render = useCallback((p) => {
    const el = r.current;
    const [a0, a1] = stageRange(0);
    el.dims.style.opacity = segment(p, a0, a1 * 0.6);
    const [b0, b1] = stageRange(1);
    el.plan.forEach((n, i) => {
      n.style.strokeDashoffset = 1 - segment(p, b0 + i * 0.012, b1, easeOutCubic);
    });
    const [c0] = stageRange(2);
    el.tubes.forEach((n, i) => {
      const k = segment(p, c0 + i * 0.02, c0 + i * 0.02 + 0.06, easeOutCubic);
      const o = OFFSETS[i];
      n.setAttribute('transform', `translate(${o.x * (1 - k)} ${o.y * (1 - k)})`);
      n.style.opacity = k;
    });
    const [d0, d1] = stageRange(3);
    el.tacks.forEach((n, i) => { n.style.opacity = segment(p, d0 + i * 0.02, d1 - 0.06 + i * 0.01); });
    const [e0] = stageRange(4);
    el.welds.forEach((n, i) => {
      const k = segment(p, e0 + i * 0.022, e0 + i * 0.022 + 0.05, easeOutCubic);
      n.style.transform = `scale(${k})`;
    });
    const [f0, f1] = stageRange(5);
    const paint = segment(p, f0, f1 - 0.04);
    el.paint.forEach((n) => { n.style.opacity = paint; });
    el.fork.style.opacity = paint;
    const active = Math.min(5, Math.floor(p * 6));
    el.steps.forEach((n, i) => n.classList.toggle('is-active', i === active));
  }, []);

  useScrollProgress(section, { range: RANGES.pinned, name: 'montaje', sentinelRef: sentinel, onProgress: render });

  const set = (key, i) => (n) => { if (n) r.current[key][i] = n; };
  const { stack, reach } = GEO.params;

  return (
    <section ref={section} className="assembly" aria-labelledby="assembly-title">
      <div ref={sentinel} className="assembly-sentinel" aria-hidden="true" />
      <div className="assembly-stage">
        <svg viewBox={VIEWBOX} role="img" aria-label="Un cuadro de bicicleta que se construye paso a paso al hacer scroll">
          <g ref={(n) => { r.current.dims = n; }} className="asm-dims">
            <line x1={-60} y1={0} x2={-60} y2={-stack} />
            <text x={-75} y={-stack / 2} textAnchor="end">stack {stack}</text>
            <line x1={0} y1={-stack - 40} x2={reach} y2={-stack - 40} />
            <text x={reach / 2} y={-stack - 55} textAnchor="middle">reach {reach}</text>
          </g>
          {TUBES.map((t, i) => (
            <line key={`p${t.id}`} ref={set('plan', i)} className="asm-plan" pathLength="1"
              x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} />
          ))}
          <polyline ref={(n) => { r.current.fork = n; }} className="asm-fork" style={{ stroke: BIKE.paint }}
            points={`${PTS.htBottom.x},${PTS.htBottom.y} ${PTS.crown.x},${PTS.crown.y} ${PTS.frontAxle.x},${PTS.frontAxle.y}`} />
          {TUBES.map((t, i) => (
            <g key={t.id} ref={set('tubes', i)} className="asm-tube-group">
              <line className="asm-tube" x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} strokeWidth={t.w} />
              <line ref={set('paint', i)} className="asm-tube" x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y}
                strokeWidth={t.w} style={{ stroke: BIKE.paint }} data-paint="" />
            </g>
          ))}
          {JOINTS.map((j, i) => (
            <g key={j.id}>
              <circle ref={set('welds', i)} className="asm-weld asm-weld-anim" cx={j.at.x} cy={j.at.y} r="34" />
              <circle ref={set('tacks', i)} className="asm-tack" cx={j.at.x} cy={j.at.y} r="10" />
            </g>
          ))}
        </svg>
        <div className="asm-text">
          <h2 id="assembly-title">Cómo se hace un cuadro</h2>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.id} ref={set('steps', i)} className={i === 0 ? 'is-active' : undefined}>
                <strong>{s.title}.</strong> {s.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
