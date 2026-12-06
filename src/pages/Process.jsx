import TLink from '../components/TLink.jsx';
import Assembly from '../assembly/Assembly.jsx';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

export default function Process() {
  useTitle('Proceso');
  return (
    <>
      <div className="page">
        <h1>El proceso</h1>
        <p className="lead">
          Seis pasos y unas tres semanas de trabajo. Baja despacio: el cuadro se monta a medida
          que avanzas, y si subes, se desmonta.
        </p>
      </div>
      <Assembly />
      <div className="page">
        <h2>Y después</h2>
        <p className="prose">Te avisamos cuando tu cuadro entra en la mesa, y montamos la bici contigo el día de la entrega.</p>
        <p><TLink to="/contacto" className="cta">Pedir una sesión de ajuste</TLink></p>
      </div>
    </>
  );
}
