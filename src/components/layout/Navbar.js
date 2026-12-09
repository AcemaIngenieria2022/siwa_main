'use client';

import { useState } from 'react';
import Link from 'next/link';
import LogoSiwa from '@/components/shared/LogoSiwa';
import IconoLupa from '@/components/shared/IconoLupa';
import { menu, busquedaMenu } from '@/data/contenido';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className={styles.barra}>
      <div className={styles.interior}>
        <Link href="/" className={styles.logo} onClick={cerrar}>
          <LogoSiwa priority />
        </Link>

        <button
          type="button"
          className={styles.hamburguesa}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="sr-only">Menú</span>
          <span className={styles.lineas} data-abierto={abierto} />
        </button>

        <div id="menu-principal" className={styles.panel} data-abierto={abierto}>
          <nav aria-label="Principal">
            <ul className={styles.menu}>
              {menu.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={cerrar}>
                    {item.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <form className={styles.busqueda} role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="busqueda-menu" className="sr-only">
              {busquedaMenu.etiqueta}
            </label>
            <input id="busqueda-menu" type="search" placeholder={busquedaMenu.placeholder} />
            <button type="submit" aria-label={busquedaMenu.etiqueta}>
              <IconoLupa className={styles.lupa} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
