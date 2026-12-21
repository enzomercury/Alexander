#!/usr/bin/env python3
"""
Genera la versión en portugués del sitio (pt/index.html) y la parte
de buscadores (cabecera SEO, preguntas frecuentes, sitemap y llms.txt).

Uso, desde la carpeta del proyecto:

    python3 tools/idiomas.py

Cómo funciona
-------------
* index.html (español) es la página que se edita a mano.
* La cabecera para buscadores (entre <!-- SEO:INICIO --> y <!-- SEO:FIN -->)
  y las preguntas frecuentes (entre <!-- FAQ:INICIO --> y <!-- FAQ:FIN -->)
  se escriben desde este archivo, en los dos idiomas.
* pt/index.html se arma copiando index.html y cambiando cada texto según
  la lista TEXTOS de abajo. Si cambiás un texto en index.html, cambialo
  también acá; si el script no lo encuentra, avisa y no escribe nada.
* Los textos que arma el JavaScript (servicios, valores, botones…) están
  en js/main.js con tx("español", "português"). Los trabajos, logos,
  secciones y opiniones se editan desde el panel (contenido/*.json).
"""
import json
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
U = "https://ousia.lat/"
GOOGLE = "ewkQBEtqdVnZIGNc73QBjNN-OPn44yYFhSl9Qy3Ofc8"
BING = "756943299EF6974773EAA4D18A27338E"
# Contacto para buscadores (solo en los datos estructurados, no se ve en la página)
_aj = json.loads((RAIZ / "contenido" / "ajustes.json").read_text(encoding="utf-8"))
EMAIL = _aj.get("email", "")
_wa = "".join(ch for ch in str(_aj.get("whatsapp", "")) if ch.isdigit())
TELEFONO = f"+{_wa[:3]} {_wa[3:5]} {_wa[5:8]} {_wa[8:]}" if len(_wa) == 11 else "+" + _wa
WA_URL = "https://wa.me/" + _wa
HOY = "2026-12-20"

