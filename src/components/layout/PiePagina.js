import LogoSiwa from '@/components/shared/LogoSiwa';
import FormularioContacto from '@/components/shared/FormularioContacto';
import { piePagina } from '@/data/contenido';
import styles from './PiePagina.module.css';

export default function PiePagina() {
  return (
    <footer className={styles.pie} id="contacto">
      <svg className={styles.onda} viewBox="0 0 1728 1224" preserveAspectRatio="none" aria-hidden="true">
        <path d="M560 1225C760 1160 890 1090 1000 1012C1160 900 1360 790 1728 836V1225Z" />
      </svg>

      <div className={styles.interior}>
        <div className={styles.datos}>
          <h2 className={styles.titulo}>{piePagina.titulo}</h2>
          <p className={styles.descripcion}>{piePagina.descripcion}</p>

          <ul className={styles.contactos}>
            {piePagina.contactos.map((c) => (
              <li key={c.etiqueta} data-destacado={Boolean(c.destacado)}>
                <strong>{c.etiqueta}</strong> {c.valor}
              </li>
            ))}
          </ul>

          {piePagina.coberturas.map((c) => (
            <p key={c.etiqueta} className={styles.cobertura}>
              <strong>{c.etiqueta}</strong> {c.valor}
            </p>
          ))}

          <p className={styles.derechos}>{piePagina.derechos}</p>
        </div>

        <div className={styles.lateral}>
          <LogoSiwa variante="claro" className={styles.logo} />
          <FormularioContacto />
        </div>
      </div>
    </footer>
  );
}
