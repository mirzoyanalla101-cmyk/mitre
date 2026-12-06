import { frameGeometry } from '../geometry/frame.js';
import { tubesFor, viewBoxFor } from '../geometry/tubes.js';
import './frameDrawing.css';

// Dibujo estático de un cuadro a partir de sus medidas.
// annotate: añade cotas (stack, reach, ángulo de dirección, trail).
export default function FrameDrawing({ geo, paint, annotate = false, title, className = '', style }) {
  const g = frameGeometry(geo);
  const { pts, tubes } = tubesFor(g);
  const r = g.params.wheelRadius;
  const groundY = -g.ground;

  return (
    <svg
      className={`frame-drawing ${className}`}
      viewBox={viewBoxFor(g)}
      role="img"
      aria-label={title}
      style={{ '--paint': paint, ...style }}
    >
      <circle className="fd-wheel" cx={pts.rearAxle.x} cy={pts.rearAxle.y} r={r} />
      <circle className="fd-wheel" cx={pts.frontAxle.x} cy={pts.frontAxle.y} r={r} />
      <line className="fd-ground" x1={pts.rearAxle.x - r} y1={groundY} x2={pts.frontAxle.x + r} y2={groundY} />
      <polyline className="fd-fork" points={`${pts.htBottom.x},${pts.htBottom.y} ${pts.crown.x},${pts.crown.y} ${pts.frontAxle.x},${pts.frontAxle.y}`} />
      {tubes.map((t) => (
        <line key={t.id} className="fd-tube" x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} strokeWidth={t.w} />
      ))}
      {annotate && <Annotations g={g} pts={pts} groundY={groundY} />}
    </svg>
  );
}

function Annotations({ g, pts, groundY }) {
  const { stack, reach, headAngle } = g.params;
  const x = pts.bb.x;
  return (
    <g className="fd-annot">
      {/* stack: vertical desde el pedalier hasta la altura del tubo de dirección */}
      <line x1={x - 60} y1={0} x2={x - 60} y2={-stack} />
      <text x={x - 75} y={-stack / 2} textAnchor="end">stack {stack}</text>
      {/* reach: horizontal desde el pedalier hasta el tubo de dirección */}
      <line x1={x} y1={-stack - 40} x2={reach} y2={-stack - 40} />
      <text x={reach / 2} y={-stack - 55} textAnchor="middle">reach {reach}</text>
      <text x={pts.htTop.x + 40} y={pts.htTop.y + 20}>{headAngle}°</text>
      <text x={pts.frontAxle.x} y={groundY + 34} textAnchor="middle">
        trail {g.trail.toFixed(0)}
      </text>
    </g>
  );
}