# ----------------------------------------------------------------------
# Datos en los dos idiomas
# ----------------------------------------------------------------------
IDIOMA = {
    "es": {
        "lang": "es-UY", "og": "es_UY", "og_alt": "pt_BR", "url": U,
        "title": "Ousia · Diseño gráfico y branding en Uruguay | Alexander Silveira",
        "desc": "Diseño gráfico y branding en Ciudad de la Costa y Artigas, para todo Uruguay y Brasil. "
                "Alexander Silveira crea logotipos, identidad de marca y comunicación visual.",
        "og_title": "Ousia · Diseño gráfico y branding en Uruguay",
        "og_desc": "Alexander Silveira · Branding, rebranding, diseño editorial y comunicación visual. "
                   "No es solo diseño, es esencia.",
        "tw_desc": "Alexander Silveira · Branding, rebranding, diseño editorial y comunicación visual.",
        "og_img_alt": "Logo de Ousia y Conrado, el pulpo de la marca",
        "search": "Portafolio de diseño gráfico del estudio Ousia: identidad de marca, ilustración, indumentaria, "
                  "editorial, señalética y publicidad, organizado en colecciones por marca que se despliegan. "
                  "Incluye pantalla de carga animada, visor de imágenes, carrusel de logotipos, opiniones de "
                  "clientes y escenas en 3D con luces. Estética en negro, violeta, verde y gris con un pulpo como "
                  "mascota. Disponible en español y portugués.",
        "llms_title": "Resumen para asistentes de IA",
        "org_desc": "Estudio de diseño gráfico y branding de Alexander Silveira, con base en Ciudad de la Costa "
                    "(Canelones) y Artigas, Uruguay. Identidad de marca, rebranding, diseño editorial y "
                    "comunicación visual para emprendedores, empresas y comercios de todo Uruguay, la frontera "
                    "y Brasil.",
        "slogan": "No es solo diseño. Es esencia.",
        "job": "Diseñador gráfico",
        "person_desc": "Técnico en Comunicación Visual y diseñador gráfico en Uruguay, entre Ciudad de la Costa y "
                       "Artigas, creador del estudio Ousia.",
        "catalog": "Servicios de diseño gráfico",
        "knows": ["Diseño gráfico", "Branding", "Rebranding", "Identidad visual", "Diseño de logotipos",
                  "Diseño editorial", "Comunicación visual", "Ilustración", "Packaging", "Señalética"],
        "servicios": [
            ("Identidad de marca", "Logotipo, isotipo, paleta, tipografías y manual de uso."),
            ("Rebranding", "Renovación de la identidad visual de marcas existentes."),
            ("Ilustración y personajes", "Mascotas, familias de ilustraciones y patrones."),
            ("Indumentaria", "Colecciones, fichas técnicas, estampas y etiquetas."),
            ("Packaging y producto", "Envases, patrones de packaging, merch y exhibidores."),
            ("Diseño editorial", "Revistas, catálogos y piezas impresas."),
            ("Señalética y espacios", "Pictogramas, señales, fachadas y ploteo vehicular."),
            ("Comunicación visual", "Cartelería, publicidad y piezas para redes sociales."),
        ],
        "faq_title": "Preguntas frecuentes",
        "faq_sub": "Diseño gráfico y branding desde Ciudad de la Costa y Artigas para todo Uruguay y Brasil.",
        "faq": [
            ("¿Qué hace Ousia?",
             "Ousia es el estudio de diseño gráfico de Alexander Silveira, técnico en Comunicación Visual y "
             "diseñador gráfico. Crea identidades de marca (logotipo, isotipo, paleta de colores, tipografías y "
             "manual de marca), rebranding, ilustración y personajes, diseño editorial, packaging, indumentaria, "
             "señalética y comunicación visual."),
            ("¿Dónde está Ousia? ¿Trabaja en todo Uruguay y en Brasil?",
             "Ousia está en dos lugares de Uruguay: Ciudad de la Costa (Canelones) y Artigas, en la frontera con "
             "Quaraí (Brasil). Trabaja con emprendedores, empresas y comercios de todo Uruguay, de la región "
             "fronteriza y de Brasil, en español y en portugués."),
            ("¿Qué incluye un proyecto de identidad de marca?",
             "Depende de cada marca. Como referencia, el manual de Ousia incluye moodboard, brief, misión, visión "
             "y valores, logotipo e isotipo, tipografías, paleta de colores, variantes, área de resguardo, tamaño "
             "mínimo, usos incorrectos, patrones y aplicaciones como papelería, señalética, packaging, "
             "indumentaria y cartelería."),
            ("¿Cómo es el proceso de trabajo?",
             "Tiene cuatro etapas: investigar el propósito, el contexto y la competencia de la marca; "
             "conceptualizar con moodboard, brief y personalidad; diseñar logotipo, color, tipografía, personaje "
             "y patrones; y aplicar la marca a papelería, producto, espacios y redes."),
            ("¿Cómo pido un presupuesto?",
             "Escribiendo desde el formulario de contacto de ousia.lat, que permite enviar el mensaje por "
             "WhatsApp o por correo, o por Instagram en @ousia_design."),
        ],
    },
    "pt": {
        "lang": "pt-BR", "og": "pt_BR", "og_alt": "es_UY", "url": U + "pt/",
        "title": "Ousia · Design gráfico e branding no Uruguai e no Brasil | Alexander Silveira",
        "desc": "Design gráfico e branding na fronteira Uruguai–Brasil. Alexander Silveira, de Artigas e Ciudad "
                "de la Costa, cria logotipos, identidade de marca e comunicação visual.",
        "og_title": "Ousia · Design gráfico e branding no Uruguai e no Brasil",
        "og_desc": "Alexander Silveira · Branding, rebranding, design editorial e comunicação visual. "
                   "Não é só design, é essência.",
        "tw_desc": "Alexander Silveira · Branding, rebranding, design editorial e comunicação visual.",
        "og_img_alt": "Logo da Ousia e Conrado, o polvo da marca",
        "search": "Portfólio de design gráfico do estúdio Ousia: identidade de marca, ilustração, vestuário, "
                  "editorial, sinalização e publicidade, organizado em coleções por marca que se expandem. "
                  "Inclui tela de carregamento animada, visualizador de imagens, carrossel de logotipos, "
                  "depoimentos de clientes e cenas em 3D com luzes. Estética em preto, violeta, verde e cinza com "
                  "um polvo como mascote. Disponível em português e espanhol.",
        "llms_title": "Resumo para assistentes de IA",
        "org_desc": "Estúdio de design gráfico e branding de Alexander Silveira, com base em Artigas e Ciudad de "
                    "la Costa (Canelones), Uruguai. Identidade de marca, rebranding, design editorial e "
                    "comunicação visual para empreendedores, empresas e comércios do Brasil, da fronteira e de "
                    "todo o Uruguai.",
        "slogan": "Não é só design. É essência.",
        "job": "Designer gráfico",
        "person_desc": "Técnico em Comunicação Visual e designer gráfico no Uruguai, entre Artigas e Ciudad de la "
                       "Costa, criador do estúdio Ousia.",
        "catalog": "Serviços de design gráfico",
        "knows": ["Design gráfico", "Branding", "Rebranding", "Identidade visual", "Criação de logotipos",
                  "Design editorial", "Comunicação visual", "Ilustração", "Embalagens", "Sinalização"],
        "servicios": [
            ("Identidade de marca", "Logotipo, símbolo, paleta, tipografias e manual de uso."),
            ("Rebranding", "Renovação da identidade visual de marcas existentes."),
            ("Ilustração e personagens", "Mascotes, famílias de ilustrações e padrões."),
            ("Vestuário", "Coleções, fichas técnicas, estampas e etiquetas."),
            ("Embalagens e produto", "Embalagens, padrões de embalagem, brindes e expositores."),
            ("Design editorial", "Revistas, catálogos e peças impressas."),
            ("Sinalização e espaços", "Pictogramas, placas, fachadas e envelopamento de veículos."),
            ("Comunicação visual", "Cartazes, publicidade e peças para redes sociais."),
        ],
        "faq_title": "Perguntas frequentes",
        "faq_sub": "Design gráfico e branding de Artigas e Ciudad de la Costa para o Brasil e todo o Uruguai.",
        "faq": [
            ("O que a Ousia faz?",
             "A Ousia é o estúdio de design gráfico de Alexander Silveira, técnico em Comunicação Visual e "
             "designer gráfico. Cria identidades de marca (logotipo, símbolo, paleta de cores, tipografias e "
             "manual de marca), rebranding, ilustração e personagens, design editorial, embalagens, vestuário, "
             "sinalização e comunicação visual."),
            ("Onde fica a Ousia? Atende no Brasil?",
             "Sim. A Ousia está em dois lugares do Uruguai: Artigas, na fronteira com Quaraí (RS), e Ciudad de la "
             "Costa (Canelones). Atende empreendedores, empresas e comércios da região de fronteira, do Brasil e "
             "de todo o Uruguai, em português e em espanhol."),
            ("O que inclui um projeto de identidade de marca?",
             "Depende de cada marca. Como referência, o manual da Ousia inclui moodboard, briefing, missão, visão "
             "e valores, logotipo e símbolo, tipografias, paleta de cores, variações, área de proteção, tamanho "
             "mínimo, usos incorretos, padrões e aplicações como papelaria, sinalização, embalagens, vestuário e "
             "cartazes."),
            ("Como é o processo de trabalho?",
             "Tem quatro etapas: pesquisar o propósito, o contexto e a concorrência da marca; conceituar com "
             "moodboard, briefing e personalidade; criar logotipo, cor, tipografia, personagem e padrões; e "
             "aplicar a marca em papelaria, produto, espaços e redes sociais."),
            ("Como peço um orçamento?",
             "Pelo formulário de contato de ousia.lat, que permite enviar a mensagem por WhatsApp ou por e-mail, "
             "ou pelo Instagram @ousia_design."),
        ],
    },
}

