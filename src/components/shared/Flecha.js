// Flecha larga del carrusel de productos (línea con punta).
export default function Flecha({ direccion = 'derecha', className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 250 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={direccion === 'izquierda' ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M2 20h244M228 2l18 18-18 18" />
    </svg>
  );
}
