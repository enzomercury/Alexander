/* =========================================================
   DATOS DEL PORTAFOLIO — editá este archivo para sumar trabajos
   ---------------------------------------------------------
   Para agregar un proyecto nuevo:
   1. Copiá las imágenes en assets/img/portfolio/ (JPG, PNG o WebP).
   2. Agregá un objeto al final de PROYECTOS con la misma forma
      que los de abajo. "portada" es la imagen de la tarjeta;
      "imagenes" es la galería que se abre al hacer clic.
   3. Si usás una categoría nueva, aparece sola en los filtros.
   ========================================================= */

window.OUSIA_CONFIG = {
  email: "ousiadesign34@gmail.com",
  // WhatsApp en formato internacional, solo números (+598 092 705 850 → 59892705850)
  whatsapp: "59892705850",
  whatsappTexto: "+598 092 705 850",
  instagram: [
    { usuario: "ousia_design", etiqueta: "Ousia" },
    { usuario: "alexandersilveiraq", etiqueta: "Alexander" }
  ]
};

const P = "assets/img/portfolio/";

const L = "assets/img/logos/";
const RO = "assets/img/roman/";

/* =========================================================
   COLECCIONES — cada marca se muestra cerrada y se despliega
   con un botón. Para una marca nueva: agregá una colección acá
   y poné su id en el campo «coleccion» de cada proyecto.
   Si la colección tiene un solo proyecto, al desplegarla se
   muestran directamente sus láminas.
   ========================================================= */
window.COLECCIONES = [
  {
    id: "ousia",
    titulo: "Ousia",
    subtitulo: "Manual de marca y aplicaciones · 2025",
    descripcion: "La identidad completa del estudio: logotipo, Conrado, paleta, patrones, papelería, indumentaria, campaña, editorial, señalética, ploteo y más.",
    portada: P + "ousia-08.webp",
    tema: "ousia"
  },
  {
    id: "roman",
    titulo: "Román Odontología",
    subtitulo: "Manual de identidad visual · 2026",
    descripcion: "Un símbolo que une nombre y especialidad: la R de Román dentro de la pieza dental y una órbita que sugiere cuidado. Paleta menta y verde profundo.",
    portada: RO + "roman-01.webp",
    tema: "roman"
  }
];

