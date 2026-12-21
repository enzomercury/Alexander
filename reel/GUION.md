# Reel Ousia · «No es solo diseño. Es esencia.»

Formato: 1080×1920 (9:16), 30 s, 30 fps, H.264 + AAC. Listo para subir a Instagram (@ousia_design).
Música: pista original sintetizada en `musica.py` (120 BPM, samba-pop), sin derechos de terceros.

## Guion (texto en pantalla)

| Tiempo | Escena | Texto |
|---|---|---|
| 0–4 s | Violeta. Conrado sube con rebote | ¿Tu marca dice quién sos? |
| 4–8 s | Verde. La frase se desvanece letra por letra | Una marca sin diseño pasa desapercibida… nadie la recuerda. |
| 8–12 s | Espacio. Isotipo girando con brillo neón | El diseño no es ~~decoración~~. Es lo primero que ven de vos. |
| 12–18 s | Mockups en tarjetas 3D (uno por segundo) | Tu marca, en todos lados: Indumentaria · Ploteo vehicular · Señalética · Diseño editorial · Papelería · Producto y merch |
| 18–22 s | Logos de clientes | Marcas que ya encontraron su esencia |
| 22–26 s | Foto de Alexander | Hola, soy Alexander Silveira · Diseñador gráfico · Comunicación Visual · Artigas · Ciudad de la Costa · Uruguay · Brasil |
| 26–30 s | Cierre con logo y Conrado | No es solo diseño. Es esencia. · Conocé el estudio en **ousia.lat** · Pedí tu presupuesto · @ousia_design |

## Texto sugerido para la publicación

¿Tu marca dice quién sos? 🐙💜

Una buena identidad no es decoración: es lo primero que la gente ve de vos, y lo que hace que te recuerden. En Ousia diseñamos marcas con esencia: logotipo, paleta, tipografías, personajes, packaging, indumentaria, señalética, editorial y piezas para redes.

📍 Artigas y Ciudad de la Costa · trabajamos con todo Uruguay y Brasil, en español y en portugués.

👉 Conocé el estudio y pedí tu presupuesto en ousia.lat (link en la bio)

No es solo diseño. Es esencia. ✨

#DiseñoGráfico #Branding #IdentidadVisual #DiseñoDeLogo #Uruguay #Artigas #CiudadDeLaCosta #Emprendedores #EmprendedoresUruguay #Rebranding #DesignGráfico #Quaraí #Ousia

## Cómo regenerarlo

Desde la raíz del repo (necesita Node con Playwright, Python con NumPy y ffmpeg):

```bash
python3 reel/musica.py && node reel/render.js
```

Para ver cuadros sueltos sin renderizar todo: `node reel/render.js --preview 1,5,10`.
Los textos y tiempos se editan en `reel.html`; si cambian los cortes de escena, actualizarlos también en `musica.py` (whooshes).
