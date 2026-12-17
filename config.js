// Configuración comercial. Para WhatsApp puedes usar el celular colombiano con o sin el prefijo 57.
window.NEXO_CONFIG = {
  whatsapp: '3027515644',
  planes: [
    { nombre: 'Básico', precio: 79000, bloques: 1, imagenes: 2, detalle: 'Para presentar un producto en un video corto.' },
    { nombre: 'Lanzamiento', precio: 120000, bloques: 2, imagenes: 3, detalle: 'Para mostrar el producto y dónde conseguirlo.' },
    { nombre: 'Profesional', precio: 299000, bloques: 4, imagenes: 6, detalle: 'Para dar a conocer varias líneas o una colección.' },
    { nombre: 'Mensual', precio: 549000, bloques: 8, imagenes: 12, detalle: 'Para mantener tus redes activas durante el mes.', mensual: true }
  ],
  // Precios iniciales en COP. El mantenimiento es mensual y opcional.
  desarrollo: [
    {
      id: 'landing', nombre: 'Landing page', precio: 499000, mantenimiento: 49000,
      incluye: ['Hasta cinco secciones', 'Formulario y WhatsApp'],
      ejemplo: 'Quiero mostrar los servicios de mi barbería y recibir consultas por WhatsApp.',
      pregunta: '¿Qué quieres promocionar?'
    },
    {
      id: 'premium', nombre: 'Web premium', precio: 899000, mantenimiento: 49000,
      incluye: ['Animaciones a medida', 'Galería y cotizador'],
      ejemplo: 'Quiero una galería de eventos con videos y un formulario para pedir presupuesto.',
      pregunta: '¿Cómo imaginas tu página?'
    },
    {
      id: 'shop', nombre: 'Tienda virtual', precio: 1990000, mantenimiento: 149000,
      incluye: ['Catálogo y carrito', 'Gestión de pedidos'],
      ejemplo: 'Vendo 30 modelos de tenis. Quiero que el cliente elija la talla y pague en línea.',
      pregunta: '¿Qué venderás y cómo quieres cobrar?'
    },
    {
      id: 'app', nombre: 'Aplicación web', precio: 3500000, mantenimiento: 249000, mensualDesde: true,
      incluye: ['Panel con acceso privado', 'Reservas o inventario'],
      ejemplo: 'Quiero que mis clientes reserven citas y que mi equipo administre los horarios.',
      pregunta: '¿Qué tarea quieres resolver y quién usará la app?'
    },
    {
      id: 'empresa', nombre: 'Web empresarial', precio: 1290000, mantenimiento: 99000,
      ejemplo: 'Necesitamos páginas para servicios, equipo y contacto, con un mapa de nuestras sedes.',
      pregunta: '¿Qué páginas necesita tu empresa?'
    },
    {
      id: 'movil', nombre: 'App móvil', precio: 6500000, mantenimiento: 249000, mensualDesde: true,
      ejemplo: 'Necesitamos una app para Android y iOS que muestre el estado de las entregas.',
      pregunta: '¿Qué harán tus usuarios en el celular?'
    },
    {
      id: 'software', nombre: 'Software a medida', precio: null, mantenimiento: null,
      ejemplo: 'Queremos conectar el inventario de dos locales con el sistema que usamos para vender.',
      pregunta: '¿Qué procesos o sistemas necesitas conectar?'
    }
  ]
};
