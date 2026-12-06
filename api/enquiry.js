// 8.3 Un único endpoint: valida, limita peticiones, guarda lo mínimo y "envía".
// - Acepta JSON (desde la web con JS) y formulario normal (sin JS → redirige).
// - Límite: 5 envíos por IP cada 10 minutos. En memoria: cada instancia de la
//   función tiene la suya, así que es un freno, no una garantía (ver DECISIONS).
// - Bandeja de salida: de momento, el "envío" es un console.log que se ve en
//   los logs de Vercel. Con Neon se guardaría en una tabla `outbox`.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

const USES = ['Carretera', 'Gravel', 'Viaje con alforjas', 'Ciudad', 'Todavía no lo sé'];

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function validate(body) {
  const errors = [];
  const height = Number(body.height);
  const inseam = Number(body.inseam);
  if (!(height >= 120 && height <= 220)) errors.push('height');
  if (!(inseam >= 50 && inseam <= 110)) errors.push('inseam');
  if (!USES.includes(body.use)) errors.push('use');
  const city = str(body.city, 80);
  const contact = str(body.contact, 120);
  if (!city) errors.push('city');
  if (contact.length < 6) errors.push('contact');
  return {
    errors,
    data: { height, inseam, use: body.use, current: str(body.current, 120), city, contact },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method' });
  }
  const isForm = !String(req.headers['content-type'] || '').includes('application/json');
  const body = req.body || {};
  const done = (status, payload) =>
    isForm
      ? res.redirect(303, status < 300 ? '/contacto/gracias' : '/contacto?error=1')
      : res.status(status).json(payload);

  // Bots: rellenan el campo trampa o envían en menos de 3 segundos.
  if (body.website) return done(200, { ok: true });
  if (!isForm && Number(body.elapsed) < 3000) return done(200, { ok: true });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0] || 'unknown';
  if (limited(ip)) return done(429, { error: 'rate' });

  const { errors, data } = validate(body);
  if (errors.length) return done(400, { error: 'invalid', fields: errors });

  console.log('[enquiry:outbox]', JSON.stringify({ at: new Date().toISOString(), ...data }));
  return done(200, { ok: true });
}
