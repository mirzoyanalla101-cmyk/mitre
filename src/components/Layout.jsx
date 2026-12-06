import { useLocation } from 'react-router-dom';
import TLink from './TLink.jsx';
import './layout.css';

const NAV = [
  ['/proceso', 'Proceso'],
  ['/bicis', 'Bicis'],
  ['/geometria', 'Geometría'],
  ['/taller', 'Taller'],
];

export default function Layout({ children }) {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip-link" href="#main">Saltar al contenido</a>
      <header className="site-header">
        <TLink to="/" className="wordmark">Mitre</TLink>
        <nav aria-label="Principal">
          <ul>
            {NAV.map(([to, label]) => (
              <li key={to}>
                <TLink to={to} aria-current={pathname.startsWith(to) ? 'page' : undefined}>
                  {label}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
        <TLink to="/contacto" className="header-cta">Pedir ajuste</TLink>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <p>Mitre, taller de cuadros de acero en Zaragoza. Es un taller inventado para un proyecto de clase.</p>
        <p><a href="mailto:taller@mitre.example">taller@mitre.example</a></p>
      </footer>
    </>
  );
}
