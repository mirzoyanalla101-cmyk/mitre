import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { navigateWithTransition } from '../motion/transition.js';
import { useTitle } from '../components/useTitle.js';
import './pages.css';
import './enquire.css';

// 8.1 Seis campos, cada uno porque el taller lo necesita para la primera conversación.
// Sin JavaScript el formulario se envía igual (action/method) y la API redirige.
// Si la API está caída, se ofrece el correo con los datos ya escritos.
const USES = ['Carretera', 'Gravel', 'Viaje con alforjas', 'Ciudad', 'Todavía no lo sé'];

export default function Enquire() {
  useTitle('Pedir una sesión de ajuste');
  const navigate = useNavigate();
  const started = useRef(Date.now());
  const [status, setStatus] = useState('idle'); // idle | sending | failed
  const [mailto, setMailto] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    data.elapsed = Date.now() - started.current;
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      navigateWithTransition(navigate, '/contacto/gracias');
    } catch {
      const body = `Altura: ${data.height} cm\nEntrepierna: ${data.inseam} cm\nUso: ${data.use}\nBici actual: ${data.current}\nDónde: ${data.city}\nContacto: ${data.contact}`;
      setMailto(`mailto:taller@mitre.example?subject=${encodeURIComponent('Sesión de ajuste')}&body=${encodeURIComponent(body)}`);
      setStatus('failed');
    }
  };

  return (
    <div className="page prose">
      <h1>Pedir una sesión de ajuste</h1>
      <p className="lead">
        Con estos datos preparamos la primera conversación. Tardas dos minutos; te respondemos
        en tres días laborables.
      </p>
      <form className="enquiry" method="post" action="/api/enquiry" onSubmit={submit}>
        <div className="field-row">
          <label>Tu altura <span className="hint">en cm</span>
            <input name="height" type="number" inputMode="numeric" min="120" max="220" required />
          </label>
          <label>Tu entrepierna <span className="hint">en cm, de pie y descalzo</span>
            <input name="inseam" type="number" inputMode="numeric" min="50" max="110" required />
          </label>
        </div>
        <label>Para qué quieres la bici
          <select name="use" required defaultValue="">
            <option value="" disabled>Elige una opción</option>
            {USES.map((u) => <option key={u}>{u}</option>)}
          </select>
        </label>
        <label>Qué bici llevas ahora <span className="hint">opcional</span>
          <input name="current" type="text" autoComplete="off" placeholder="Por ejemplo: carretera de aluminio, talla 54" />
        </label>
        <label>Dónde vives <span className="hint">ciudad; para saber si puedes venir al taller</span>
          <input name="city" type="text" autoComplete="address-level2" required />
        </label>
        <label>Cómo te contestamos <span className="hint">correo o teléfono</span>
          <input name="contact" type="text" autoComplete="email" required />
        </label>
        {/* Trampa para bots: invisible para personas y lectores de pantalla. */}
        <div className="trap" aria-hidden="true">
          <label>No rellenar <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" className="cta" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Pedir una sesión de ajuste'}
        </button>
        {status === 'failed' && (
          <p role="alert" className="form-error">
            No hemos podido enviarlo desde aquí. <a href={mailto}>Envíanoslo por correo</a> con
            los datos ya escritos, o escribe a taller@mitre.example.
          </p>
        )}
      </form>
    </div>
  );
}