window.PROYECTOS = [
  {
    id: "roman-odontologia",
    titulo: "Román Odontología",
    categoria: "Branding",
    coleccion: "roman",
    anio: 2026,
    destacado: true,
    portada: RO + "roman-01.webp",
    resumen:
      "Manual de identidad visual para una clínica odontológica. Un símbolo que une nombre y especialidad: la R de Román construida dentro de la pieza dental y una órbita que sugiere movimiento, protección y cuidado. Paleta menta y verde profundo, tipografía Montserrat, papelería y redes sociales.",
    imagenes: [1,2,3,4,5,6,7,8,9,10].map(n => RO + "roman-" + String(n).padStart(2, "0") + ".webp")
  },
  {
    id: "identidad-ousia",
    titulo: "Identidad Ousia",
    categoria: "Branding",
    coleccion: "ousia",
    anio: 2025,
    destacado: true,
    portada: P + "ousia-08.webp",
    resumen:
      "Manual de marca completo para Ousia, estudio creativo de diseño gráfico e indumentaria. Un logotipo que une el tentáculo de un pulpo con las espirales del cosmos: el océano y el universo en un solo trazo.",
    imagenes: [P + "ousia-01.webp", P + "ousia-02.webp", P + "ousia-07.webp", P + "ousia-08.webp", P + "ousia-03.webp", P + "ousia-04.webp", P + "ousia-05.webp", P + "ousia-06.webp"]
  },
  {
    id: "conrado",
    titulo: "Conrado, guía de lo invisible",
    categoria: "Ilustración",
    coleccion: "ousia",
    anio: 2025,
    destacado: true,
    portada: P + "conrado-ficha.webp",
    resumen:
      "La mascota de la marca: un pulpo inteligente, estratega y adaptable que observa, aprende y transforma. Ficha de personaje, huella digital y familia de ilustraciones en violeta, verde y gris.",
    imagenes: [P + "ousia-10.webp", P + "ousia-12.webp", P + "ilustraciones.webp"]
  },
  {
    id: "color-tipo",
    titulo: "Paleta y tipografía",
    categoria: "Branding",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "tentaculo.webp",
    resumen:
      "Violeta para el misterio y la creatividad, verde para la tensión armónica, gris para el descanso visual. Tipografías Estrella, Monument y Calibri.",
    imagenes: [P + "ousia-11.webp", P + "ousia-09.webp"]
  },
  {
    id: "patrones",
    titulo: "Patrones digitales y manuales",
    categoria: "Ilustración",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "ousia-14.webp",
    resumen:
      "Patrones repetitivos con el pulpo, el cohete y el isotipo, y un patrón manual hecho con sellos de espuma y tinta china que simulan huellas de pulpo, escaneado y digitalizado.",
    imagenes: [P + "ousia-13.webp", P + "ousia-14.webp", P + "ousia-25.webp"]
  },
  {
    id: "papeleria",
    titulo: "Papelería corporativa",
    categoria: "Branding",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "papeleria.webp",
    resumen: "Tarjetas, hojas membretadas, sobres y carpetas que llevan el sistema gráfico de Ousia a cada pieza impresa.",
    imagenes: [P + "ousia-15.webp"]
  },
  {
    id: "despegue-coleccion",
    titulo: "Colección El Despegue",
    categoria: "Indumentaria",
    coleccion: "ousia",
    anio: 2025,
    destacado: true,
    portada: P + "remera-modelo.webp",
    resumen:
      "Primera colección de Ousia: remera oversize 100 % algodón hecha en Uruguay, con ficha técnica, colores disponibles y etiquetas colgantes.",
    imagenes: [P + "ousia-22.webp", P + "ousia-21.webp", P + "ousia-23.webp", P + "ousia-24.webp", P + "etiquetas.webp"]
  },
  {
    id: "despegue-campana",
    titulo: "Campaña Edición Limitada",
    categoria: "Publicidad",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "cartel-poster.webp",
    resumen: "Cartelería y banners colgantes para el lanzamiento de El Despegue, del póster al exhibidor rodante.",
    imagenes: [P + "ousia-26.webp", P + "ousia-27.webp", P + "ousia-28.webp", P + "banners.webp"]
  },
  {
    id: "revista",
    titulo: "Revista Ousia",
    categoria: "Editorial",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "revistas.webp",
    resumen: "Diseño editorial de una revista sobre marketing, storytelling y diseño con IA, con la colección El Despegue en portada.",
    imagenes: [P + "ousia-29.webp", P + "ousia-30.webp"]
  },
  {
    id: "senaletica",
    titulo: "Señalética corporativa",
    categoria: "Espacios",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "senal-reunion.webp",
    resumen: "Familia de pictogramas y sistema de señales para orientar dentro del estudio: zona de creatividad, sala de reunión, terraza y más.",
    imagenes: [P + "ousia-17.webp", P + "ousia-18.webp", P + "ousia-19.webp", P + "ousia-20.webp"]
  },
  {
    id: "fachada",
    titulo: "Fachada del estudio",
    categoria: "Espacios",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "ousia-16.webp",
    resumen: "La marca aplicada a la arquitectura: el isotipo como protagonista de la fachada.",
    imagenes: [P + "ousia-16.webp"]
  },
  {
    id: "ploteo",
    titulo: "Ploteo vehicular",
    categoria: "Publicidad",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "jeep.webp",
    resumen: "Conrado abraza el vehículo: un ploteo en verde y violeta pensado para que la marca se mueva por la ciudad.",
    imagenes: [P + "ousia-31.webp"]
  },
  {
    id: "carteles",
    titulo: "Tu empresa necesita destacarse",
    categoria: "Publicidad",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "cartel-calle.webp",
    resumen: "Serie de carteles para vía pública: «No es solo diseño. Es esencia».",
    imagenes: [P + "ousia-32.webp", P + "ousia-33.webp"]
  },
  {
    id: "merch",
    titulo: "Piezas y exhibidores",
    categoria: "Producto",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "ousia-34.webp",
    resumen: "Mini calendario 2026, llavero, imán, stickers y exhibidores para revista, producto y manual.",
    imagenes: [P + "ousia-34.webp", P + "ousia-35.webp"]
  },
  {
    id: "mockups",
    titulo: "Mockups en contexto",
    categoria: "Indumentaria",
    coleccion: "ousia",
    anio: 2025,
    portada: P + "surf.webp",
    resumen: "La marca fuera del papel: tabla de surf y remera frente al mar.",
    imagenes: [P + "ousia-36.webp", P + "surf.webp", P + "mar.webp"]
  }

  /* Ejemplo para copiar:
  ,{
    id: "nuevo-proyecto",
    titulo: "Nombre del proyecto",
    categoria: "Branding",
    coleccion: "ousia",
    anio: 2026,
    portada: P + "mi-portada.webp",
    resumen: "Una o dos frases sobre el encargo y la solución.",
    imagenes: [P + "mi-portada.webp", P + "detalle-1.webp"]
  }
  */
];

/* =========================================================
   LOGOTIPOS — carrusel de la sección «Logotipos»
   Para sumar uno: copiá la imagen (fondo blanco) a assets/img/logos/
   y agregá una línea { nombre, imagen }. «nota» es opcional.
   ========================================================= */
window.LOGOS = [
  { nombre: "Kora de Dragón", imagen: L + "kora-de-dragon.webp" },
  { nombre: "Amora indumentaria", imagen: L + "amora.webp" },
  { nombre: "señalARTE", imagen: L + "senalarte.webp" },
  { nombre: "Oasis", imagen: L + "oasis.webp" },
  { nombre: "Rival", imagen: L + "rival.webp" },
  { nombre: "COA Artigas", imagen: L + "coa-artigas.webp" },
  { nombre: "Vista Cadiao", imagen: L + "vista-cadiao.webp" },
  { nombre: "ER Desarrollo web", imagen: L + "er-desarrollo-web.webp" },
  { nombre: "Starbucks", imagen: L + "starbucks-concepto.webp", nota: "Rediseño conceptual, no oficial" }
];

/* =========================================================
   OPINIONES DE CLIENTES — versiones resumidas
   ========================================================= */
window.OPINIONES = [
  { texto: "Trabajar con Alexander fue un antes y un después para nuestra marca. Captó perfectamente la esencia que buscábamos transmitir.", nombre: "Martín Cáceres", rol: "Fundador de emprendimiento local" },
  { texto: "El proceso de rebranding con OUSIA fue impecable. Hoy nuestra empresa luce moderna, sólida y comunica exactamente lo que somos.", nombre: "Valentina Suárez", rol: "Directora de proyecto editorial" },
  { texto: "Destaco muchísimo la creatividad y la seriedad en los plazos de entrega. Nos ayudó a diferenciarnos por completo en el mercado.", nombre: "Joaquín Pérez", rol: "Emprendedor y diseñador de servicios" }
];
