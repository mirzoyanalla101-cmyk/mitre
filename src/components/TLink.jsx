import { Link, useNavigate } from 'react-router-dom';
import { navigateWithTransition, supportsViewTransitions } from '../motion/transition.js';
import { recordFirst } from '../motion/flip.js';

// Enlace interno con transición. Respeta Cmd/Ctrl+clic (abrir en pestaña nueva).
// flipKey + flipRef: elemento compartido para el FLIP manual (sin View Transitions).
export default function TLink({ to, flipKey, flipRef, onClick, ...rest }) {
  const navigate = useNavigate();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (flipKey && !supportsViewTransitions()) recordFirst(flipKey, flipRef?.current);
    navigateWithTransition(navigate, to);
  };
  return <Link to={to} onClick={handle} {...rest} />;
}
