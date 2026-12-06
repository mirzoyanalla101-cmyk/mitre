import { useRef } from 'react';
import TLink from '../components/TLink.jsx';
import FrameDrawing from '../components/FrameDrawing.jsx';
import { BIKES } from '../data/bikes.js';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

function BikeCard({ bike }) {
  const fig = useRef(null);
  return (
    <li className="bike-card">
      <TLink to={`/bicis/${bike.slug}`} flipKey={bike.slug} flipRef={fig}>
        <div ref={fig} className="bike-figure" style={{ viewTransitionName: `bike-${bike.slug}` }}>
          <FrameDrawing geo={bike.geo} paint={bike.paint} title="" />
        </div>
        <h2>{bike.name}</h2>
        <p>{bike.use}, para {bike.owner}</p>
      </TLink>
    </li>
  );
}

export default function Bikes() {
  useTitle('Bicis');
  return (
    <div className="page">
      <h1>Bicis terminadas</h1>
      <p className="lead">Cuatro cuadros recientes. Cada uno se dibujó para una persona y un uso.</p>
      <ul className="bike-grid">
        {BIKES.map((b) => <BikeCard key={b.slug} bike={b} />)}
      </ul>
    </div>
  );
}
