import LogoSiwa from '@/components/shared/LogoSiwa';
import { porQue } from '@/data/contenido';
import styles from './PorQue.module.css';

export default function PorQue() {
  return (
    <section className={styles.porQue} id="nosotros">
      <svg className={styles.onda} viewBox="0 0 1728 763" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 332C90 316 200 312 320 330C600 372 720 520 900 625C1050 712 1190 752 1290 763H0Z" />
      </svg>

      <div className={styles.interior}>
        <div className={styles.encabezado}>
          <p className={styles.antetitulo}>{porQue.antetitulo}</p>
          <h2 className={styles.titulo}>
            {porQue.titulo.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
        </div>

        <ul className={styles.ventajas}>
          {porQue.ventajas.map((v) => (
            <li key={v.titulo}>
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
            </li>
          ))}
        </ul>
      </div>

      <LogoSiwa variante="mono" className={styles.logo} />
    </section>
  );
}
