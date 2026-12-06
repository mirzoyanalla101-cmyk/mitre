// Punto de entrada del motor de animación.
export { subscribe, subscriberCount, stats } from './loop.js';
export { scroll, startScroll } from './scroll.js';
export { measure, getMeasure, remeasureAll, startMeasure } from './measure.js';
export { observe } from './observe.js';
export { progress, RANGES } from './progress.js';
export * from './easing.js';
export { createSpring } from './spring.js';
export { prefersReduced, onReducedChange, responsiveDuration } from './reducedMotion.js';
export { useScrollProgress } from './useScrollProgress.js';
export { useReducedMotion } from './useReducedMotion.js';
export { default as Reveal } from './Reveal.jsx';
export { default as DevOverlay } from './DevOverlay.jsx';

export function startMotion() {
  startScroll();
  startMeasure();
}
