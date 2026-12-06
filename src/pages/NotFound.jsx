import TLink from '../components/TLink.jsx';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

export default function NotFound() {
  useTitle('Página no encontrada');
  return (
    <div className="page prose">
      <h1>Aquí no hay nada en la mesa.</h1>
      <p className="lead">Esta página no existe o la hemos movido.</p>
      <p><TLink to="/">Volver al inicio</TLink> o <TLink to="/bicis">ver las bicis</TLink>.</p>
    </div>
  );
}
