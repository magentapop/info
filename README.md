# Magenta POP — sitio web

Landing page en HTML, CSS y JavaScript en un solo archivo, sin paso de compilación.

- `index.html`: la página completa (estilos y scripts incluidos).
- `logo.svg`: logo vectorizado (sirve como favicon y en todos los tamaños).

## Ver el sitio

Abre `index.html` en el navegador, o sírvelo localmente:

```bash
python3 -m http.server 8000
```

## Antes de publicar, reemplaza

- Números de teléfono y WhatsApp (`573001234567`, `+57 (1) 555 0192`): busca y reemplaza en `index.html`; el número de WhatsApp también está en la variable `WA` del script.
- Correo `ventas@magentapop.com.co` y dirección de la planta.
- Logos de clientes (bloques "Logo cliente") y testimonios marcados como "Ejemplo".
- Productos del catálogo: lista `PRODUCTS` en el script (nombre, categoría, ícono y técnicas).
- Técnicas de marca: lista `TECHS` en el script.
- El formulario no tiene servidor: muestra un mensaje de gracias y ofrece enviar la solicitud por WhatsApp con todos los datos.

## Catálogo

- `js/catalogo.js`: los 177 productos (nombre, referencia, categoría, descripción, medidas, área y técnica de marca, foto). Se generó a partir del *Portafolio Magenta POP* (PDF) y de los destacados del catálogo del mayorista. Puedes editar textos o categorías directamente ahí.
- `img/productos/`: fotos de cada producto, extraídas de los PDF.
- `img/tecnicas/`: fotos de trabajos reales para cada técnica de marca.

## Magenta Lab

Sección de servicios creativos (diseño web, redes, contenido, diseño gráfico, branding, video, motion y estrategia) con su propio color turquesa (`--lab` en el CSS). Los planes no tienen precio: los botones abren WhatsApp.
