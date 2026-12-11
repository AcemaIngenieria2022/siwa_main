import { banner } from '@/data/contenido';
import styles from './Banner.module.css';

export default function Banner() {
  return (
    <section className={styles.banner} id="inicio">
      <div className={styles.contenido}>
        <p className={styles.antetitulo}>{banner.antetitulo}</p>
        <h1 className={styles.titulo}>
          {banner.titulo.map((linea) => (
            <span key={linea}>{linea}</span>
          ))}
        </h1>
        <p className={styles.texto}>{banner.texto}</p>
      </div>
    </section>
  );
}