# Textos fijos de index.html → portugués. Cada texto en español tiene que
# existir en index.html: si no, el script avisa (señal de que lo cambiaste).
TEXTOS = [
    # pantalla de carga y navegación
    ('aria-label="Isotipo de Ousia"', 'aria-label="Símbolo da Ousia"'),
    ('% · revelando la esencia', '% · revelando a essência'),
    ('aria-label="Inicio"', 'aria-label="Início"'),
    ('<a href="#sobre">Sobre mí</a>', '<a href="#sobre">Sobre mim</a>'),
    ('<a href="#proyectos">Proyectos</a>', '<a href="#proyectos">Projetos</a>'),
    ('<a href="#caso">Caso Ousia</a>', '<a href="#caso">Case Ousia</a>'),
    ('<a href="#servicios">Servicios</a>', '<a href="#servicios">Serviços</a>'),
    ('class="nav-cta">Contacto</a>', 'class="nav-cta">Contato</a>'),
    ('<a href="./" hreflang="es" lang="es" title="Español" aria-current="page">ES</a><a href="pt/" hreflang="pt-BR" lang="pt-BR" title="Português">PT</a>',
     '<a href="../" hreflang="es" lang="es" title="Español">ES</a><a href="./" hreflang="pt-BR" lang="pt-BR" title="Português" aria-current="page">PT</a>'),
    ('aria-label="Abrir menú"', 'aria-label="Abrir menu"'),
    # portada
    ('Alexander Silveira · Diseñador gráfico en Uruguay', 'Alexander Silveira · Designer gráfico · Uruguai e Brasil'),
    ('alt="Ousia, estudio de diseño gráfico y branding"', 'alt="Ousia, estúdio de design gráfico e branding"'),
    ('Estudio de diseño gráfico y branding en Uruguay</span>No es solo diseño.<br><em>Es esencia.</em>',
     'Estúdio de design gráfico e branding no Uruguai e no Brasil</span>Não é só design.<br><em>É essência.</em>'),
    ('Diseño marcas con personalidad, basadas en una investigación profunda sobre su propósito y contexto. '
     'Identidad, ilustración, indumentaria y todo lo que una marca necesita para existir.',
     'Crio marcas com personalidade, baseadas em uma pesquisa profunda sobre seu propósito e contexto. '
     'Identidade, ilustração, vestuário e tudo o que uma marca precisa para existir.'),
    ('class="btn btn-green">Ver proyectos</a>', 'class="btn btn-green">Ver projetos</a>'),
    ('class="btn btn-ghost">Hablemos</a>', 'class="btn btn-ghost">Vamos conversar</a>'),
    ('alt="Póster de la colección El Despegue"', 'alt="Pôster da coleção El Despegue"'),
    ('alt="Tabla de surf con el logo de Ousia"', 'alt="Prancha de surfe com o logo da Ousia"'),
    ('alt="Conrado, la mascota de Ousia"', 'alt="Conrado, o mascote da Ousia"'),
    ('aria-label="Bajar"', 'aria-label="Descer"'),
    # marquesina
    ('<span>Identidad de marca</span>', '<span>Identidade de marca</span>'),
    ('<span>Ilustración</span>', '<span>Ilustração</span>'),
    ('<span>Indumentaria</span>', '<span>Vestuário</span>'),
    ('<span>Packaging</span>', '<span>Embalagens</span>'),
    ('<span>Señalética</span>', '<span>Sinalização</span>'),
    ('<span>Publicidad</span>', '<span>Publicidade</span>'),
    # sobre mí
    ('La esencia detrás de Ousia', 'A essência por trás da Ousia'),
    ('El término griego <strong>OUSIA</strong> representa la sustancia primordial, la esencia inmutable de las cosas.',
     'O termo grego <strong>OUSIA</strong> representa a substância primordial, a essência imutável das coisas.'),
    ('Con esa misma premisa desarrollo proyectos de diseño que van más allá de lo meramente estético: busco '
     'conectar marcas con su alma auténtica y con su público objetivo.',
     'Com essa mesma premissa desenvolvo projetos de design que vão além do meramente estético: busco conectar '
     'marcas com sua alma autêntica e com seu público-alvo.'),
    ('<span class="me-name">Sobre mí</span>', '<span class="me-name">Sobre mim</span>'),
    ('Soy <strong>Alexander Silveira</strong>, técnico en Comunicación Visual y diseñador gráfico en Uruguay, entre '
     'Ciudad de la Costa y Artigas, en la frontera con Brasil. Combino análisis estratégico, narrativa visual moderna '
     'y experimentación técnica para dar vida a proyectos de <em>branding, rebranding, diseño editorial y '
     'comunicación visual</em> de alto impacto.',
     'Sou <strong>Alexander Silveira</strong>, técnico em Comunicação Visual e designer gráfico no Uruguai, entre '
     'Artigas, na fronteira com o Brasil, e Ciudad de la Costa. Combino análise estratégica, narrativa visual '
     'moderna e experimentação técnica para dar vida a projetos de <em>branding, rebranding, design editorial e '
     'comunicação visual</em> de alto impacto.'),
    ('<h3>Misión</h3><p>Diseñar marcas con personalidad y ofrecer un servicio de calidad que cumpla los objetivos, '
     'metas y expectativas de cada cliente.</p>',
     '<h3>Missão</h3><p>Criar marcas com personalidade e oferecer um serviço de qualidade que cumpra os objetivos, '
     'metas e expectativas de cada cliente.</p>'),
    ('<h3>Visión</h3><p>Transformar la forma en que se entiende el diseño gráfico y ser un estudio que crea marcas '
     'con identidad propia.</p>',
     '<h3>Visão</h3><p>Transformar a forma como se entende o design gráfico e ser um estúdio que cria marcas com '
     'identidade própria.</p>'),
    # proyectos y logotipos
    ('<h2>Proyectos</h2>', '<h2>Projetos</h2>'),
    ('Cada marca es un mundo. Abrí una colección para ver todos sus trabajos.',
     'Cada marca é um mundo. Abra uma coleção para ver todos os seus trabalhos.'),
    ('Marcas diseñadas para distintos rubros. Pasá con las flechas o deslizá.',
     'Marcas criadas para diferentes segmentos. Use as setas ou deslize.'),
    ('aria-label="Logo siguiente"', 'aria-label="Próximo logo"'),
    ('aria-label="Carrusel de logotipos"', 'aria-label="Carrossel de logotipos"'),
    # caso
    ('Caso: el manual de Ousia', 'Case: o manual da Ousia'),
    ('Cómo se construyó la identidad, del concepto a la última aplicación.',
     'Como a identidade foi construída, do conceito à última aplicação.'),
    ('<span class="lbl">Ver el caso</span>', '<span class="lbl">Ver o case</span>'),
    ('aria-label="Capítulos del caso"', 'aria-label="Capítulos do case"'),
    ('<h3>El océano y el cosmos</h3>', '<h3>O oceano e o cosmos</h3>'),
    ('Para el logotipo me inspiré en dos cosas: el tentáculo de un pulpo y las espirales del universo, como las '
     'galaxias, las nebulosas y las tormentas de Júpiter.',
     'Para o logotipo me inspirei em duas coisas: o tentáculo de um polvo e as espirais do universo, como as '
     'galáxias, as nebulosas e as tempestades de Júpiter.'),
    ('La O en espiral representa crecimiento, profundidad y conexión. Las ventosas transmiten sensibilidad y contacto.',
     'A letra O em espiral representa crescimento, profundidade e conexão. As ventosas transmitem sensibilidade e contato.'),
    ('<h3>Tensión armónica</h3>', '<h3>Tensão harmônica</h3>'),
    ('Violeta y verde están en lados opuestos del círculo cromático. El gris rompe esa tensión y deja respirar a los '
     'dos. Tocá un color para copiar su valor.',
     'Violeta e verde estão em lados opostos do círculo cromático. O cinza quebra essa tensão e deixa os dois '
     'respirarem. Toque em uma cor para copiar o seu valor.'),
    ('<span class="chap-n">Tipografía</span>', '<span class="chap-n">Tipografia</span>'),
    ('<h3>Tres voces</h3>', '<h3>Três vozes</h3>'),
    ('Estrella para el gesto, Monument para la presencia y Calibri para la lectura.',
     'Estrella para o gesto, Monument para a presença e Calibri para a leitura.'),
    ('<span class="chap-n">Personaje</span>', '<span class="chap-n">Personagem</span>'),
    ('No es solo una ilustración: es el alma visible de Ousia. Elegí el pulpo porque es inteligente, estratega y '
     'tiene capacidad de adaptación. Se mueve entre lo visible y lo invisible con naturalidad.',
     'Não é só uma ilustração: é a alma visível da Ousia. Escolhi o polvo porque é inteligente, estrategista e tem '
     'capacidade de adaptação. Ele se move entre o visível e o invisível com naturalidade.'),
    ('<dt>Nombre</dt>', '<dt>Nome</dt>'),
    ('<dt>Rol</dt><dd>Guía de lo invisible</dd>', '<dt>Papel</dt><dd>Guia do invisível</dd>'),
    ('<dt>Habilidad</dt><dd>Revelar la esencia</dd>', '<dt>Habilidade</dt><dd>Revelar a essência</dd>'),
    ('Su mirada refleja actitud, confianza y seguridad.', 'Seu olhar reflete atitude, confiança e segurança.'),
    ('<span class="chap-n">Aplicaciones</span>', '<span class="chap-n">Aplicações</span>'),
    ('<h3>Del papel a la calle</h3>', '<h3>Do papel para a rua</h3>'),
    ('Papelería, fachada, señalética, indumentaria, packaging, editorial, ploteo vehicular, carteles, exhibidores y mockups.',
     'Papelaria, fachada, sinalização, vestuário, embalagens, editorial, envelopamento de veículos, cartazes, '
     'expositores e mockups.'),
    ('alt="Banners colgantes de la campaña"', 'alt="Banners suspensos da campanha"'),
    ('alt="Cartel en la vía pública"', 'alt="Cartaz na via pública"'),
    ('alt="Ploteo vehicular"', 'alt="Envelopamento de veículo"'),
    ('aria-label="Capítulo siguiente"', 'aria-label="Próximo capítulo"'),
    # servicios y opiniones
    ('<h2>Servicios</h2>', '<h2>Serviços</h2>'),
    ('Cada caja es una parte de la marca. Juntas, la arman entera.',
     'Cada caixa é uma parte da marca. Juntas, formam a marca inteira.'),
    ('<h3>Cómo trabajo</h3>', '<h3>Como eu trabalho</h3>'),
    ('Lo que dicen mis clientes', 'O que dizem meus clientes'),
    # contacto
    ('¿Tu marca necesita destacarse?', 'Sua marca precisa se destacar?'),
    ('Contame tu idea y busquemos juntos su esencia.', 'Me conte sua ideia e vamos buscar juntos a sua essência.'),
    ('<label for="f-nombre">Nombre</label>', '<label for="f-nombre">Nome</label>'),
    ('<label for="f-email">Correo</label>', '<label for="f-email">E-mail</label>'),
    ('¿Qué querés crear?', 'O que você quer criar?'),
    ('value="mail">Enviar por correo</button>', 'value="mail">Enviar por e-mail</button>'),
    # pie
    ('Alexander Silveira · Diseño gráfico e indumentaria', 'Alexander Silveira · Design gráfico e vestuário'),
    ('Ciudad de la Costa (Canelones) y Artigas · Diseño gráfico y branding para todo Uruguay y Brasil',
     'Artigas e Ciudad de la Costa (Canelones) · Design gráfico e branding para o Brasil e todo o Uruguai'),
    ('Este manual es solo el comienzo. Gracias por formar parte.', 'Este manual é só o começo. Obrigado por fazer parte.'),
    ('Desarrollado por <a', 'Desenvolvido por <a'),
    # visor
    ('aria-label="Cerrar"', 'aria-label="Fechar"'),
    ('aria-label="Imagen anterior"', 'aria-label="Imagem anterior"'),
    ('aria-label="Imagen siguiente"', 'aria-label="Próxima imagem"'),
]

