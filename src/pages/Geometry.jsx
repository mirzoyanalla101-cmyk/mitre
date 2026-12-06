import TLink from '../components/TLink.jsx';
import GeometryTool from '../geometry/GeometryTool.jsx';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

export default function Geometry() {
  useTitle('Geometría y ajuste');
  return (
    <div className="page">
      <h1>Geometría y ajuste</h1>
      <p className="lead">
        Tres números cambian cómo va una bici más que cualquier componente. Elige un ejemplo
        o mueve los controles y mira qué pasa.
      </p>
      <GeometryTool />
      <h2>De los números a tu cuadro</h2>
      <p className="prose">
        En la sesión de ajuste medimos tu cuerpo y cómo pedaleas, y elegimos estos números
        para ti. Luego van al plano que firmas.
      </p>
      <p><TLink to="/contacto" className="cta">Pedir una sesión de ajuste</TLink></p>
    </div>
  );
}
