// Bicis terminadas (BRAND.md). Las medidas son las de su plano, en mm y grados.
export const BIKES = [
  {
    slug: 'cierzo',
    name: 'Cierzo',
    owner: 'Marta',
    use: 'Gravel',
    summary: 'Para salir de Zaragoza con viento de cara y volver por caminos.',
    geo: { headAngle: 71, seatAngle: 73, stack: 590, reach: 385, chainstay: 430, headTube: 150 },
    paint: '#3f5a4c',
  },
  {
    slug: 'moncayo',
    name: 'Moncayo',
    owner: 'Luis',
    use: 'Carretera',
    summary: 'Ligera, para subir puertos largos sin prisa.',
    geo: { headAngle: 73, seatAngle: 73.5, stack: 560, reach: 390, chainstay: 410, headTube: 140 },
    paint: '#7a2a20',
  },
  {
    slug: 'recado',
    name: 'Recado',
    owner: 'Pablo',
    use: 'Ciudad',
    summary: 'Con portabultos delantero para la compra de la semana.',
    geo: { headAngle: 69.5, seatAngle: 72.5, stack: 640, reach: 370, chainstay: 440, headTube: 180 },
    paint: '#2f4a6b',
  },
  {
    slug: 'bardenas',
    name: 'Bardenas',
    owner: 'Ana',
    use: 'Viaje',
    summary: 'Con alforjas, para dormir fuera una semana entera.',
    geo: { headAngle: 70.5, seatAngle: 73, stack: 610, reach: 380, chainstay: 455, headTube: 165 },
    paint: '#6b5a2f',
  },
];

export const bikeBySlug = (slug) => BIKES.find((b) => b.slug === slug);
