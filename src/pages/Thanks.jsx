import TLink from '../components/TLink.jsx';
import { useTitle } from '../components/useTitle.js';
import './pages.css';

// 8.2 La página de confirmación: qué pasa ahora, cuánto se tarda y qué se hablará.
export default function Thanks() {
  useTitle('Mensaje recibido');
  return (
    <div className="page prose">
      <h1>Recibido. Gracias.</h1>
      <p className="lead">Esto es lo que pasa ahora.</p>
      <ol>
        <li><strong>En tres días laborables</strong> te responde Inés o Tomás, por el medio que nos hayas dicho.</li>
        <li>Te proponemos dos o tres fechas para la <strong>sesión de ajuste</strong>: dos horas en el taller, con tu bici actual y ropa de montar.</li>
        <li>En esa sesión hablamos de para qué quieres la bici, medimos y te enseñamos tubos y acabados. No pagas nada todavía.</li>
        <li>Si seguimos adelante, dibujamos el plano. Al firmarlo pides tu sitio con una señal de 500 €.</li>
        <li>La espera actual hasta empezar tu cuadro es de <strong>ocho meses</strong>. Te avisamos cuando entre en la mesa.</li>
      </ol>
      <p>Si no te hemos respondido en una semana, escríbenos a <a href="mailto:taller@mitre.example">taller@mitre.example</a>: algo ha fallado.</p>
      <p><TLink to="/">Volver al inicio</TLink></p>
    </div>
  );
}
