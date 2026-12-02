# Registro de aperturas en Google Sheets

Cada vez que ella abre una puerta, se agrega una fila a tu hoja (día, título, hora, cuántas lleva). También se anota una vez lo que ya había abierto antes de activar esto (por ejemplo el día 1). No cambia nada de lo que ella ve ni de su progreso.

## Configuración (5 minutos, con tu cuenta de Google)
1. Crea una hoja nueva en Google Sheets (nómbrala "24 días – registro").
2. Menú **Extensiones → Apps Script**. Borra lo que haya y pega el contenido de `google-apps-script.gs`.
   - Opcional: escribe tu correo en `NOTIFY_EMAIL` para recibir también un correo en cada apertura nueva.
3. **Implementar → Nueva implementación → tipo "Aplicación web"**.
   - *Ejecutar como*: Yo. *Quién tiene acceso*: **Cualquier persona**.
   - Autoriza los permisos que pida y copia la **URL de la aplicación web** (termina en `/exec`).
4. En `script.js` pega esa URL en `const TRACKING_URL = "...";` y sube los archivos a GitHub.
5. Prueba: abre un día desde el sitio real (no `preview.html`) y revisa que aparezca la fila.

## Detalles
- En `preview.html` y `?preview=1` no se registra nada (para que tus pruebas no ensucien la hoja).
- Si ella no tiene internet al abrir, el aviso queda en cola y se envía en su próxima visita.
- Se guarda solo: día, título, hora, fecha del dispositivo y cuántos lleva. No se guarda su IP ni datos personales.
- La URL del script queda visible en `script.js`; cualquiera que la encuentre podría enviar filas falsas a tu hoja, pero no leerla.
