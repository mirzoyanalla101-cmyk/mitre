import { useState } from 'react';
import FrameDrawing from '../components/FrameDrawing.jsx';
import { frameGeometry } from './frame.js';
import { headAngleText, chainstayText, stackText } from './consequences.js';
import { BIKES } from '../data/bikes.js';
import './geometry.css';

// 5.2 Tres controles y un dibujo que cambia con ellos, con la consecuencia en
// palabras. Son <input type="range"> nativos: funcionan con teclado (flechas,
// Inicio/Fin, RePág/AvPág) y los lectores de pantalla anuncian el valor.
const SLIDERS = [
  { key: 'headAngle', label: 'Ángulo de dirección', unit: '°', min: 67, max: 75, step: 0.5 },
  { key: 'chainstay', label: 'Largo de vainas', unit: 'mm', min: 400, max: 470, step: 1 },
  { key: 'stack', label: 'Stack (altura del frontal)', unit: 'mm', min: 520, max: 680, step: 5 },
];

export default function GeometryTool() {
  const [geo, setGeo] = useState(BIKES[1].geo);
  const [preset, setPreset] = useState(BIKES[1].slug);
  const g = frameGeometry(geo);

  const change = (key) => (e) => {
    setGeo((prev) => ({ ...prev, [key]: Number(e.target.value) }));
    setPreset(null);
  };

  return (
    <div className="geo-tool">
      <div className="geo-presets" role="group" aria-label="Ejemplos">
        {BIKES.map((b) => (
          <button key={b.slug} type="button" aria-pressed={preset === b.slug}
            onClick={() => { setGeo(b.geo); setPreset(b.slug); }}>
            {b.use}
          </button>
        ))}
      </div>
      <div className="geo-figure">
        <FrameDrawing geo={geo} annotate title="Dibujo del cuadro con las medidas elegidas" />
      </div>
      <div className="geo-controls">
        {SLIDERS.map((s) => (
          <div key={s.key} className="geo-slider">
            <label htmlFor={`geo-${s.key}`}>{s.label}</label>
            <output htmlFor={`geo-${s.key}`}>{geo[s.key]} {s.unit}</output>
            <input id={`geo-${s.key}`} type="range" min={s.min} max={s.max} step={s.step}
              value={geo[s.key]} onChange={change(s.key)} />
          </div>
        ))}
      </div>
      <ul className="geo-effects">
        <li>{headAngleText(geo.headAngle, g.trail)}</li>
        <li>{chainstayText(geo.chainstay)}</li>
        <li>{stackText(geo.stack)}</li>
        <li>Distancia entre ejes: {g.wheelbase.toFixed(0)} mm.</li>
      </ul>
      <p className="geo-note">
        Es un diagrama. Los ángulos, el trail y la distancia entre ejes están bien calculados
        (rueda de 680 mm, horquilla con 45 mm de avance); lo que se siente al montar es una
        descripción general, no una simulación.
      </p>
    </div>
  );
}
