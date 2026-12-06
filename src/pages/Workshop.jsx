import TLink from '../components/TLink.jsx';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

export default function Workshop() {
  useTitle('Taller');
  return (
    <div className="page prose">
      <h1>El taller</h1>
      <p className="lead">
        Un local de 60 m² en el barrio de Delicias, en Zaragoza. Inés soldaba depósitos en
        una fábrica de maquinaria agrícola; Tomás era mecánico de bicis. Construimos cuadros
        juntos desde 2014.
      </p>
      <h2>Por qué acero</h2>
      <p>Dura décadas, se suelda en cualquier taller del mundo y, con el tubo adecuado, va cómodo sin ir flojo.</p>
      <h2>Lo que no hacemos</h2>
      <ul>
        <li>Carbono ni bicis eléctricas.</li>
        <li>Cuadros sin una sesión de ajuste antes.</li>
        <li>Copias de la geometría de otra marca "pero en acero".</li>
        <li>Más de dieciocho cuadros al año.</li>
      </ul>
      <h2>Qué significa "a medida"</h2>
      <p>
        Una sesión de ajuste de dos horas, unas veinte medidas, un plano que firmas, y una
        espera de ocho meses hasta empezar tu cuadro. Construirlo lleva tres semanas.
      </p>
      <h2>Precio</h2>
      <p>
        Cuadro y horquilla desde 3.200 €. Bici completa desde 4.900 €, según componentes.
        Pedimos una señal de 500 € al firmar el plano.
      </p>
      <p><TLink to="/contacto" className="cta">Pedir una sesión de ajuste</TLink></p>
    </div>
  );
}
