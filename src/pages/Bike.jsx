import { useLayoutEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import TLink from '../components/TLink.jsx';
import FrameDrawing from '../components/FrameDrawing.jsx';
import NotFound from './NotFound.jsx';
import { bikeBySlug } from '../data/bikes.js';
import { frameGeometry } from '../geometry/frame.js';
import { playFlip } from '../motion/flip.js';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

export default function Bike() {
  const { slug } = useParams();
  const bike = bikeBySlug(slug);
  const fig = useRef(null);
  useTitle(bike?.name || 'No encontrada');
  useLayoutEffect(() => { playFlip(slug, fig.current); }, [slug]);
  if (!bike) return <NotFound />;

  const g = frameGeometry(bike.geo);
  const rows = [
    ['Ángulo de dirección', `${bike.geo.headAngle}°`],
    ['Ángulo de sillín', `${bike.geo.seatAngle}°`],
    ['Stack', `${bike.geo.stack} mm`],
    ['Reach', `${bike.geo.reach} mm`],
    ['Vainas', `${bike.geo.chainstay} mm`],
    ['Trail', `${g.trail.toFixed(0)} mm`],
    ['Distancia entre ejes', `${g.wheelbase.toFixed(0)} mm`],
  ];

  return (
    <div className="page">
      <p><TLink to="/bicis">Todas las bicis</TLink></p>
      <h1>{bike.name}</h1>
      <p className="lead">{bike.use}, para {bike.owner}. {bike.summary}</p>
      <div ref={fig} className="bike-figure" style={{ viewTransitionName: `bike-${bike.slug}` }}>
        <FrameDrawing geo={bike.geo} paint={bike.paint} annotate title={`Plano del cuadro ${bike.name}, con sus cotas`} />
      </div>
      <h2>Medidas del plano</h2>
      <table className="facts">
        <tbody>
          {rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
        </tbody>
      </table>
      <p style={{ marginTop: 'var(--space-4)' }}>
        <TLink to="/contacto" className="cta">Pedir una sesión de ajuste</TLink>
      </p>
    </div>
  );
}
