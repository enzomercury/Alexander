/* =========================================================
   CONTENIDO DEL PORTAFOLIO
   ---------------------------------------------------------
   Los trabajos, colecciones, logos, opiniones, secciones y datos
   de contacto NO se editan acá: están en la carpeta contenido/
   y se cargan desde el panel en ousia.lat/admin.

   Este archivo solo los lee y los prepara para la página:
   elige el idioma (los campos *_pt se usan en ousia.lat/pt/ y,
   si están vacíos, se muestra el texto en español).
   ========================================================= */
window.OUSIA_LISTO = (async () => {
  const PT = document.documentElement.lang.startsWith("pt");
  const raiz = document.documentElement.dataset.root || "";
  const leer = nombre => fetch(`${raiz}contenido/${nombre}.json`, { cache: "no-cache" })
    .then(r => (r.ok ? r.json() : {}))
    .catch(() => ({}));
  const [ajustes, cols, logos, opin, secs] = await Promise.all(
    ["ajustes", "colecciones", "logos", "opiniones", "secciones"].map(leer));

  // texto en el idioma de la página, con el español como respaldo
  const t = (o, campo) => ((PT && o[campo + "_pt"]) || o[campo] || "").trim();
  const slug = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";
  const unico = (() => { const usados = new Set(); return base => { let id = base, n = 2; while (usados.has(id)) id = `${base}-${n++}`; usados.add(id); return id; }; })();
  const lista = v => (Array.isArray(v) ? v : []).filter(Boolean);
  const CAT_PT = {
    "Branding": "Branding", "Ilustración": "Ilustração", "Indumentaria": "Vestuário", "Publicidad": "Publicidade",
    "Editorial": "Editorial", "Espacios": "Espaços", "Producto": "Produto", "Packaging": "Embalagens",
    "Redes sociales": "Redes sociais", "Fotografía": "Fotografia", "Video": "Vídeo", "Animación": "Animação",
    "Web": "Web", "Otro": "Outro"
  };

  window.OUSIA_CONFIG = {
    email: ajustes.email || "",
    whatsapp: String(ajustes.whatsapp || "").replace(/\D/g, ""),
    instagram: lista(ajustes.instagram).map(i => ({ ...i, usuario: String(i.usuario || "").replace(/^@/, "") })).filter(i => i.usuario)
  };

  window.COLECCIONES = [];
  window.PROYECTOS = [];
  lista(cols.colecciones).forEach(c => {
    const id = unico("col-" + slug(c.titulo));
    const trabajos = lista(c.trabajos).map(p => {
      const medios = [...lista(p.imagenes), ...lista(p.videos)];
      return {
        id: unico(slug(p.titulo)), coleccion: id,
        titulo: t(p, "titulo"),
        categoria: PT ? (CAT_PT[p.categoria] || p.categoria || "") : (p.categoria || ""),
        anio: p.anio || "",
        destacado: !!p.destacado,
        portada: p.portada || lista(p.imagenes)[0] || "",
        resumen: t(p, "resumen"),
        imagenes: medios
      };
    }).filter(p => p.imagenes.length);
    if (!trabajos.length) return;
    window.PROYECTOS.push(...trabajos);
    window.COLECCIONES.push({
      id, titulo: t(c, "titulo"), subtitulo: t(c, "subtitulo"), descripcion: t(c, "descripcion"),
      portada: c.portada || trabajos[0].portada, tema: c.tema || "violeta",
      colorFondo: c.color_fondo || "", colorAcento: c.color_acento || ""
    });
  });

  window.LOGOS = lista(logos.logos).filter(l => l.imagen)
    .map(l => ({ nombre: l.nombre || "", imagen: l.imagen, nota: t(l, "nota") }));

  window.OPINIONES = lista(opin.opiniones).filter(o => o.texto && o.nombre)
    .map(o => ({ texto: t(o, "texto"), nombre: o.nombre, rol: t(o, "rol") }));

  window.SECCIONES = lista(secs.secciones).filter(s => s.titulo && s.visible !== false).map(s => ({
    id: unico("sec-" + slug(s.titulo)),
    tipo: s.tipo || "galeria",
    posicion: s.posicion || "despues-proyectos",
    menu: !!s.en_menu,
    titulo: t(s, "titulo"), subtitulo: t(s, "subtitulo"), texto: t(s, "texto"),
    boton: t(s, "boton_texto"), enlace: s.boton_enlace || "",
    medios: [...lista(s.imagenes), ...lista(s.videos)]
  }));
})();
