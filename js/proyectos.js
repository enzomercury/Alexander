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

// Las páginas en otro idioma viven en una subcarpeta (pt/) y avisan con data-root="../"
const ROOT = document.documentElement.dataset.root || "";
const P = ROOT + "assets/img/portfolio/";
const L = ROOT + "assets/img/logos/";
const RO = ROOT + "assets/img/roman/";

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
    tema: "ousia",
    pt: { subtitulo: "Manual de marca e aplicações · 2025", descripcion: "A identidade completa do estúdio: logotipo, Conrado, paleta, padrões, papelaria, vestuário, campanha, editorial, sinalização, envelopamento e muito mais." }
  },
  {
    id: "roman",
    titulo: "Román Odontología",
    subtitulo: "Manual de identidad visual · 2026",
    descripcion: "Un símbolo que une nombre y especialidad: la R de Román dentro de la pieza dental y una órbita que sugiere cuidado. Paleta menta y verde profundo.",
    portada: RO + "roman-01.webp",
    tema: "roman",
    pt: { titulo: "Román Odontologia", subtitulo: "Manual de identidade visual · 2026", descripcion: "Um símbolo que une nome e especialidade: o R de Román dentro do dente e uma órbita que sugere cuidado. Paleta menta e verde profundo." }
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
    pt: { titulo: "Román Odontologia", categoria: "Branding", resumen: "Manual de identidade visual para uma clínica odontológica. Um símbolo que une nome e especialidade: o R de Román construído dentro do dente e uma órbita que sugere movimento, proteção e cuidado. Paleta menta e verde profundo, tipografia Montserrat, papelaria e redes sociais." },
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
    pt: { titulo: "Identidade Ousia", categoria: "Branding", resumen: "Manual de marca completo para a Ousia, estúdio criativo de design gráfico e vestuário. Um logotipo que une o tentáculo de um polvo às espirais do cosmos: o oceano e o universo em um só traço." },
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
    pt: { titulo: "Conrado, guia do invisível", categoria: "Ilustração", resumen: "O mascote da marca: um polvo inteligente, estrategista e adaptável que observa, aprende e transforma. Ficha de personagem, impressão digital e família de ilustrações em violeta, verde e cinza." },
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
    pt: { titulo: "Paleta e tipografia", categoria: "Branding", resumen: "Violeta para o mistério e a criatividade, verde para a tensão harmônica, cinza para o descanso visual. Tipografias Estrella, Monument e Calibri." },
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
    pt: { titulo: "Padrões digitais e manuais", categoria: "Ilustração", resumen: "Padrões repetitivos com o polvo, o foguete e o símbolo, e um padrão manual feito com carimbos de espuma e nanquim que simulam marcas de polvo, escaneado e digitalizado." },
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
    pt: { titulo: "Papelaria corporativa", categoria: "Branding", resumen: "Cartões, papéis timbrados, envelopes e pastas que levam o sistema gráfico da Ousia a cada peça impressa." },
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
    pt: { titulo: "Coleção El Despegue", categoria: "Vestuário", resumen: "Primeira coleção da Ousia: camiseta oversize 100 % algodão feita no Uruguai, com ficha técnica, cores disponíveis e etiquetas." },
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
    pt: { titulo: "Campanha Edição Limitada", categoria: "Publicidade", resumen: "Cartazes e banners suspensos para o lançamento de El Despegue, do pôster ao expositor com rodas." },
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
    pt: { titulo: "Revista Ousia", categoria: "Editorial", resumen: "Design editorial de uma revista sobre marketing, storytelling e design com IA, com a coleção El Despegue na capa." },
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
    pt: { titulo: "Sinalização corporativa", categoria: "Espaços", resumen: "Família de pictogramas e sistema de placas para orientar dentro do estúdio: área de criatividade, sala de reunião, terraço e mais." },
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
    pt: { titulo: "Fachada do estúdio", categoria: "Espaços", resumen: "A marca aplicada à arquitetura: o símbolo como protagonista da fachada." },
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
    pt: { titulo: "Envelopamento de veículo", categoria: "Publicidade", resumen: "Conrado abraça o veículo: um envelopamento em verde e violeta pensado para a marca circular pela cidade." },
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
    pt: { titulo: "Sua empresa precisa se destacar", categoria: "Publicidade", resumen: "Série de cartazes para via pública: “Não é só design. É essência”." },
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
    pt: { titulo: "Peças e expositores", categoria: "Produto", resumen: "Minicalendário 2026, chaveiro, ímã, adesivos e expositores para revista, produto e manual." },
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
    pt: { titulo: "Mockups em contexto", categoria: "Vestuário", resumen: "A marca fora do papel: prancha de surfe e camiseta diante do mar." },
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
  { nombre: "Román Odontología", imagen: L + "roman-odontologia.webp" },
  { nombre: "Kora de Dragón", imagen: L + "kora-de-dragon.webp" },
  { nombre: "Amora indumentaria", imagen: L + "amora.webp" },
  { nombre: "señalARTE", imagen: L + "senalarte.webp" },
  { nombre: "Oasis", imagen: L + "oasis.webp" },
  { nombre: "Rival", imagen: L + "rival.webp" },
  { nombre: "COA Artigas", imagen: L + "coa-artigas.webp" },
  { nombre: "Vista Cadiao", imagen: L + "vista-cadiao.webp" },
  { nombre: "ER Desarrollo web", imagen: L + "er-desarrollo-web.webp" },
  { nombre: "Starbucks", imagen: L + "starbucks-concepto.webp", nota: "Rediseño conceptual, no oficial", pt: { nota: "Redesign conceitual, não oficial" } }
];

/* =========================================================
   OPINIONES DE CLIENTES — versiones resumidas
   ========================================================= */
window.OPINIONES = [
  { texto: "Trabajar con Alexander fue un antes y un después para nuestra marca. Captó perfectamente la esencia que buscábamos transmitir.", nombre: "Martín Cáceres", rol: "Fundador de emprendimiento local",
    pt: { texto: "Trabalhar com o Alexander foi um divisor de águas para a nossa marca. Ele captou perfeitamente a essência que queríamos transmitir.", rol: "Fundador de negócio local" } },
  { texto: "El proceso de rebranding con OUSIA fue impecable. Hoy nuestra empresa luce moderna, sólida y comunica exactamente lo que somos.", nombre: "Valentina Suárez", rol: "Directora de proyecto editorial",
    pt: { texto: "O processo de rebranding com a OUSIA foi impecável. Hoje nossa empresa parece moderna, sólida e comunica exatamente o que somos.", rol: "Diretora de projeto editorial" } },
  { texto: "Destaco muchísimo la creatividad y la seriedad en los plazos de entrega. Nos ayudó a diferenciarnos por completo en el mercado.", nombre: "Joaquín Pérez", rol: "Emprendedor y diseñador de servicios",
    pt: { texto: "Destaco muito a criatividade e a seriedade nos prazos de entrega. Ele nos ajudou a nos diferenciar completamente no mercado.", rol: "Empreendedor e designer de serviços" } }
];


/* =========================================================
   IDIOMA — en la página en portugués (<html lang="pt-BR">)
   cada elemento usa los textos de su campo «pt», si lo tiene.
   Si agregás un trabajo nuevo y no le ponés «pt», se muestra
   en español también en la versión en portugués.
   ========================================================= */
if (document.documentElement.lang.startsWith("pt")) {
  [window.COLECCIONES, window.PROYECTOS, window.LOGOS, window.OPINIONES]
    .forEach(lista => lista.forEach(o => { if (o.pt) Object.assign(o, o.pt); }));
}
