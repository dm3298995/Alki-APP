# ALKI Rentals · App y Panel

Proyecto de la asignatura **Desarrollo Web y de Aplicaciones Móviles** (Universidad Europea de Valencia) — Daniel A. Marin Liccioni.

- **App de inquilinos y propietarios**: `index.html` (se puede instalar en el móvil desde Safari o Chrome).
- **ALKI Panel** (equipo de ALKI): `panel.html`.

Hecho con HTML, CSS y JavaScript sin librerías. Es una PWA: funciona sin conexión una vez abierta.

- **Plataforma del equipo** (con servidor, usuarios, permisos y datos compartidos): carpeta `plataforma/`. Se publica en Render con `render.yaml`.

## Entornos

| Dirección | Servidor | Datos |
|---|---|---|
| https://app.alkirentals.com | Firebase «Alki App» (`alki-app-1bd26`) | Reales de ALKI (no están en este repositorio) |
| https://app.alkirentals.com/?prueba | Firebase «Alki App Pruebas» (`alki-app-pruebas`, Madrid) | Ficticios, guardados en el servidor; sin confirmar el correo |
| https://app.alkirentals.com/?demo | Ninguno (solo el navegador) | Ficticios, en el navegador de cada persona |

El panel del equipo es `panel.html` con la misma marca (`?prueba`, `?demo`). Reglas de seguridad: `firestore.rules` (producción) y `firestore.prueba.rules` (pruebas).

## Tecnología

- HTML, CSS y JavaScript sin frameworks; router por hash (`#/`), datos en `window.Alki`.
- Firebase Authentication (correo y contraseña) y Cloud Firestore (SDK 12.19.0 «compat» en `assets/vendor/firebase`).
- PWA: `manifest.json` + service worker `sw.js`.
- Alojado en GitHub Pages con el dominio `app.alkirentals.com` (archivo `CNAME`).
- Analítica preparada en `js/medicion.js` (GA4, Umami o Cloudflare), desactivada mientras `analitica.id` esté vacío en `js/config.js`.

> Este repositorio solo contiene datos **100 % ficticios** (`js/demo-csv.js`): direcciones, códigos de piso, rentas, propietarios e inquilinos inventados.

**Cómo compartirla, medir el uso y publicar la plataforma sin tocar código: [PUBLICAR.md](PUBLICAR.md).**

La guía completa está en [GUIA.md](GUIA.md).
