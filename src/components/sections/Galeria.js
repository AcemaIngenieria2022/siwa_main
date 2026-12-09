'use client';

import { useState } from 'react';
import Image from 'next/image';
import { centros } from '@/data/contenido';
import styles from './Galeria.module.css';

const { fotos, anterior, siguiente, degradado } = centros.galeria;
// Se repiten las fotos para que el carrusel siempre tenga fotos a ambos lados.
const items = [...fotos, ...fotos];
const m = items.length;

function posicion(i, activo) {
  let d = (((i - activo) % m) + m) % m;
  if (d >= m - 1) d -= m; // una foto queda a la izquierda, lista para entrar
  return d;
}

export default function Galeria() {
  const [estado, setEstado] = useState({ activo: 0, anterior: 0 });
  const mover = (paso) => setEstado((e) => ({ activo: (e.activo + paso + m) % m, anterior: e.activo }));

  return (
    <section className={styles.galeria} aria-roledescription="carrusel" aria-label="Galería de centros de transformación">
      <svg className={styles.onda} viewBox="0 0 1728 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 58C150 78 300 88 460 84C800 76 1050 20 1300 6C1480 -3 1620 0 1728 2V91H0Z" />
      </svg>

      <div className={styles.zona}>
        <ul className={styles.pista}>
          {items.map((f, i) => {
            const pos = posicion(i, estado.activo);
            const salto = Math.abs(pos - posicion(i, estado.anterior)) > 1;
            return (
              <li
                key={i}
                className={styles.foto}
                style={{ '--pos': pos }}
                data-salto={salto}
                data-oculta={pos < 0}
                aria-hidden={pos < 0 || pos > 2}
              >
                <Image src={f.src} alt={f.alt} width={890} height={586} />
              </li>
            );
          })}
        </ul>

        {/* Degradado naranja del Figma sobre el lado derecho de la galería */}
        <Image src={degradado} alt="" width={1728} height={511} className={styles.degradado} aria-hidden="true" />

        <button type="button" className={styles.boton} data-lado="izq" onClick={() => mover(-1)} aria-label={anterior}>
          <svg viewBox="0 0 74 74" aria-hidden="true">
            <circle cx="37" cy="37" r="37" />
            <path d="M25 37l20-14v28z" />
          </svg>
        </button>
        <button type="button" className={styles.boton} data-lado="der" onClick={() => mover(1)} aria-label={siguiente}>
          <svg viewBox="0 0 74 74" aria-hidden="true">
            <circle cx="37" cy="37" r="37" />
            <path d="M49 37L29 51V23z" />
          </svg>
        </button>
      </div>
    </section>
  );
}
