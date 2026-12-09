# Magenta POP — sitio web

Landing page en HTML, CSS y JavaScript en un solo archivo, sin paso de compilación.

- `index.html`: la página completa (estilos y scripts incluidos).
- `logo.svg`: logo vectorizado (sirve como favicon y en todos los tamaños).

## Ver el sitio

Abre `index.html` en el navegador, o sírvelo localmente:

```bash
python3 -m http.server 8000
```

## Datos de contacto

- WhatsApp y teléfono: `+57 310 811 4923` (`573108114923` en los enlaces `wa.me` y en la variable `WA` del script).
- Correo: `infomagentapop@gmail.com`.
- Instagram: `@magenta_pop`. La ventana "Síguenos en Instagram" aparece una vez a los 15 segundos o al bajar un tercio de la página; si la cierran, no vuelve a salir en 7 días.
- Formulario de cotización: se envía con Web3Forms al correo registrado en esa cuenta (clave en la variable `W3F_KEY` del script). Después de enviarlo, el cliente también puede mandar la solicitud por WhatsApp.

## Clientes y trabajos

- `img/clientes/`: logos de las empresas cliente (franja "Empresas que ya confían en nosotros").
- `img/trabajos/`: fotos de trabajos reales. Se usan en el inicio y en la galería "Trabajos reales"; para agregar una, copia otro bloque `<button class="work" ...>` en `index.html`.

## Catálogo

- `js/catalogo.js`: los 177 productos (nombre, referencia, categoría, descripción, medidas, área y técnica de marca, foto). Se generó a partir del *Portafolio Magenta POP* (PDF) y de los destacados del catálogo del mayorista. Puedes editar textos o categorías directamente ahí.
- `img/productos/`: fotos de cada producto, extraídas de los PDF.

## Magenta Lab

Sección de servicios creativos (diseño web, redes, contenido, diseño gráfico, branding, video, motion y estrategia) con su propio color turquesa (`--lab` en el CSS). Los planes no tienen precio: los botones abren WhatsApp.

## Catálogo en PDF

- `catalogo-magenta-pop.pdf`: catálogo completo (portada, quiénes somos, clientes, trabajos, productos por categoría, material POP, Magenta Lab y contacto). El botón "Descargar catálogo PDF" de la página lo enlaza.
- Para regenerarlo después de cambiar productos, fotos o datos de contacto: `node tools/generar-catalogo.js` (necesita Node y Playwright). Los estilos están en `tools/catalogo.css`.
