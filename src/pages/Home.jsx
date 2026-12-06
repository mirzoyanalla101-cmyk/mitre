import TLink from '../components/TLink.jsx';
import FrameDrawing from '../components/FrameDrawing.jsx';
import { BIKES } from '../data/bikes.js';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

export default function Home() {
  useTitle();
  const hero = BIKES[0];
  return (
    <div className="page">
      <h1>Cuadros de acero, a tu medida, de uno en uno.</h1>
      <p className="lead">
        Somos Inés y Tomás. Construimos dieciocho cuadros al año en un taller de Zaragoza,
        cada uno alrededor de una persona concreta.
      </p>
      <div className="bike-figure">
        <FrameDrawing geo={hero.geo} paint={hero.paint} title={`Dibujo del cuadro ${hero.name}`} />
      </div>
      <h2>Cómo se hace un cuadro</h2>
      <p className="prose">Seis pasos, del ajuste a la entrega. Puedes verlos montarse tubo a tubo.</p>
      <p><TLink to="/proceso">Ver el proceso</TLink></p>
      <h2>Precio y espera</h2>
      <p className="prose">
        Cuadro y horquilla desde 3.200 €. La lista de espera es de ocho meses; construirlo
        lleva tres semanas.
      </p>
      <p><TLink to="/contacto" className="cta">Pedir una sesión de ajuste</TLink></p>
    </div>
  );
}
