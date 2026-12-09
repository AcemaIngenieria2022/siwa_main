'use client';

import IconoLupa from '@/components/shared/IconoLupa';
import { buscador } from '@/data/contenido';
import styles from './Buscador.module.css';

export default function Buscador() {
  return (
    <section className={styles.buscador}>
      <div className={styles.interior}>
        <h2 className={styles.titulo}>{buscador.titulo}</h2>
        <p className={styles.texto}>{buscador.texto}</p>
        {/* PENDIENTE: definir a dónde lleva la búsqueda */}
        <form className={styles.formulario} role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="busqueda-referencia" className="sr-only">
            {buscador.titulo}
          </label>
          <input id="busqueda-referencia" name="q" type="search" placeholder={buscador.placeholder} />
          <button type="submit">
            <IconoLupa className={styles.lupa} />
            <span>{buscador.boton}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
