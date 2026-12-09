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