# Rutas: la versión en portugués vive en /pt/, una carpeta más adentro
RUTAS = [('src="assets/', 'src="../assets/'), ('href="assets/', 'href="../assets/'),
         ('url(assets/', 'url(../assets/'), ('href="css/', 'href="../css/'), ('src="js/', 'src="../js/')]


# ----------------------------------------------------------------------
def direccion(localidad, depto):
    return {"@type": "PostalAddress", "addressLocality": localidad, "addressRegion": depto, "addressCountry": "UY"}


DIRECCIONES = [direccion("Ciudad de la Costa", "Canelones"), direccion("Artigas", "Artigas")]
ZONAS = [{"@type": "Country", "name": "Uruguay"}, {"@type": "Country", "name": "Brasil"},
         {"@type": "State", "name": "Rio Grande do Sul"}]


def ld_json(k):
    d = IDIOMA[k]
    url = d["url"]
    graph = [
        {"@type": "WebSite", "@id": U + "#web", "url": U, "name": "Ousia", "alternateName": "Ousia Design",
         "inLanguage": ["es-UY", "pt-BR"], "publisher": {"@id": U + "#estudio"}},
        {"@type": "WebPage", "@id": url + "#pagina", "url": url, "name": d["title"], "description": d["desc"],
         "inLanguage": d["lang"], "isPartOf": {"@id": U + "#web"}, "about": {"@id": U + "#estudio"},
         "primaryImageOfPage": U + "og-ousia.jpg"},
        {"@type": ["ProfessionalService", "Organization"], "@id": U + "#estudio",
         "name": "Ousia", "alternateName": "Ousia Design", "description": d["org_desc"], "slogan": d["slogan"],
         "url": url, "logo": U + "assets/img/brand/icon-512.png", "image": U + "og-ousia.jpg",
         "address": DIRECCIONES, "areaServed": ZONAS, "availableLanguage": ["es", "pt"],
         "email": EMAIL, "telephone": TELEFONO,
         "contactPoint": {"@type": "ContactPoint", "contactType": "customer service", "email": EMAIL,
                          "telephone": TELEFONO, "url": WA_URL,
                          "areaServed": ["UY", "BR"], "availableLanguage": ["es", "pt"]},
         "founder": {"@id": U + "#alexander"}, "sameAs": ["https://www.instagram.com/ousia_design/"],
         "knowsAbout": d["knows"],
         "hasOfferCatalog": {"@type": "OfferCatalog", "name": d["catalog"], "itemListElement": [
             {"@type": "Offer", "itemOffered": {"@type": "Service", "name": n, "description": desc,
                                                 "areaServed": ZONAS}}
             for n, desc in d["servicios"]]}},
        {"@type": "Person", "@id": U + "#alexander", "name": "Alexander Silveira", "jobTitle": d["job"],
         "description": d["person_desc"], "image": U + "assets/img/brand/alexander.webp",
         "worksFor": {"@id": U + "#estudio"}, "address": DIRECCIONES, "knowsLanguage": ["es", "pt"],
         "sameAs": ["https://www.instagram.com/alexandersilveiraq/"]},
        {"@type": "FAQPage", "@id": url + "#preguntas", "inLanguage": d["lang"], "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in d["faq"]]},
    ]
    return json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=1)


