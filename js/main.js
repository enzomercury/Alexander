// Espera a que js/proyectos.js cargue el contenido de contenido/*.json
(window.OUSIA_LISTO || Promise.resolve()).catch(() => {}).then(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const PROY = window.PROYECTOS || [];
  const LOGOS = window.LOGOS || [];
  const OPIN = window.OPINIONES || [];
  const CFG = window.OUSIA_CONFIG || {};
  // idioma de la página: <html lang="pt-BR"> usa los textos en portugués
  const PT = document.documentElement.lang.startsWith("pt");
  const tx = (es, pt) => (PT ? pt : es);

  /* ---------------- íconos (trazos simples) ---------------- */
  const ICON = {
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    finger: '<path d="M12 3a7 7 0 0 0-7 7v3"/><path d="M19 10a7 7 0 0 0-3-5.7"/><path d="M12 7a3 3 0 0 0-3 3v5a6 6 0 0 0 1 3"/><path d="M15 10v4a9 9 0 0 1-1 5"/><path d="M12 11v3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3a14 14 0 0 1 12-9 14 14 0 0 1-9 12z"/><circle cx="15" cy="9" r="1.5"/>',
    spiral: '<path d="M12 12a2 2 0 1 1 2-2 4 4 0 0 1-4 6 6 6 0 0 1-6-6 8 8 0 0 1 8-8 9 9 0 0 1 9 9"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    shirt: '<path d="M8 3 3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
    book: '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    sign: '<path d="M12 2v20"/><path d="M5 5h12l3 3-3 3H5z"/>',
    mega: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    wa: '<path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  /* ---------------- imágenes y videos ---------------- */
  // Una galería puede mezclar imágenes, videos subidos (mp4/webm) y enlaces de YouTube o Vimeo
  const ytId = u => (String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/) || [])[1];
  const vimeoId = u => (String(u).match(/vimeo\.com\/(?:video\/)?(\d+)/) || [])[1];
  const tipoMedio = u => (ytId(u) || vimeoId(u) ? "embed" : /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u) ? "video" : "imagen");
  const miniatura = u => (tipoMedio(u) === "imagen" ? u : ytId(u) ? `https://i.ytimg.com/vi/${ytId(u)}/hqdefault.jpg` : "");
  const reproductor = u => {
    if (ytId(u)) return `<iframe src="https://www.youtube-nocookie.com/embed/${ytId(u)}?rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    if (vimeoId(u)) return `<iframe src="https://player.vimeo.com/video/${vimeoId(u)}" title="Video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    return `<video src="${esc(u)}" controls playsinline preload="metadata"></video>`;
  };
  const cuenta = medios => {
    const v = medios.filter(u => tipoMedio(u) !== "imagen").length, i = medios.length - v;
    const partes = [];
    if (i) partes.push(`${i} ${i === 1 ? tx("imagen", "imagem") : tx("imágenes", "imagens")}`);
    if (v) partes.push(`${v} ${v === 1 ? tx("video", "vídeo") : tx("videos", "vídeos")}`);
    return partes.join(" · ");
  };
  // miniatura para grillas: imagen, o recuadro con ▶ si es video
  const miniHTML = u => {
    const m = miniatura(u);
    return (m ? `<img src="${esc(m)}" alt="" loading="lazy">` : "") + (tipoMedio(u) === "imagen" ? "" : '<i class="play" aria-hidden="true"></i>');
  };

  /* ---------------- pantalla de carga ---------------- */
  const loader = $("#loader"), fill = $("#ld-fill"), num = $("#ld-num");
  const imgs = $$("img").filter(i => i.loading !== "lazy");
  let loaded = 0, shown = 0;
  const total = imgs.length + 1;
  const start = performance.now();
  const tick = () => {
    const target = Math.min(100, Math.round((loaded / total) * 100));
    const minTime = Math.min(100, ((performance.now() - start) / 1600) * 100);
    shown += (Math.min(target, minTime) - shown) * 0.18;
    const v = Math.round(shown);
    fill.style.width = v + "%";
    num.textContent = v;
    if (v >= 99 && loaded >= total) return finish();
    requestAnimationFrame(tick);
  };
  const finish = () => {
    fill.style.width = "100%"; num.textContent = 100;
    setTimeout(() => {
      loader.classList.add("done");
      document.body.classList.remove("is-loading");
      setTimeout(() => loader.remove(), 1100);
    }, 250);
  };
  imgs.forEach(i => {
    if (i.complete) loaded++;
    else { i.addEventListener("load", () => loaded++, { once: true }); i.addEventListener("error", () => loaded++, { once: true }); }
  });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => loaded++);
  setTimeout(() => { loaded = total; }, 7000); // nunca dejar trabada la carga
  requestAnimationFrame(tick);

  /* ---------------- navegación ---------------- */
  const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    menu.classList.toggle("open", open);
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("hide", y > 400 && y > lastY && !menu.classList.contains("open"));
    lastY = y;
  }, { passive: true });

  /* ---------------- hero: luz y escena 3D siguen al mouse ---------------- */
  const hero = $(".hero"), spot = $("#spot"), inner = $("#sceneInner"), glow = $("#glow");
  if (finePointer && !reduce) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      spot.style.setProperty("--sx", x * 100 + "%");
      spot.style.setProperty("--sy", y * 100 + "%");
      inner.style.setProperty("--ry", (x - 0.5) * 30 - 10 + "deg");
      inner.style.setProperty("--rx", (0.5 - y) * 18 + 6 + "deg");
    });
    addEventListener("pointermove", e => {
      glow.style.setProperty("--gx", e.clientX + "px");
      glow.style.setProperty("--gy", e.clientY + "px");
    }, { passive: true });
  }

  /* ---------------- valores ---------------- */
  const VALORES = [
    { i: "eye", t: tx("Sensibilidad", "Sensibilidade"), d: tx("Observar lo invisible: lo sutil, lo esencial.", "Observar o invisível: o sutil, o essencial.") },
    { i: "finger", t: tx("Autenticidad", "Autenticidade"), d: tx("Crear marcas fieles a su identidad.", "Criar marcas fiéis à sua identidade.") },
    { i: "target", t: tx("Funcionalidad", "Funcionalidade"), d: tx("Diseñar para que las marcas impacten.", "Projetar para que as marcas causem impacto.") },
    { i: "rocket", t: tx("Transformación", "Transformação"), d: tx("El diseño como herramienta de cambio y conexión.", "O design como ferramenta de mudança e conexão.") }
  ];
  $("#values").innerHTML = VALORES.map(v => `
    <div class="val reveal"><div class="vi">${svg(v.i)}</div><h3>${v.t}</h3><p>${v.d}</p></div>`).join("");

  /* ---------------- proyectos por colección ---------------- */
  const COLS = window.COLECCIONES || [];
  const colsBox = $("#colecciones");
  const cardHTML = (p, i, big) => `
      <button class="card${big ? " big" : ""}" data-id="${esc(p.id)}" style="animation-delay:${Math.min(i, 8) * 60}ms" aria-label="Ver ${esc(p.titulo)}">
        <div class="thumb"><img src="${esc(p.portada)}" alt="" loading="lazy"><span class="count">${cuenta(p.imagenes)}</span></div>
        <div class="meta"><span class="tag">${esc(p.categoria)}</span><h3>${esc(p.titulo)}</h3><p>${esc(p.resumen)}</p></div>
        <span class="glare"></span>
      </button>`;
  const pageHTML = (p, j) => `
      <button class="page-thumb" data-id="${esc(p.id)}" data-i="${j}" style="animation-delay:${Math.min(j, 10) * 50}ms" aria-label="${tx("Ver lámina", "Ver lâmina")} ${j + 1} de ${esc(p.titulo)}">
        ${miniHTML(p.imagenes[j])}<span>${String(j + 1).padStart(2, "0")}</span>
      </button>`;
  const tilt = el => {
    if (!finePointer || reduce) return;
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x * 100 + "%");
      el.style.setProperty("--my", y * 100 + "%");
      el.style.transform = `rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-6px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  };

  const rgba = (hex, a) => { const m = String(hex).match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i); return m ? `rgba(${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)},${a})` : ""; };
  // colores elegidos en el panel (opcionales): reemplazan los del tema
  const colorStyle = c => {
    const v = [];
    if (rgba(c.colorFondo, 1)) v.push(`--bg:${c.colorFondo}`);
    if (rgba(c.colorAcento, 1)) v.push(`--acc:${c.colorAcento}`, `--glow:${rgba(c.colorAcento, 0.35)}`);
    return v.length ? ` style="${esc(v.join(";"))}"` : "";
  };
  colsBox.innerHTML = COLS.map(c => {
    const list = PROY.filter(p => p.coleccion === c.id);
    const single = list.length === 1;
    const n = single ? list[0].imagenes.length : list.length;
    const cats = [...new Set(list.map(p => p.categoria))];
    return `
    <article class="col col-${esc(c.tema || "violeta")}" data-col="${esc(c.id)}"${colorStyle(c)}>
      <div class="col-head">
        <div class="col-cover"><img src="${esc(c.portada)}" alt="${tx("Portada de", "Capa de")} ${esc(c.titulo)}" loading="lazy"></div>
        <div class="col-txt">
          <span class="col-sub">${esc(c.subtitulo || "")}</span>
          <h3>${esc(c.titulo)}</h3>
          <p>${esc(c.descripcion || "")}</p>
          ${single ? "" : `<ul class="col-cats">${cats.map(k => `<li>${esc(k)}</li>`).join("")}</ul>`}
          <button class="btn col-toggle" aria-expanded="false" aria-controls="body-${esc(c.id)}">
            <span class="lbl">${single ? tx(`Ver las ${n} láminas`, `Ver as ${n} lâminas`) : tx(`Ver los ${n} trabajos`, `Ver os ${n} trabalhos`)}</span><span class="chev" aria-hidden="true"></span>
          </button>
        </div>
      </div>
      <div class="col-body" id="body-${esc(c.id)}" hidden>
        <div class="col-inner">
          ${!single && cats.length > 2 ? `<div class="filters" role="tablist" aria-label="Filtrar ${esc(c.titulo)} ${tx("por categoría", "por categoria")}">${["Todos", ...cats].map((k, i) => `<button class="chip" role="tab" aria-selected="${i === 0}" data-cat="${esc(k)}">${esc(k)}<b>${k === "Todos" ? list.length : list.filter(p => p.categoria === k).length}</b></button>`).join("")}</div>` : ""}
          <div class="${single ? "pages" : "grid"}"></div>
        </div>
      </div>
    </article>`;
  }).join("");

  $$(".col", colsBox).forEach(col => {
    const c = COLS.find(x => x.id === col.dataset.col);
    const list = PROY.filter(p => p.coleccion === c.id);
    const single = list.length === 1;
    const body = $(".col-body", col), btn = $(".col-toggle", col), lbl = $(".lbl", btn);
    const target = $(".grid, .pages", col);
    let cat = "Todos", rendered = false;
    const render = () => {
      if (single) {
        target.innerHTML = list[0].imagenes.map((_, j) => pageHTML(list[0], j)).join("");
        $$(".page-thumb", target).forEach(t => t.addEventListener("click", () => openLB(t.dataset.id, +t.dataset.i)));
      } else {
        const shown = list.filter(p => cat === "Todos" || p.categoria === cat);
        target.innerHTML = shown.map((p, i) => cardHTML(p, i, p.destacado && cat === "Todos")).join("");
        $$(".card", target).forEach(card => { card.addEventListener("click", () => openLB(card.dataset.id)); tilt(card); });
      }
      rendered = true;
    };
    const fl = $(".filters", col);
    fl?.addEventListener("click", e => {
      const b = e.target.closest("button.chip"); if (!b) return;
      cat = b.dataset.cat;
      $$(".chip", fl).forEach(x => x.setAttribute("aria-selected", x === b));
      render();
    });
    const closedLabel = lbl.textContent;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      if (open && !rendered) render();
      btn.setAttribute("aria-expanded", open);
      col.classList.toggle("open", open);
      lbl.textContent = open ? tx("Cerrar colección", "Fechar coleção") : closedLabel;
      if (open) {
        body.hidden = false;
        requestAnimationFrame(() => body.classList.add("show"));
      } else {
        body.classList.remove("show");
        setTimeout(() => { if (btn.getAttribute("aria-expanded") === "false") body.hidden = true; }, reduce ? 0 : 450);
        col.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    });
  });
  addEventListener("claude:export", e => e.detail?.setRows?.("#colecciones", PROY.map(p => ({ Colección: (COLS.find(c => c.id === p.coleccion) || {}).titulo || "", Proyecto: p.titulo, Categoría: p.categoria, Año: String(p.anio || ""), Descripción: p.resumen }))));

  /* ---------------- visor (lightbox) ---------------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbMedia = $("#lbMedia"), thumbs = $("#lbThumbs");
  let proj = null, idx = 0, lastFocus = null;
  const show = i => {
    idx = (i + proj.imagenes.length) % proj.imagenes.length;
    const src = proj.imagenes[idx], esImg = tipoMedio(src) === "imagen";
    lbMedia.innerHTML = esImg ? "" : reproductor(src);
    lbMedia.hidden = esImg; lbImg.hidden = !esImg;
    lbImg.style.opacity = 0;
    lbImg.onload = () => { lbImg.style.transition = "opacity .3s"; lbImg.style.opacity = 1; };
    if (esImg) lbImg.src = src;
    lbImg.alt = `${proj.titulo}, ${tx("imagen", "imagem")} ${idx + 1} de ${proj.imagenes.length}`;
    $$("button", thumbs).forEach((b, j) => b.setAttribute("aria-current", j === idx));
    const multi = proj.imagenes.length > 1;
    $("#lbPrev").hidden = $("#lbNext").hidden = !multi;
  };
  const openLB = (id, start = 0) => {
    proj = typeof id === "object" ? id : PROY.find(p => p.id === id); if (!proj) return;
    lastFocus = document.activeElement;
    $("#lbCat").textContent = proj.categoria + (proj.anio ? " · " + proj.anio : "");
    $("#lbCat").hidden = !$("#lbCat").textContent;
    $("#lbTitle").textContent = proj.titulo;
    $("#lbText").textContent = proj.resumen;
    thumbs.innerHTML = proj.imagenes.map((src, j) => `<button style="background-image:url('${esc(miniatura(src))}')"${tipoMedio(src) === "imagen" ? "" : ' class="is-video"'} aria-label="${tx("Imagen", "Imagem")} ${j + 1}"></button>`).join("");
    thumbs.hidden = proj.imagenes.length < 2;
    $$("button", thumbs).forEach((b, j) => b.addEventListener("click", () => show(j)));
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    show(start);
    $(".lb-close", lb).focus();
  };
  const closeLB = () => {
    lb.hidden = true; lbMedia.innerHTML = ""; document.body.style.overflow = ""; lastFocus?.focus();
  };
  lb.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeLB(); });
  $("#lbPrev").addEventListener("click", () => show(idx - 1));
  $("#lbNext").addEventListener("click", () => show(idx + 1));
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  let touchX = null;
  lbImg.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lbImg.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------------- paleta ---------------- */
  const COLORES = [
    { n: tx("Gris", "Cinza"), hex: "#DADADA", rgb: "218 · 218 · 218", cmyk: "17 · 13 · 12 · 0", fg: "#141216" },
    { n: "Violeta", hex: "#9B00FF", rgb: "155 · 0 · 255", cmyk: "74 · 81 · 0 · 0", fg: "#fff", bg: "linear-gradient(160deg,#7b5ad6,#5b3fa6)" },
    { n: "Verde", hex: "#38FF00", rgb: "56 · 255 · 0", cmyk: "62 · 0 · 100 · 0", fg: "#0a0a0b", bg: "linear-gradient(160deg,#7ce14a,#62c332)" },
    { n: tx("Negro", "Preto"), hex: "#000000", rgb: "0 · 0 · 0", cmyk: "91 · 79 · 62 · 97", fg: "#fff", bg: "linear-gradient(160deg,#2a2830,#050505)" }
  ];
  const sw = $("#swatches");
  sw.innerHTML = COLORES.map(c => `
    <button class="sw" style="background:${c.bg || c.hex};color:${c.fg}" data-hex="${c.hex}" aria-label="Copiar ${c.n} ${c.hex}">
      <b>${c.n}</b>${c.hex}<br>RGB ${c.rgb}<br>CMYK ${c.cmyk}
    </button>`).join("");
  sw.addEventListener("click", async e => {
    const b = e.target.closest(".sw"); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.hex); b.classList.add("copied"); setTimeout(() => b.classList.remove("copied"), 1400); } catch (_) {}
  });

  /* ---------------- ficha de Conrado (toque para girar) ---------------- */
  const idCard = $("#idCard");
  idCard.addEventListener("click", () => idCard.classList.toggle("flip"));

  /* ---------------- scroller del caso ---------------- */
  const sc = $("#caseScroller"), chaps = $$(".chap", sc), dots = $("#caseDots");
  dots.innerHTML = chaps.map((c, i) => `<button aria-label="Capítulo ${i + 1}: ${esc($(".chap-n", c).textContent)}"></button>`).join("");
  const dotBtns = $$("button", dots);
  let active = 0;
  const go = i => {
    active = Math.max(0, Math.min(chaps.length - 1, i));
    const c = chaps[active];
    sc.scrollTo({ left: c.offsetLeft - (sc.clientWidth - c.clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  };
  dotBtns.forEach((b, i) => b.addEventListener("click", () => go(i)));
  $("#casePrev").addEventListener("click", () => go(active - 1));
  $("#caseNext").addEventListener("click", () => go(active + 1));
  sc.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  });
  const chapObs = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { active = chaps.indexOf(en.target); dotBtns.forEach((b, i) => b.setAttribute("aria-current", i === active)); }
  }), { root: sc, threshold: 0.6 });
  chaps.forEach(c => chapObs.observe(c));

  /* ---------------- servicios ---------------- */
  const SERV = [
    { i: "spiral", t: tx("Identidad de marca", "Identidade de marca"), d: tx("Logotipo, isotipo, paleta, tipografías y manual de uso.", "Logotipo, símbolo, paleta, tipografias e manual de uso."), k: "" },
    { i: "pen", t: tx("Ilustración y personajes", "Ilustração e personagens"), d: tx("Mascotas, familias de ilustraciones y patrones.", "Mascotes, famílias de ilustrações e padrões."), k: "g" },
    { i: "shirt", t: tx("Indumentaria", "Vestuário"), d: tx("Colecciones, fichas técnicas, estampas y etiquetas.", "Coleções, fichas técnicas, estampas e etiquetas."), k: "k" },
    { i: "box", t: tx("Packaging y producto", "Embalagens e produto"), d: tx("Envases, patrones de packaging, merch y exhibidores.", "Embalagens, padrões de embalagem, brindes e expositores."), k: "g" },
    { i: "book", t: tx("Diseño editorial", "Design editorial"), d: tx("Revistas, catálogos y piezas impresas.", "Revistas, catálogos e peças impressas."), k: "k" },
    { i: "sign", t: tx("Señalética y espacios", "Sinalização e espaços"), d: tx("Pictogramas, señales, fachadas y ploteo vehicular.", "Pictogramas, placas, fachadas e envelopamento de veículos."), k: "" }
  ];
  $("#boxes").innerHTML = SERV.map((s, i) => `
    <div class="box3d ${s.k} reveal fold">
      <div class="top"></div><div class="side"></div>
      <div class="front">
        <button class="fold-head" aria-expanded="false" aria-controls="serv-${i}"><span class="bi">${svg(s.i)}</span><h3>${s.t}</h3><span class="chev" aria-hidden="true"></span></button>
        <div class="cx" id="serv-${i}"><div class="cx-in"><p>${s.d}</p></div></div>
      </div>
      <div class="shadow"></div>
    </div>`).join("");

  const PASOS = [
    { t: tx("Investigar", "Pesquisar"), d: tx("Entender el propósito, el contexto y la competencia de la marca.", "Entender o propósito, o contexto e a concorrência da marca.") },
    { t: tx("Conceptualizar", "Conceituar"), d: tx("Moodboard, brief y personalidad: encontrar la esencia.", "Moodboard, briefing e personalidade: encontrar a essência.") },
    { t: tx("Diseñar", "Criar"), d: tx("Logotipo, color, tipografía, personaje y patrones.", "Logotipo, cor, tipografia, personagem e padrões.") },
    { t: tx("Aplicar", "Aplicar"), d: tx("Llevar la marca a papelería, producto, espacios y redes.", "Levar a marca para papelaria, produto, espaços e redes.") }
  ];
  $("#steps").innerHTML = PASOS.map((p, i) => `<li class="fold">
    <button class="fold-head" aria-expanded="false" aria-controls="paso-${i}"><b>${p.t}</b><span class="chev" aria-hidden="true"></span></button>
    <div class="cx" id="paso-${i}"><div class="cx-in"><span>${p.d}</span></div></div>
    <div class="bar"><i style="width:${(i + 1) * 25}%"></i></div></li>`).join("");

  /* ---------------- plegables (solo en celular) ---------------- */
  const mobile = matchMedia("(max-width: 760px)");
  const syncFolds = () => {
    // en computadora todo queda abierto y los encabezados no funcionan como botones
    $$(".fold-head, .m-toggle").forEach(b => {
      if (mobile.matches) {
        b.removeAttribute("tabindex");
        b.setAttribute("aria-expanded", b.closest(".fold, .case")?.classList.contains("open") ? "true" : "false");
      } else {
        b.setAttribute("tabindex", "-1");
        b.removeAttribute("aria-expanded");
      }
    });
  };
  $$(".fold-head").forEach(b => b.addEventListener("click", () => {
    if (!mobile.matches) return;
    const f = b.closest(".fold"), open = !f.classList.contains("open");
    f.classList.toggle("open", open);
    b.setAttribute("aria-expanded", open);
  }));
  const caseSec = $("#caso"), caseBtn = $("#caseToggle");
  caseBtn.addEventListener("click", () => {
    const open = !caseSec.classList.contains("open");
    caseSec.classList.toggle("open", open);
    caseBtn.setAttribute("aria-expanded", open);
    $(".lbl", caseBtn).textContent = open ? tx("Cerrar el caso", "Fechar o case") : tx("Ver el caso", "Ver o case");
    if (!open) caseSec.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });
  mobile.addEventListener("change", syncFolds);
  syncFolds();

  /* ---------------- logotipos (carrusel) ---------------- */
  const track = $("#logoTrack"), ldots = $("#logoDots");
  const logoProj = {
    id: "logotipos", titulo: "Logotipos", categoria: "Logotipos",
    resumen: tx("Selección de marcas diseñadas para distintos rubros.", "Seleção de marcas criadas para diferentes segmentos."),
    imagenes: LOGOS.map(l => l.imagen)
  };
  track.innerHTML = LOGOS.map((l, i) => `
    <button class="logo-slide" data-i="${i}" aria-label="Ampliar logo ${esc(l.nombre)}">
      <span class="logo-plate"><img src="${esc(l.imagen)}" alt="Logo de ${esc(l.nombre)}" loading="lazy"></span>
      <span class="logo-cap"><b>${esc(l.nombre)}</b>${l.nota ? `<small>${esc(l.nota)}</small>` : ""}</span>
    </button>`).join("");
  const slides = $$(".logo-slide", track);
  ldots.innerHTML = slides.map((_, i) => `<button aria-label="${tx("Ir al logo", "Ir para o logo")} ${i + 1}"></button>`).join("");
  const ldotBtns = $$("button", ldots);
  let lIdx = 0, auto = null;
  const lGo = i => {
    lIdx = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[lIdx].offsetLeft - track.offsetLeft - (track.clientWidth - slides[lIdx].clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  };
  const lObs = new IntersectionObserver(es => es.forEach(en => {
    en.target.classList.toggle("on", en.intersectionRatio > 0.7);
    if (en.intersectionRatio > 0.7) {
      const i = slides.indexOf(en.target);
      const mid = Math.abs(en.boundingClientRect.left + en.boundingClientRect.width / 2 - (track.getBoundingClientRect().left + track.clientWidth / 2));
      if (mid < en.boundingClientRect.width / 2) { lIdx = i; ldotBtns.forEach((d, j) => d.setAttribute("aria-current", j === i)); }
    }
  }), { root: track, threshold: [0, 0.7, 1] });
  slides.forEach(sl => lObs.observe(sl));
  slides.forEach((sl, i) => sl.addEventListener("click", () => openLB(logoProj, i)));
  ldotBtns.forEach((d, i) => d.addEventListener("click", () => lGo(i)));
  $("#logoPrev").addEventListener("click", () => lGo(lIdx - 1));
  $("#logoNext").addEventListener("click", () => lGo(lIdx + 1));
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); lGo(lIdx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); lGo(lIdx - 1); }
  });
  const stopAuto = () => { clearInterval(auto); auto = null; };
  const startAuto = () => { if (!reduce && !auto) auto = setInterval(() => { if (lb.hidden) lGo(lIdx + 1); }, 3200); };
  const logosBox = $("#logotipos");
  logosBox.hidden = !LOGOS.length;
  ["pointerenter", "focusin", "touchstart"].forEach(ev => logosBox.addEventListener(ev, stopAuto, { passive: true }));
  ["pointerleave", "focusout"].forEach(ev => logosBox.addEventListener(ev, startAuto));
  const visObs = new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? startAuto() : stopAuto()), { threshold: 0.3 });
  visObs.observe(logosBox);

  /* ---------------- opiniones (cinta continua) ---------------- */
  const qCard = o => `
    <figure class="q">
      <span class="q-stars" aria-label="${tx("5 estrellas", "5 estrelas")}">★★★★★</span>
      <blockquote>«${esc(o.texto)}»</blockquote>
      <figcaption><span class="ini">${esc(o.nombre.split(" ").map(w => w[0]).join("").slice(0, 2))}</span><span><b>${esc(o.nombre)}</b>${esc(o.rol)}</span></figcaption>
    </figure>`;
  const qSet = OPIN.map(qCard).join("");
  // se repite el grupo para que la cinta no tenga cortes
  $(".quotes").hidden = !OPIN.length;
  $("#qTrack").innerHTML = `<div class="q-group">${qSet}${qSet}</div><div class="q-group" aria-hidden="true">${qSet}${qSet}</div>`;

  /* ---------------- contacto ---------------- */
  const ch = [];
  if (CFG.whatsapp) ch.push(`<li><a href="https://wa.me/${esc(CFG.whatsapp)}" target="_blank" rel="noopener"><i class="wa">${svg("wa")}</i>${tx("Escribime por WhatsApp", "Fale comigo pelo WhatsApp")}</a></li>`);
  if (CFG.email) ch.push(`<li><a href="mailto:${esc(CFG.email)}"><i>${svg("mail")}</i>${tx("Escribime por correo", "Fale comigo por e-mail")}</a></li>`);
  (CFG.instagram || []).forEach(ig => ch.push(`<li><a href="https://instagram.com/${encodeURIComponent(ig.usuario)}" target="_blank" rel="noopener"><i>${svg("ig")}</i>@${esc(ig.usuario)}</a></li>`));
  $("#channels").innerHTML = ch.join("");

  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, note = $("#formNote");
    const via = e.submitter?.value || "wa";
    if (!f.checkValidity()) { note.textContent = tx("Completá los tres campos con un correo válido.", "Preencha os três campos com um e-mail válido."); f.reportValidity(); return; }
    const nombre = f.nombre.value.trim(), msg = f.mensaje.value.trim(), mail = f.email.value.trim();
    const texto = `${tx("Hola, soy", "Olá, sou")} ${nombre} (${mail}).\n\n${msg}`;
    if (via === "wa") {
      const url = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(texto)}`;
      const w = window.open(url, "_blank", "noopener");
      if (!w) location.href = url;
      note.textContent = tx("Se abrió WhatsApp con tu mensaje listo para enviar. Si no se abrió, tocá «Escribime por WhatsApp».",
        "O WhatsApp abriu com sua mensagem pronta para enviar. Se não abriu, toque em “Fale comigo pelo WhatsApp”.");
    } else {
      location.href = `mailto:${CFG.email}?subject=${encodeURIComponent(tx("Proyecto con Ousia · ", "Projeto com a Ousia · ") + nombre)}&body=${encodeURIComponent(texto)}`;
      note.textContent = tx("Se abrió tu programa de correo. Si no se abrió, tocá «Escribime por correo».",
        "Seu programa de e-mail foi aberto. Se não abriu, toque em “Fale comigo por e-mail”.");
    }
  });

  /* ---------------- secciones creadas desde el panel ---------------- */
  const SECS = window.SECCIONES || [];
  const parrafos = txt => txt ? txt.split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("") : "";
  const secHTML = s => {
    const m = s.medios;
    const cab = `<div class="sec-head reveal"><h2>${esc(s.titulo)}</h2>${s.subtitulo ? `<p>${esc(s.subtitulo)}</p>` : ""}</div>`;
    const btn = s.boton && s.enlace ? `<a class="btn btn-green" href="${esc(s.enlace)}"${/^https?:/.test(s.enlace) ? ' target="_blank" rel="noopener"' : ""}>${esc(s.boton)}</a>` : "";
    const tile = (u, j, cls) => `<button class="${cls}" data-i="${j}" aria-label="${tx("Ver", "Ver")} ${j + 1}">${miniHTML(u)}</button>`;
    let cuerpo = "";
    if (s.tipo === "texto") {
      cuerpo = `<div class="xs-split${m.length ? "" : " solo"}"><div class="xs-txt reveal">${parrafos(s.texto)}${btn}</div>${m.length ? `<div class="xs-fig reveal">${tile(m[0], 0, "xs-tile")}</div>` : ""}</div>`;
    } else if (s.tipo === "video") {
      cuerpo = `${m.length ? `<div class="xs-player reveal">${reproductor(m[0])}</div>` : ""}${s.texto || btn ? `<div class="xs-txt xs-below reveal">${parrafos(s.texto)}${btn}</div>` : ""}`;
    } else if (s.tipo === "carrusel") {
      cuerpo = `${s.texto ? `<div class="xs-txt reveal">${parrafos(s.texto)}</div>` : ""}
        <div class="xs-car"><button class="round dark xs-prev" aria-label="${tx("Anterior", "Anterior")}">←</button>
        <div class="xs-track" tabindex="0">${m.map((u, j) => tile(u, j, "xs-slide")).join("")}</div>
        <button class="round dark xs-next" aria-label="${tx("Siguiente", "Próximo")}">→</button></div>${btn ? `<div class="xs-below">${btn}</div>` : ""}`;
    } else {
      cuerpo = `${s.texto ? `<div class="xs-txt reveal">${parrafos(s.texto)}</div>` : ""}<div class="xs-grid">${m.map((u, j) => tile(u, j, "xs-tile reveal")).join("")}</div>${btn ? `<div class="xs-below">${btn}</div>` : ""}`;
    }
    return `<section id="${esc(s.id)}" class="xs xs-${esc(s.tipo)}"><div class="wrap">${cab}${cuerpo}</div></section>`;
  };
  SECS.forEach(s => {
    const lugar = $(`.extra[data-pos="${s.posicion}"]`) || $('.extra[data-pos="despues-proyectos"]');
    lugar.insertAdjacentHTML("beforeend", secHTML(s));
    const el = lugar.lastElementChild;
    const galeria = { id: s.id, titulo: s.titulo, categoria: "", resumen: s.texto, imagenes: s.medios };
    $$("[data-i]", el).forEach(b => b.addEventListener("click", () => openLB(galeria, +b.dataset.i)));
    const tr = $(".xs-track", el);
    if (tr) {
      const paso = d => tr.scrollBy({ left: d * tr.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
      $(".xs-prev", el).addEventListener("click", () => paso(-1));
      $(".xs-next", el).addEventListener("click", () => paso(1));
    }
    if (s.menu) $("#menu .nav-cta").insertAdjacentHTML("beforebegin", `<a href="#${esc(s.id)}">${esc(s.titulo)}</a>`);
  });

  /* ---------------- aparición al hacer scroll ---------------- */
  const revObs = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); }
  }), { threshold: 0.15 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; revObs.observe(el); });
});
