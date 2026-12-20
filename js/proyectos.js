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
  // Completá con los datos reales de contacto.
  email: "",                 // ej.: "hola@tudominio.com"
  instagram: "ousia_design", // usuario sin @ (tomado del calendario del manual)
  whatsapp: ""               // ej.: "59899123456" (solo números, con código de país)
};

const P = "assets/img/portfolio/";

window.PROYECTOS = [
  {
    id: "identidad-ousia",
    titulo: "Identidad Ousia",
    categoria: "Branding",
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
    anio: 2025,
    portada: P + "papeleria.webp",
    resumen: "Tarjetas, hojas membretadas, sobres y carpetas que llevan el sistema gráfico de Ousia a cada pieza impresa.",
    imagenes: [P + "ousia-15.webp"]
  },
  {
    id: "despegue-coleccion",
    titulo: "Colección El Despegue",
    categoria: "Indumentaria",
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
    anio: 2025,
    portada: P + "cartel-poster.webp",
    resumen: "Cartelería y banners colgantes para el lanzamiento de El Despegue, del póster al exhibidor rodante.",
    imagenes: [P + "ousia-26.webp", P + "ousia-27.webp", P + "ousia-28.webp", P + "banners.webp"]
  },
  {
    id: "revista",
    titulo: "Revista Ousia",
    categoria: "Editorial",
    anio: 2025,
    portada: P + "revistas.webp",
    resumen: "Diseño editorial de una revista sobre marketing, storytelling y diseño con IA, con la colección El Despegue en portada.",
    imagenes: [P + "ousia-29.webp", P + "ousia-30.webp"]
  },
  {
    id: "senaletica",
    titulo: "Señalética corporativa",
    categoria: "Espacios",
    anio: 2025,
    portada: P + "senal-reunion.webp",
    resumen: "Familia de pictogramas y sistema de señales para orientar dentro del estudio: zona de creatividad, sala de reunión, terraza y más.",
    imagenes: [P + "ousia-17.webp", P + "ousia-18.webp", P + "ousia-19.webp", P + "ousia-20.webp"]
  },
  {
    id: "fachada",
    titulo: "Fachada del estudio",
    categoria: "Espacios",
    anio: 2025,
    portada: P + "ousia-16.webp",
    resumen: "La marca aplicada a la arquitectura: el isotipo como protagonista de la fachada.",
    imagenes: [P + "ousia-16.webp"]
  },
  {
    id: "ploteo",
    titulo: "Ploteo vehicular",
    categoria: "Publicidad",
    anio: 2025,
    portada: P + "jeep.webp",
    resumen: "Conrado abraza el vehículo: un ploteo en verde y violeta pensado para que la marca se mueva por la ciudad.",
    imagenes: [P + "ousia-31.webp"]
  },
  {
    id: "carteles",
    titulo: "Tu empresa necesita destacarse",
    categoria: "Publicidad",
    anio: 2025,
    portada: P + "cartel-calle.webp",
    resumen: "Serie de carteles para vía pública: «No es solo diseño. Es esencia».",
    imagenes: [P + "ousia-32.webp", P + "ousia-33.webp"]
  },
  {
    id: "merch",
    titulo: "Piezas y exhibidores",
    categoria: "Producto",
    anio: 2025,
    portada: P + "ousia-34.webp",
    resumen: "Mini calendario 2026, llavero, imán, stickers y exhibidores para revista, producto y manual.",
    imagenes: [P + "ousia-34.webp", P + "ousia-35.webp"]
  },
  {
    id: "mockups",
    titulo: "Mockups en contexto",
    categoria: "Indumentaria",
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
    anio: 2026,
    portada: P + "mi-portada.webp",
    resumen: "Una o dos frases sobre el encargo y la solución.",
    imagenes: [P + "mi-portada.webp", P + "detalle-1.webp"]
  }
  */
];