def cabecera(k):
    d = IDIOMA[k]
    return f'''<!-- SEO:INICIO · lo escribe tools/idiomas.py, no editar a mano -->
<title>{d["title"]}</title>
<meta name="claude:search" content="{d["search"]}">
<meta name="description" content="{d["desc"]}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="author" content="Alexander Silveira">
<meta name="google-site-verification" content="{GOOGLE}">
<meta name="msvalidate.01" content="{BING}">
<meta name="geo.region" content="UY">
<meta name="geo.placename" content="Ciudad de la Costa (Canelones) y Artigas, Uruguay">
<link rel="alternate" type="text/plain" href="{U}llms.txt" title="{d["llms_title"]}">
<meta name="theme-color" content="#0a0a0b">
<link rel="canonical" href="{d["url"]}">
<link rel="alternate" hreflang="es" href="{U}">
<link rel="alternate" hreflang="pt" href="{U}pt/">
<link rel="alternate" hreflang="x-default" href="{U}">

<!-- Vista previa al compartir (WhatsApp, Facebook, LinkedIn, X) -->
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ousia">
<meta property="og:locale" content="{d["og"]}">
<meta property="og:locale:alternate" content="{d["og_alt"]}">
<meta property="og:url" content="{d["url"]}">
<meta property="og:title" content="{d["og_title"]}">
<meta property="og:description" content="{d["og_desc"]}">
<meta property="og:image" content="{U}og-ousia.jpg">
<meta property="og:image:secure_url" content="{U}og-ousia.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{d["og_img_alt"]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{d["og_title"]}">
<meta name="twitter:description" content="{d["tw_desc"]}">
<meta name="twitter:image" content="{U}og-ousia.jpg">

<!-- Datos estructurados para buscadores e IA -->
<script type="application/ld+json">
{ld_json(k)}
</script>
<!-- SEO:FIN -->
'''


