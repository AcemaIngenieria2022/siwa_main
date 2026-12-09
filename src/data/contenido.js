// Todo el contenido del sitio. Los componentes no llevan textos escritos dentro.
// Lo marcado como PENDIENTE usa textos de relleno hasta tener los definitivos.

export const LOREM_CORTO = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.';
export const LOREM_LARGO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.";

export const empresa = {
  nombre: 'Siwa Suministros',
  logos: {
    oscuro: '/imagenes/siwa-logo-oscuro.webp',
    claro: '/imagenes/siwa-logo-claro.webp',
    mono: '/imagenes/siwa-logo-mono.webp',
    proporcion: 900 / 327,
  },
  marcaA: '/imagenes/figma/marca-a.webp',
};

export const menu = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Productos', href: '/#productos' },
  { texto: 'Nosotros', href: '/#nosotros' },
  { texto: 'Contacto', href: '/#contacto' },
];

export const busquedaMenu = {
  placeholder: 'Busqueda...',
  etiqueta: 'Buscar en el sitio',
};

export const banner = {
  antetitulo: 'Siwa suministros',
  titulo: ['Importación en el', 'tiempo oportuno'],
  texto: 'Importamos y distrubuimos material eléctrico industrial para medición, control y gestión energética',
};

export const productos = {
  titulo: 'Nuestros productos',
  anterior: 'Producto anterior',
  siguiente: 'Producto siguiente',
  lista: [
    {
      nombre: 'Estación metereológica',
      texto: LOREM_CORTO, // PENDIENTE
      imagen: '/imagenes/figma/producto-estacion-meteorologica.webp',
      href: null,
    },
    {
      nombre: 'Centros de transformación',
      texto: 'Permiten la supervisión y control integral de parques solares.',
      imagen: '/imagenes/figma/producto-centro-transformacion.webp',
      href: '/centros-de-transformacion',
    },
    {
      nombre: 'Estación de carga',
      texto: LOREM_CORTO, // PENDIENTE
      imagen: '/imagenes/figma/producto-estacion-carga.webp',
      href: null,
    },
  ],
  inicial: 1,
};

export const informacion = {
  antetitulo: 'Información importante',
  titulo: ['Tiempo de importación', 'a tener en cuenta.'],
  tarjetas: [
    { titulo: 'Información importante', texto: LOREM_LARGO }, // PENDIENTE
    { titulo: 'Información importante', texto: LOREM_LARGO }, // PENDIENTE
  ],
};

export const porQue = {
  antetitulo: '¿Por qué con Siwa?',
  titulo: ['Nosotros te brindanos', 'productos de calidad.'],
  ventajas: [
    {
      titulo: 'Importación especializada',
      texto: 'Trabajamos con proveedores especializados para ofrecer los productos que tu proyecto necesita.',
    },
    { titulo: 'Atención técnica', texto: 'Ayudamos con soluciones eficientes y reales.' },
    {
      titulo: 'Tiempos oportunos',
      texto: 'Nos enfocamos en facilitarte a tiempo el acceso a productos que te ayuden a que tu proyectos genere lo que estás buscando',
    },
  ],
};

export const llamado = {
  antetitulo: '¿Necesitas un producto?',
  titulo: ['Cuéntanos qué estás', 'buscando.'],
  boton: { texto: 'Contactanos', href: '/#contacto' },
};

export const buscador = {
  titulo: '¿Buscas una referencia o marca específica?',
  texto: 'Ingresa el código, modelo o categoría del producto para consultar disponibilidad.',
  placeholder: 'Busca por referencia, marca o producto de medición...',
  boton: 'Buscar',
};

export const piePagina = {
  titulo: 'Siwa suministros',
  descripcion: 'Importación y distribución B2B de material eléctrico industrial para medición, control y gestión energética.',
  // PENDIENTE: confirmar números reales
  contactos: [
    { etiqueta: 'Comercial/Whatsapp:', valor: '(+57) 300 123 32 05', destacado: true },
    { etiqueta: 'Administrativo:', valor: '(+57) 301 456 87 32' },
  ],
  coberturas: [
    {
      etiqueta: 'Cobertura en colombia:',
      valor: 'atendemos empresas en Bogotá, Medellín, Cali, Barranquilla, Cúcuta, Bucaramanga, Cartagena, Manizales, Pereira, Ibagué, Santa Marta, Pasto y otras ciudades y municipios del país.',
    },
    {
      etiqueta: 'Atención en Latinoamérica:',
      valor: 'Perú, Ecuador, Venezuela, México, Nicaragua, El Salvador, Guatemala, Chile, Argentina, Brasil, Panamá, Paraguay, Uruguay y Bolivia.',
    },
  ],
  derechos: '@ 2026 Siwa Suministros. Todos los derechos reservados.',
};

