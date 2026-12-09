// Validación compartida por el formulario (cliente) y, más adelante, la API (servidor).
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarContacto(datos) {
  const errores = {};
  const limpio = (v) => String(v ?? '').trim();

  if (limpio(datos.nombre).length < 2) errores.nombre = 'Escribe tu nombre o empresa.';
  if (!CORREO.test(limpio(datos.correo))) errores.correo = 'Escribe un correo válido.';
  if (limpio(datos.telefono) && !/^[\d\s()+-]{7,20}$/.test(limpio(datos.telefono)))
    errores.telefono = 'Escribe un número válido.';
  if (limpio(datos.mensaje).length < 5) errores.mensaje = 'Cuéntanos qué producto necesitas.';

  return { valido: Object.keys(errores).length === 0, errores };
}
