import { centros } from '@/data/contenido';
import styles from './CentrosIntro.module.css';

export default function CentrosIntro() {
  const { beneficios, componentes } = centros;
  return (
    <section className={styles.intro}>
      <h1 className={styles.titulo}>{centros.titulo}</h1>
      <div className={styles.interior}>
        <p className={styles.texto}>{centros.intro}</p>

        <div className={styles.columnas}>
          <div className={styles.beneficios}>
            <h2>{beneficios.titulo}</h2>
            <ul>
              {beneficios.lista.map((b) => (
                <li key={b.titulo}>
                  <strong>{b.titulo}</strong>
                  {b.texto.startsWith(':') ? '' : ' '}
                  {b.texto}
                </li>
              ))}
            </ul>
          </div>

          <aside className={styles.tarjeta}>
            <h2>{componentes.titulo}</h2>
            <ul>
              {componentes.lista.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <svg className={styles.onda} viewBox="0 0 659 190" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 3C120 -15 230 12 330 92C430 170 560 178 659 175V191H0Z" />
            </svg>
            <span className={styles.logo} role="img" aria-label="Siwa Suministros" />
          </aside>
        </div>
      </div>
    </section>
  );
}
