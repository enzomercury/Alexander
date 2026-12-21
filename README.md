# Ousia · Portafolio de Alexander Silveira

Sitio estático (HTML, CSS y JavaScript sin dependencias) con la identidad visual del manual de marca de Ousia.

## Cómo verlo

Abrí `index.html` en el navegador, o serví la carpeta:

```bash
python3 -m http.server 8000
```

## Estructura

- `index.html`: secciones fijas (carga, inicio, sobre mí, proyectos, caso Ousia, servicios, opiniones, preguntas, contacto).
- `contenido/*.json`: **todo lo que Alexander edita desde el panel**: colecciones y trabajos, logos, secciones nuevas, opiniones y datos de contacto.
- `admin/`: el panel de contenido (Sveltia CMS) en `ousia.lat/admin`. Su configuración está en `admin/config.yml`.
- `js/proyectos.js`: lee `contenido/*.json` y elige el idioma (los campos `*_pt` se usan en `/pt/`).
- `js/main.js`: interacción (pantalla de carga, colecciones, visor con imágenes y videos, secciones nuevas, escena 3D).
- `css/styles.css`: estilos, paleta y efectos 3D.
- `assets/img/`: imágenes. Lo que se sube desde el panel queda en la raíz de esta carpeta.

## Panel de contenido (ousia.lat/admin)

Alexander suma y edita trabajos, colecciones, logos, secciones, opiniones y contacto sin tocar código. Cada vez que publica, el panel guarda el cambio como un commit en `main` y GitHub Pages actualiza la web en uno o dos minutos. Todo queda en el historial y se puede deshacer. La guía para Alexander está en `GUIA-PANEL.md`.

### Puesta en marcha (una sola vez)

1. **Servicio de inicio de sesión.** Desplegar [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) en Cloudflare Workers (plan gratis) con su botón *Deploy to Cloudflare Workers*. Queda una dirección del tipo `https://sveltia-cms-auth.TU-SUBDOMINIO.workers.dev`.
2. **GitHub App** (no OAuth App). Registrarla desde el enlace *Register new GitHub App* del README de sveltia-cms-auth, que deja casi todo completo. Redirect URI: la dirección del paso 1 terminada en `/callback`. Copiar el *Client ID*, generar un secreto en *Credentials → New secret* e instalar la app solo en este repositorio (*Install App → Only select repositories*). En el Worker, *Settings → Variables and secrets*: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (marcado como secreto) y `ALLOWED_DOMAINS` = `ousia.lat`.
3. **Conectar el panel.** En `admin/config.yml`, descomentar `base_url` y poner la dirección del paso 1.
4. **Invitar a Alexander.** En el repositorio: *Settings → Collaborators → Add people*. Él acepta la invitación desde su correo.

Mientras no esté el paso 1, el dueño del repositorio puede entrar con *Sign In Using Access Token* y un token *fine-grained* con permiso **Contents: Read and write** solo sobre este repositorio.

### Límites

- Imágenes: se convierten a WebP y se achican (máx. 2400 px) al subirlas.
- Videos: hasta 25 MB por archivo. Para videos largos, usar un enlace de YouTube o Vimeo (se ve dentro de la web).
- GitHub Pages recomienda que el sitio entero no pase de 1 GB.
- Las secciones fijas (inicio, sobre mí, caso, servicios, preguntas) se editan en `index.html`.

## Cómo verlo en tu computadora

```bash
python3 -m http.server 8000
```

y abrí `http://localhost:8000` (el contenido se carga desde `contenido/`, así que abrir `index.html` con doble clic no alcanza).

## Al publicar cambios en el código

En `index.html`, los archivos CSS y JS llevan `?v=...`. Cambiá ese número cada vez que publiques cambios de código para que los navegadores no muestren una versión vieja guardada. Lo que se publica desde el panel no lo necesita.

Desarrollado por [erdevs.com](https://erdevs.com).

## Buscadores e IA

- La cabecera para buscadores (título, descripción, datos estructurados schema.org) y las preguntas frecuentes se escriben desde `tools/idiomas.py`, en los dos idiomas.
- `robots.txt` permite buscadores y asistentes de IA, y apunta al `sitemap.xml`.
- `llms.txt` y `sitemap.xml` también los escribe `tools/idiomas.py`.

## Versión en portugués (ousia.lat/pt/)

- `index.html` (español) es la página que se edita.
- Después de cualquier cambio, correr desde la carpeta del proyecto:

  ```bash
  python3 tools/idiomas.py
  ```

  Ese script regenera `pt/index.html`, la cabecera para buscadores de las dos versiones (título, descripción, datos estructurados, verificación de Google Search Console y Bing), las preguntas frecuentes, `sitemap.xml` y `llms.txt`.
- Si cambiás un texto de `index.html`, agregá su traducción en la lista `TEXTOS` de `tools/idiomas.py`. Si te olvidás, el script avisa qué texto no encontró y no escribe nada.
- Textos que arma el JavaScript: en `js/main.js`, con la forma `tx("español", "português")`.
- Trabajos, colecciones, logos, secciones y opiniones: desde el panel, en los campos «en portugués». Si quedan vacíos, en la versión portuguesa aparece el texto en español.
- Ubicaciones: Ciudad de la Costa (Canelones) y Artigas. Se editan en `tools/idiomas.py` (`DIRECCIONES`, `ZONAS` y los textos de cada idioma).
