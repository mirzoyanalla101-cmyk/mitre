import { useEffect } from 'react';

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Mitre` : 'Mitre — cuadros de acero a medida';
  }, [title]);
}