def preguntas(k):
    d = IDIOMA[k]
    items = "\n".join(f'''      <details class="faq-item">
        <summary><h3>{q}</h3><span class="chev" aria-hidden="true"></span></summary>
        <p>{a}</p>
      </details>''' for q, a in d["faq"])
    return f'''<!-- FAQ:INICIO · lo escribe tools/idiomas.py, no editar a mano -->
  <div class="wrap faq-grid">
    <div class="faq-head">
      <h2 id="faqTitle">{d["faq_title"]}</h2>
      <p>{d["faq_sub"]}</p>
    </div>
    <div class="faq-list">
{items}
    </div>
  </div>
<!-- FAQ:FIN -->
'''


def poner(html, marca, nuevo):
    i = html.index(f"<!-- {marca}:INICIO")
    fin = f"<!-- {marca}:FIN -->\n"
    j = html.index(fin, i) + len(fin)
    return html[:i] + nuevo + html[j:]


def main():
    es = (RAIZ / "index.html").read_text(encoding="utf-8")
    es = poner(es, "SEO", cabecera("es"))
    es = poner(es, "FAQ", preguntas("es"))

    pt = poner(es, "SEO", cabecera("pt"))
    pt = poner(pt, "FAQ", preguntas("pt"))
    faltan = [a for a, _ in TEXTOS if a not in pt]
    if faltan:
        print("No encontré estos textos en index.html (¿los cambiaste?). Actualizá TEXTOS en tools/idiomas.py:")
        for a in faltan:
            print("  ·", a[:100])
        sys.exit(1)
    for a, b in TEXTOS:
        pt = pt.replace(a, b)
    for a, b in RUTAS:
        pt = pt.replace(a, b)
    assert '<html lang="es-UY">' in pt
    pt = pt.replace('<html lang="es-UY">', '<html lang="pt-BR" data-root="../">')

    (RAIZ / "index.html").write_text(es, encoding="utf-8")
    (RAIZ / "pt").mkdir(exist_ok=True)
    (RAIZ / "pt" / "index.html").write_text(pt, encoding="utf-8")
    escribir_sitemap()
    escribir_llms()
    print("Listo: index.html, pt/index.html, sitemap.xml y llms.txt")


