import Image from 'next/image';
import { empresa } from '@/data/contenido';

export default function LogoSiwa({ variante = 'oscuro', className, priority = false }) {
  return (
    <Image
      src={empresa.logos[variante]}
      alt={empresa.nombre}
      width={900}
      height={Math.round(900 / empresa.logos.proporcion)}
      className={className}
      priority={priority}
    />
  );
}
