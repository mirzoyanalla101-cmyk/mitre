// Qué significa cada número, en palabras. Son descripciones generales del
// oficio, no el resultado de una simulación.
export function headAngleText(deg, trail) {
  const t = `${trail.toFixed(0)} mm de trail`;
  if (deg >= 72.5) return `Dirección cerrada (${t}): gira con poco gesto y responde rápido; a mucha velocidad se nota más nerviosa.`;
  if (deg >= 70.5) return `Dirección intermedia (${t}): rápida en curvas y tranquila en recta.`;
  return `Dirección lanzada (${t}): estable a velocidad y en bajadas con carga; más lenta en curvas cerradas.`;
}

export function chainstayText(mm) {
  if (mm <= 415) return 'Vainas cortas: la bici arranca viva y sube bien de pie, pero hay poco sitio para ruedas anchas o alforjas.';
  if (mm <= 440) return 'Vainas medias: sitio para ruedas de gravel sin perder agilidad.';
  return 'Vainas largas: estable y con sitio para alforjas sin tocarlas con el talón; algo menos ágil.';
}

export function stackText(mm) {
  if (mm <= 560) return 'Stack bajo: postura tumbada y aerodinámica; pide espalda y cuello flexibles.';
  if (mm <= 610) return 'Stack medio: postura deportiva que se aguanta varias horas.';
  return 'Stack alto: postura erguida, más cómoda para la espalda y para mirar el tráfico.';
}
