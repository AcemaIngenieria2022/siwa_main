import { informacion } from '@/data/contenido';
import styles from './Informacion.module.css';

export default function Informacion() {
  return (
    <section className={styles.informacion}>
      <div className="contenedor">
        <p className={styles.antetitulo}>{informacion.antetitulo}</p>
        <h2 className={styles.titulo}>
          {informacion.titulo.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </h2>
        <div className={styles.tarjetas}>
          {informacion.tarjetas.map((t, i) => (
            <article key={i} className={styles.tarjeta}>
              <h3>{t.titulo}</h3>
              <p>{t.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
