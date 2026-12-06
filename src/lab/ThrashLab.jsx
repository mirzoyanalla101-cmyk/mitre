import { useRef, useState } from 'react';
import '../BoxesLab.css';

// Fase 0.3: layout thrash.
// "Mal": lee una medida, escribe un estilo, vuelve a leer... en bucle.
// Cada lectura después de una escritura obliga al navegador a recalcular el layout.
// "Bien": primero todas las lecturas, después todas las escrituras.
const COUNT = 300;
const items = Array.from({ length: COUNT }, (_, i) => i);

export default function ThrashLab() {
  const els = useRef([]);
  const [result, setResult] = useState('');

  const run = (batched) => {
    const list = els.current.filter(Boolean);
    const t0 = performance.now();
    if (batched) {
      const widths = list.map((el) => el.offsetWidth); // 1 layout
      list.forEach((el, i) => {
        el.style.width = `${((widths[i] + 37) % 260) + 20}px`;
      });
    } else {
      list.forEach((el) => {
        const w = el.offsetWidth; // lectura -> fuerza layout si hay cambios pendientes
        el.style.width = `${((w + 37) % 260) + 20}px`; // escritura -> invalida el layout
      });
    }
    const ms = (performance.now() - t0).toFixed(1);
    setResult(`${batched ? 'Lecturas agrupadas' : 'Thrash'}: ${ms} ms para ${COUNT} elementos`);
  };

  return (
    <main className="lab">
      <h1>Layout thrash</h1>
      <p>Pulsa cada botón con DevTools &gt; Performance grabando y busca "Forced reflow".</p>
      <div className="controls">
        <button type="button" onClick={() => run(false)}>Thrash (mal)</button>
        <button type="button" onClick={() => run(true)}>Agrupado (bien)</button>
      </div>
      <p aria-live="polite">{result}</p>
      <div className="stage">
        {items.map((i) => (
          <div key={i} className="bar" ref={(el) => (els.current[i] = el)} />
        ))}
      </div>
    </main>
  );
}
