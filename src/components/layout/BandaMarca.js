import Image from 'next/image';
import { empresa } from '@/data/contenido';
import styles from './BandaMarca.module.css';

export default function BandaMarca() {
  return (
    <div className={styles.banda} aria-hidden="true">
      <Image src={empresa.marcaA} alt="" width={460} height={328} className={styles.marca} />
    </div>
  );
}
