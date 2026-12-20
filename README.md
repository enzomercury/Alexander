# Ousia · Portafolio de Alexander Silveira

Sitio estático (HTML, CSS y JavaScript sin dependencias) con la identidad visual del manual de marca de Ousia.

## Cómo verlo

Abrí `index.html` en el navegador, o serví la carpeta:

```bash
python3 -m http.server 8000
```

## Estructura

- `index.html`: secciones (carga, inicio, sobre mí, proyectos, caso Ousia, servicios, contacto).
- `css/styles.css`: estilos, paleta y efectos 3D.
- `js/proyectos.js`: **datos del portafolio y contacto**. Es el único archivo que hay que tocar para sumar trabajos.
- `js/main.js`: interacción (pantalla de carga, filtros, visor, escena 3D).
- `assets/img/brand/`: logo, isotipo y Conrado recortados del manual.
- `assets/img/portfolio/`: láminas y recortes del PDF.

## Colecciones

Los trabajos se agrupan por marca en `COLECCIONES` (arriba de `PROYECTOS` en `js/proyectos.js`). Cada colección aparece cerrada y se despliega con su botón. Para sumar una marca nueva, agregá una colección y usá su `id` en el campo `coleccion` de sus proyectos. Si tiene un solo proyecto, al desplegarla se ven directamente sus láminas.

## Agregar un proyecto

1. Copiá las imágenes a `assets/img/portfolio/`.
2. En `js/proyectos.js`, sumá un objeto al final de `PROYECTOS` con su `coleccion` (hay un ejemplo comentado).
3. Si la categoría es nueva, aparece sola como filtro. `destacado: true` hace la tarjeta más grande.

## Agregar un logo al carrusel

Copiá la imagen (fondo blanco) a `assets/img/logos/` y sumá una línea en `LOGOS`, al final de `js/proyectos.js`.

## Opiniones de clientes

Están en `OPINIONES`, al final de `js/proyectos.js`. Son versiones resumidas de las originales.

## Contacto

Correo, WhatsApp e Instagram se configuran en `OUSIA_CONFIG`, arriba de `js/proyectos.js`. El formulario deja elegir entre enviar por WhatsApp (abre el chat con el mensaje armado) o por correo.

Desarrollado por [erdevs.com](https://erdevs.com).

## Al publicar cambios

En `index.html`, los archivos CSS y JS llevan `?v=...`. Cambiá ese número cada vez que publiques para que los navegadores no muestren una versión vieja guardada.
