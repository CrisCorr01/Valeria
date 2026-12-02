# 24 días para ti ♡

Calendario de adviento romántico y navideño, construido con HTML, CSS y JavaScript. No necesita servidor ni base de datos.

## Vista previa local

1. Descomprime la carpeta.
2. Abre `index.html` en tu navegador.
3. Para probar todos los días antes de diciembre, abre `preview.html` (habilita todas las puertas y avisa si falta alguna foto). También funciona `index.html?preview=1` si usas un servidor local.
4. **No subas `preview.html` al repositorio público**: desbloquea todo el calendario.

## Personalizar las 24 sorpresas

Abre `script.js` y busca el arreglo `surprises`.

Cada día permite editar:
- `title`: título de la sorpresa.
- `category`: pequeño encabezado.
- `message`: texto principal.
- `signoff`: frase final.
- `image`: ruta a una fotografía, por ejemplo `assets/recuerdo-03.jpg`.
- `video`: ruta a un video corto `.mp4`.
- `audio`: ruta a un audio, por ejemplo `assets/nota-de-voz-07.mp3`.
- `link` / `links`: enlace(s) a una playlist, boleto digital u otra sorpresa.

Crea una carpeta `assets` y guarda allí tus fotografías y audios. Recomendación: usa nombres simples, sin espacios ni tildes.

## Fechas y modo de prueba

En `script.js`:
- `CALENDAR_YEAR = 2026` define el año.
- La fecha del dispositivo determina qué día se puede abrir.
- Los días anteriores quedan disponibles aunque se visiten tarde.
- `?preview=1` habilita todas las puertas para probar. No compartas el enlace con `preview=1`.

## Guardado del progreso

Las puertas descubiertas se guardan en `localStorage` del navegador y dispositivo. Si se borran los datos del sitio o se cambia de dispositivo/navegador, el progreso no se conserva. Es la opción sencilla elegida para este primer lanzamiento.

Para reiniciar el progreso durante las pruebas, abre la consola del navegador y ejecuta:

```js
localStorage.removeItem("24-dias-para-ti-opened-v1");
location.reload();
```

## Publicar en GitHub Pages

1. Crea un repositorio público en GitHub, por ejemplo `24-dias-para-ti`.
2. Sube `index.html`, `styles.css`, `script.js` y la carpeta `assets` (si ya agregaste contenido).
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona `main` y `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio. La URL tendrá una forma similar a `https://TU-USUARIO.github.io/24-dias-para-ti/`.

## Privacidad

GitHub Pages publica archivos estáticos. El sitio no tiene contraseña y cualquier persona con el enlace puede acceder. No subas información sensible. Las fotografías y audios incluidos en el repositorio público también serán accesibles públicamente.


## Archivos multimedia configurados

Coloca estos archivos dentro de `assets/` respetando exactamente los nombres y extensiones:

- `foto-dia-03.jpg` — fotografía del día 3.
- `foto-dia-06.jpg` — fotografía del día 6.
- `video-dia-07.mp4` — video corto del recuerdo del día 7.
- `foto-dia-13.jpg` — fotografía espontánea del día 13.
- `foto-dia-16.jpg` — fotografía del día 16.
- `foto-dia-20.jpg` — imagen del detalle del día 20.
- `foto-dia-24.jpg` — fotografía final del día 24.

Las canciones (días 4, 7, 19 y 24) se reproducen desde `assets/` y además tienen un botón que abre Spotify. La playlist del día 10 abre el enlace que proporcionaste. El día 7 usa video (en bucle) + música + enlace; no necesita foto. Si una foto está en PNG o WEBP, cambia su extensión en `script.js` para que coincida con el archivo real.

## Audios incluidos

- `solo-para-ti-camila.mp3` (día 4) · `ven-fonseca.mp3` (día 7) · `contigo-rio-roma.mp3` (día 19) · `secrets-onerepublic.mp3` (día 24).
- Pesan ~22 MB en total. Son canciones con derechos de autor: en un repositorio público cualquiera puede descargarlas. Si prefieres evitarlo, borra la línea `audio:` de esos días y deja solo el botón de Spotify.

## Diseño del calendario

Las puertas de formas distintas se acomodan en bandas que encajan exactas en 6 columnas (escritorio), 4 (tableta) y 3 (móvil). Se configuran en `LAYOUT_DESKTOP`, `LAYOUT_TABLET` y `LAYOUT_PHONE` de `script.js` como `[columnas, filas]`; cada banda debe sumar el ancho total para que no queden huecos.

## Música, video y animaciones

- Si un día tiene `audio`, la música suena sola al abrir la sorpresa (con fundido) y se detiene al cerrarla. Si el navegador bloquea el audio automático, aparece un aviso para tocar ▶.
- Los videos se reproducen en bucle y sin sonido (la música es la del `audio`).
- Cada tipo de sorpresa (`type`) tiene su propio estilo: `letter`, `note`, `photo`, `music`, `coupon`, `ticket`, `gift`, `final` (colores, tipografía y confeti distintos). Puedes forzar uno con `theme: "music"` en una sorpresa.
- Al abrir un día llueve confeti (formas, emojis y el número del día). Al tocar el medallón del centro se lanza más.
- Los usuarios con "reducir movimiento" activado en su dispositivo no ven el confeti.

## Agregar contenido más adelante sin afectar el progreso

- El progreso guarda solo los **números de día** abiertos. Agregar `image`, `video`, `audio`, `link` o cambiar textos **no cambia** qué días están abiertos ni el conteo.
- Sí lo alteraría: reordenar, insertar o borrar sorpresas (el día es la posición en la lista), cambiar `STORAGE_KEY`, `CALENDAR_YEAR` o la dirección web del sitio.
- Si subes cambios y no los ves, recarga sin caché (Ctrl/Cmd + Shift + R).
- Registro de aperturas opcional: ver LEEME-REGISTRO.md.
