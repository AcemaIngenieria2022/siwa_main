'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Flecha from '@/components/shared/Flecha';
import { productos } from '@/data/contenido';
import styles from './Productos.module.css';

const n = productos.lista.length;

// Posición de cada producto respecto al activo, dando la vuelta (…, -1, 0, 1, …).
function posicion(indice, activo) {
  let d = (((indice - activo) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

export default function Productos() {
  const [estado, setEstado] = useState({ activo: productos.inicial, anterior: productos.inicial });

  const mover = (paso) =>
    setEstado((e) => ({ activo: (e.activo + paso + n) % n, anterior: e.activo }));

  return (
    <section className={styles.productos} id="productos" aria-roledescription="carrusel" aria-label={productos.titulo}>
      <h2 className="sr-only">{productos.titulo}</h2>

      <div className={styles.flechas}>
        <button type="button" onClick={() => mover(-1)} aria-label={productos.anterior}>
          <Flecha direccion="izquierda" className={styles.flecha} />
        </button>
        <button type="button" onClick={() => mover(1)} aria-label={productos.siguiente}>
          <Flecha className={styles.flecha} />
        </button>
      </div>

      <ul className={styles.pista}>
        {productos.lista.map((p, i) => {
          const pos = posicion(i, estado.activo);
          const salto = Math.abs(pos - posicion(i, estado.anterior)) > 1;
          const activo = pos === 0;
          const Contenedor = p.href ? Link : 'div';
          return (
            <li
              key={p.nombre}
              className={styles.item}
              data-activo={activo}
              data-salto={salto}
              style={{ '--pos': pos }}
              aria-hidden={!activo}
            >
              <Contenedor {...(p.href ? { href: p.href, tabIndex: activo ? 0 : -1 } : {})} className={styles.enlace}>
                <div className={styles.tarjeta}>
                  <Image src={p.imagen} alt={p.nombre} width={1086} height={980} className={styles.imagen} loading="eager" />
                </div>
                <h3 className={styles.nombre}>{p.nombre}</h3>
                <p className={styles.texto}>{p.texto}</p>
              </Contenedor>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