export const formulario = {
  titulo: 'Solicitar cotización / Contacto',
  campos: [
    { nombre: 'nombre', etiqueta: 'Nombre o empresa', placeholder: 'Tu nombre / Empresa', tipo: 'text', autocompletar: 'organization' },
    { nombre: 'correo', etiqueta: 'Correo electronico', placeholder: 'correo@ejemplo.com', tipo: 'email', autocompletar: 'email' },
    { nombre: 'telefono', etiqueta: 'Teléfono', placeholder: 'Número de contacto', tipo: 'tel', autocompletar: 'tel' },
    { nombre: 'mensaje', etiqueta: 'Requerimiento', placeholder: 'Escribe el producto o requerimiento de tu interés...', tipo: 'textarea' },
  ],
  boton: 'Enviar mensaje',
  enviando: 'Enviando...',
  exito: 'Gracias, recibimos tu mensaje. Te contactaremos pronto.',
  error: 'No pudimos enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.',
  pendiente: 'El envío del formulario se activa en el siguiente paso del proyecto.',
};

export const centros = {
  metadata: {
    titulo: 'Centros de transformación | Siwa Suministros',
    descripcion: 'Diseño, suministro, montaje y puesta en servicio de centros de transformación para parques solares.',
  },
  titulo: 'Centros de transformación',
  intro:
    'En Siwa diseñamos, suministramos, montamos y ponemos en servicio centros de transformación que permiten la supervisión y control integral de parques solares. Nuestras soluciones integran monitoreo avanzado, protección, automatización y comunicación, adaptadas a las necesidades técnicas de cada proyecto.',
  beneficios: {
    titulo: 'Beneficios de los centros de transformación para granjas solares',
    lista: [
      { titulo: 'Integración total:', texto: 'concentramos en un solo sistema la protección, el control y la supervisión del parque solar.' },
      { titulo: 'Eficiencia energética', texto: ': optimizamos la transferencia de energía desde los inversores hasta el punto de conexión con la red.' },
      { titulo: 'Diseño modular y adaptable:', texto: 'estructuras SKID que se ajustan a las condiciones y capacidad de cada proyecto.' },
      { titulo: 'Seguridad garantizada', texto: ': equipos con sistemas de protección, monitoreo y respaldo eléctrico (UPS) que aseguran continuidad operativa.' },
      { titulo: 'Cumplimiento técnico y normativo:', texto: 'desarrollos alineados con las regulaciones del sector energético y estándares RETIE.' },
      { titulo: 'Mayor confiabilidad operativa:', texto: 'componentes de alta calidad que prolongan la vida útil del sistema y reducen mantenimientos correctivos.' },
    ],
  },
  componentes: {
    titulo: 'Componentes principales:',
    lista: [
      'Transformador de potencia de 1.5 MVA.',
      'Tablero agrupador de inversores 800 V.',
      'Tablero de servicios auxiliares, incluyendo sistema UPS.',
      'Estructura SKID con cerramiento y techo.',
      'Sistema de monitoreo para mini granjas solares.',
      'Suministro de reconectadores y puntos de medida para granjas solares.',
    ],
  },
  galeria: {
    degradado: '/imagenes/figma/degradado-galeria.webp',
    anterior: 'Foto anterior',
    siguiente: 'Foto siguiente',
    fotos: [
      { src: '/imagenes/figma/centro-foto-1.webp', alt: 'Centro de transformación con cerramiento metálico en un parque solar' },
      { src: '/imagenes/figma/centro-foto-2.webp', alt: 'Centro de transformación instalado junto a la red eléctrica' },
      { src: '/imagenes/figma/centro-foto-3.webp', alt: 'Vista frontal de un centro de transformación con techo' },
    ],
  },
};

export const sitio = {
  titulo: 'Siwa Suministros',
  descripcion: 'Importación y distribución B2B de material eléctrico industrial para medición, control y gestión energética.',
};

// Interruptores de funciones
export const funciones = {
  formularioActivo: false, // se activa cuando exista /api/contact
};
