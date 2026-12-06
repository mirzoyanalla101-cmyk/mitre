import { useEffect, useRef, useState } from 'react';
import './BoxesLab.css';

// Fase 0.1: el mismo movimiento de dos formas.
// Grábalo en DevTools > Performance y compara Layout/Paint por fotograma.
const COUNT = 100;
const lanes = Array.from({ length: COUNT }, (_, i) => i);

export default function BoxesLab() {
  const [mode, setMode] = useState('transform');
  const [running, setRunning] = useState(false);
  const boxes = useRef([]);

  useEffect(() => {
    if (!running) return undefined;
    let id;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) / 1000;
      boxes.current.forEach((el, i) => {
        if (!el) return;
        const x = (Math.sin(t * 2 + i * 0.15) + 1) * 120;
        if (mode === 'left') {
          el.style.transform = '';
          el.style.left = `${x}px`; // propiedad de layout: layout + paint cada fotograma
        } else {
          el.style.left = '0px';
          el.style.transform = `translateX(${x}px)`; // solo composición
        }
      });
      id = requestAnimationFrame(tick);
    };

    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running, mode]);

  return (
    <main className="lab">
      <h1>left vs transform</h1>
      <div className="controls">
        <button type="button" onClick={() => setRunning((r) => !r)}>
          {running ? 'Parar' : 'Empezar'}
        </button>
        <label>
          <input type="radio" name="mode" checked={mode === 'left'} onChange={() => setMode('left')} /> left
        </label>
        <label>
          <input type="radio" name="mode" checked={mode === 'transform'} onChange={() => setMode('transform')} /> transform
        </label>
      </div>
      <div className="stage">
        {lanes.map((i) => (
          <div className="lane" key={i}>
            <div className="box" ref={(el) => (boxes.current[i] = el)} />
          </div>
        ))}
      </div>
    </main>
  );
}
