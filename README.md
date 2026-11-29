# 24 días para ti ♡

Calendario de adviento romántico y navideño, construido con HTML, CSS y JavaScript. No necesita servidor ni base de datos.

## Vista previa local

1. Descomprime la carpeta.
2. Abre `index.html` en tu navegador.
3. Para probar todos los días antes de diciembre, abre `index.html?preview=1` (si tu navegador no conserva el parámetro al abrir el archivo, usa la dirección local que te indique tu editor o servidor).

## Personalizar las 24 sorpresas

Abre `script.js` y busca el arreglo `surprises`.

Cada día permite editar:
- `title`: título de la sorpresa.
- `category`: pequeño encabezado.
- `message`: texto principal.
- `signoff`: frase final.
- `image`: ruta a una fotografía, por ejemplo `assets/recuerdo-03.jpg`.
- `audio`: ruta a un audio, por ejemplo `assets/nota-de-voz-07.mp3`.
- `link`: enlace a una playlist, boleto digital u otra sorpresa.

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