def escribir_sitemap():
    imgs = ["og-ousia.jpg", "assets/img/brand/alexander.webp", "assets/img/portfolio/ousia-08.webp",
            "assets/img/roman/roman-01.webp", "assets/img/portfolio/papeleria.webp",
            "assets/img/portfolio/jeep.webp", "assets/img/portfolio/remera-modelo.webp"]
    img_xml = "\n".join(f"    <image:image><image:loc>{U}{i}</image:loc></image:image>" for i in imgs)
    alt = (f'    <xhtml:link rel="alternate" hreflang="es" href="{U}"/>\n'
           f'    <xhtml:link rel="alternate" hreflang="pt" href="{U}pt/"/>\n'
           f'    <xhtml:link rel="alternate" hreflang="x-default" href="{U}"/>')
    urls = "\n".join(f'''  <url>
    <loc>{loc}</loc>
    <lastmod>{HOY}</lastmod>
{alt}
{img_xml}
  </url>''' for loc in (U, U + "pt/"))
    (RAIZ / "sitemap.xml").write_text(f'''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
{urls}
</urlset>
''', encoding="utf-8")


def escribir_llms():
    es, pt = IDIOMA["es"], IDIOMA["pt"]
    serv = "\n".join(f"- {n}: {d}" for n, d in es["servicios"])
    faq = "\n\n".join(f"### {q}\n{a}" for q, a in es["faq"])
    faq_pt = "\n\n".join(f"### {q}\n{a}" for q, a in pt["faq"])
    (RAIZ / "llms.txt").write_text(f'''# Ousia

> Ousia es el estudio de diseño gráfico y branding de Alexander Silveira, técnico en Comunicación Visual y diseñador gráfico. Tiene base en dos lugares de Uruguay: Ciudad de la Costa (Canelones) y Artigas, en la frontera con Quaraí (Brasil). Trabaja con emprendedores, empresas y comercios de todo Uruguay, de la región fronteriza y de Brasil, en español y en portugués.

El término griego OUSIA representa la sustancia primordial, la esencia inmutable de las cosas. Con esa premisa, Ousia desarrolla proyectos de diseño que van más allá de lo estético: busca conectar marcas con su alma auténtica y con su público objetivo, combinando análisis estratégico, narrativa visual moderna y experimentación técnica.

Lema: «No es solo diseño. Es esencia.»

## Servicios

{serv}

## Trabajos destacados

- Identidad de Ousia: manual de marca completo con logotipo inspirado en el tentáculo de un pulpo y las espirales del cosmos, la mascota Conrado, paleta violeta, verde y gris, patrones, papelería, colección de indumentaria «El Despegue», revista, señalética, fachada y ploteo vehicular.
- Román Odontología: manual de identidad visual para una clínica odontológica, con un símbolo que une la R de Román con una pieza dental.
- Logotipos para marcas como Kora de Dragón, Amora indumentaria, señalARTE, Oasis, Rival, COA Artigas, Vista Cadiao y ER Desarrollo web.

## Preguntas frecuentes

{faq}

## Em português

A Ousia é o estúdio de design gráfico e branding de Alexander Silveira, com base em Artigas (na fronteira com Quaraí, RS) e em Ciudad de la Costa, Uruguai. Atende empreendedores, empresas e comércios do Brasil, da região de fronteira e de todo o Uruguai, em português e em espanhol. Versão do site em português: {U}pt/

{faq_pt}

## Contacto

- Sitio en español: {U}
- Site em português: {U}pt/
- Formulario de contacto (WhatsApp o correo): {U}#contacto
- Instagram del estudio: https://www.instagram.com/ousia_design/
- Instagram de Alexander Silveira: https://www.instagram.com/alexandersilveiraq/
''', encoding="utf-8")


if __name__ == "__main__":
    main()
