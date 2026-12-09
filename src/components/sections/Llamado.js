import Link from 'next/link';
import { llamado } from '@/data/contenido';
import styles from './Llamado.module.css';

export default function Llamado() {
  return (
    <section className={styles.llamado}>
      <div className={styles.interior}>
        <div>
          <p className={styles.antetitulo}>{llamado.antetitulo}</p>
          <h2 className={styles.titulo}>
            {llamado.titulo.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
        </div>
        <Link href={llamado.boton.href} className={styles.boton}>
          {llamado.boton.texto}
        </Link>
      </div>
    </section>
  );
}
