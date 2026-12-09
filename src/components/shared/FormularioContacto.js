'use client';

import { useState } from 'react';
import { formulario, funciones } from '@/data/contenido';
import { validarContacto } from '@/lib/validarContacto';
import styles from './FormularioContacto.module.css';

export default function FormularioContacto() {
  const [estado, setEstado] = useState('inicial'); // inicial | enviando | exito | error | pendiente
  const [errores, setErrores] = useState({});

  async function enviar(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = Object.fromEntries(new FormData(form));
    const { valido, errores: nuevos } = validarContacto(datos);
    setErrores(nuevos);
    if (!valido) return;

    if (!funciones.formularioActivo) {
      setEstado('pendiente');
      return;
    }

    setEstado('enviando');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
      if (!r.ok) throw new Error();
      form.reset();
      setEstado('exito');
    } catch {
      setEstado('error');
    }
  }

  const mensaje = { exito: formulario.exito, error: formulario.error, pendiente: formulario.pendiente }[estado];

  return (
    <form className={styles.formulario} onSubmit={enviar} noValidate>
      <h2 className={styles.titulo}>{formulario.titulo}</h2>

      {formulario.campos.map((c) => {
        const id = `contacto-${c.nombre}`;
        const props = {
          id,
          name: c.nombre,
          placeholder: c.placeholder,
          'aria-invalid': Boolean(errores[c.nombre]),
          'aria-describedby': errores[c.nombre] ? `${id}-error` : undefined,
        };
        return (
          <div key={c.nombre} className={styles.campo}>
            <label htmlFor={id}>{c.etiqueta}</label>
            {c.tipo === 'textarea' ? (
              <textarea {...props} rows={4} />
            ) : (
              <input {...props} type={c.tipo} autoComplete={c.autocompletar} />
            )}
            {errores[c.nombre] && (
              <span id={`${id}-error`} className={styles.error}>
                {errores[c.nombre]}
              </span>
            )}
          </div>
        );
      })}

      {/* Campo trampa para bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contacto-sitio">Sitio</label>
        <input id="contacto-sitio" name="sitio" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className={styles.boton} disabled={estado === 'enviando'}>
        {estado === 'enviando' ? formulario.enviando : formulario.boton}
      </button>

      <p className={styles.estado} role="status" data-estado={estado}>
        {mensaje}
      </p>
    </form>
  );
}
