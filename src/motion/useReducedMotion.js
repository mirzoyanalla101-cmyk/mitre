import { useSyncExternalStore } from 'react';
import { prefersReduced, onReducedChange } from './reducedMotion.js';

// Se vuelve a pintar si el usuario cambia la preferencia con la web abierta.
export function useReducedMotion() {
  return useSyncExternalStore(onReducedChange, prefersReduced, () => false);
}
