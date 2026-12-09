/*
 * Genera el catálogo en PDF de Magenta POP a partir de js/catalogo.js,
 * img/productos, img/trabajos e img/clientes.
 *
 *   node tools/generar-catalogo.js
 *
 * Necesita Node y Playwright (Chromium). Crea catalogo-magenta-pop.pdf en la raíz.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'catalogo-magenta-pop.pdf');

const WA = '+57 310 811 4923';
const WA_LINK = 'https://wa.me/573108114923';
const MAIL = 'infomagentapop@gmail.com';
const PER_PAGE = 6;

const CATS = [
  ['tecnologia', 'Tecnología', 'Audífonos, speakers, pilas, cargadores y rastreadores.'],
  ['boligrafos', 'Bolígrafos', 'Metálicos, plásticos, ecológicos, sets y estuches.'],
  ['salud', 'Salud y bienestar', 'Cuidado personal, fitness, espejos y cosmetiqueras.'],
  ['morrales', 'Morrales y bolsos', 'Backpacks, organizadores, tulas, loncheras y bolsas.'],
  ['herramientas', 'Herramientas y llaveros', 'Llaveros metro, mini herramientas y kits.'],
  ['bebidas', 'Bebidas', 'Mugs térmicos, botilitos y botellas.'],
  ['hogar', 'Hogar y cocina', 'Portacomidas, cocina, bar y BBQ.'],
  ['viaje', 'Paraguas y viaje', 'Paraguas, mini paraguas y candados TSA.'],
  ['oficina', 'Oficina', 'Planeadores, sets escolares y escritorio.'],
  ['recreacion', 'Recreación', 'Juegos en madera y artículos para niños.'],
  ['textil', 'Textil', 'Gorras y cobijas para bordar o estampar.'],
];

const CLIENTS = ['semovil', 'global-services', 'mintransporte', 'mfs-sopo', 'tc-cajica', 'transito-tunja', 'stm-cucuta', 'itga', 'caracol-radio'];
const WORKS = [
  ['t13', 'Vasos térmicos con logo'], ['t10', 'Sombrilla corporativa'], ['t16', 'Cobijas bordadas'],
  ['t01', 'Vaso grabado con nombre'], ['t08', 'Cuaderno corporativo'], ['t11', 'Sombrilla corporativa'],
  ['t04', 'Medalla conmemorativa'], ['t19', 'Kit corporativo'], ['t14', 'Sombrilla corporativa'],
  ['t09', 'Libreta personalizada'], ['t07', 'Parche institucional'], ['t18', 'Caja en bambú grabada'],
];
const SERVICES = [
  ['Artículos promocionales', 'Tecnología, bebidas, oficina, textil y más, listos para llevar tu logo.'],
  ['Material POP', 'Exhibidores, habladores, rompetráficos y vinilos para el punto de venta.'],
  ['Kits corporativos', 'Bienvenida, fin de año y aniversarios, armados y empacados por nosotros.'],
  ['Merch para eventos', 'Ferias, activaciones, lanzamientos y congresos.'],
  ['Diseño y mockups', 'Te mostramos tu marca en cada producto antes de producir, sin costo.'],
  ['Logística nacional', 'Envío gratis a más de 200 municipios seleccionados.'],
];
const KITS = [
  ['Bienvenida', 'Mug · Libreta · Bolígrafo · Morral'],
  ['Lanzamiento', 'Caja · Termo · Tecnología'],
  ['Ferias y eventos', 'Bolsa · Llavero · Gorra'],
  ['Fin de año', 'Set premium · Termo · Cobija'],
  ['Punto de venta', 'Exhibidor · Hablador · Stopper'],
];
const LAB = [
  ['Diseño web', 'Landing pages, sitios corporativos y catálogos web.'],
  ['Redes sociales', 'Estrategia, parrilla mensual y diseño de piezas.'],
  ['Contenido', 'Fotografía de producto, copywriting y reels.'],
  ['Diseño gráfico', 'Presentaciones, catálogos y publicidad.'],
  ['Branding', 'Logotipo, manual de marca y papelería.'],
  ['Edición de video', 'Reels, TikTok, video corporativo y subtítulos.'],
  ['Motion graphics', 'Logo animado, explainers y piezas animadas.'],
  ['Estrategia digital', 'Diagnóstico, campañas y reportes.'],
];

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function loadCatalog() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/catalogo.js'), 'utf8'), ctx);
  return ctx.window.CATALOGO;
}

function card(p) {
  const meta = [];
  if (p.m) meta.push('<div><small>Medidas</small>' + esc(p.m) + '</div>');
  if (p.k) meta.push('<div><small>Área de marca</small>' + esc(p.k) + '</div>');
  return '<article class="card">' +
    '<div class="ph"><img src="' + esc(p.i) + '" alt="">' + (p.e ? '<span class="eco">Eco</span>' : '') + '</div>' +
    '<div class="body">' + (p.r ? '<span class="ref">REF. ' + esc(p.r) + '</span>' : '') +
    '<h3>' + esc(p.n) + '</h3>' +
    '<p>' + esc(p.d || 'Pregúntanos por medidas, colores y opciones de marca.') + '</p>' +
    (meta.length ? '<div class="meta">' + meta.join('') + '</div>' : '') +
    (p.t && p.t.length ? '<div class="techs">' + p.t.map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' : '') +
    '</div></article>';
}

function footer(n) {
  return '<footer class="pf"><img src="logo.svg" alt=""><span>' + WA + ' · ' + MAIL + '</span><b>' + n + '</b></footer>';
}

function build() {
  const items = loadCatalog();
  const pages = [];
  let n = 0;
  const page = (cls, html, withFooter = true) => { n++; pages.push('<section class="page ' + cls + '">' + html + (withFooter ? footer(n) : '') + '</section>'); return n; };

  // Portada
  page('cover', `
    <div class="c-blob"></div><div class="c-ring"></div>
    <img class="c-logo" src="logo.svg" alt="Magenta POP">
    <div class="c-text">
      <span class="kicker">Catálogo de productos y servicios</span>
      <h1>Tu marca,<br><em>en las manos</em><br><span class="out">de todos</span></h1>
      <p>Artículos promocionales · Material POP · Kits corporativos · Magenta Lab</p>
    </div>
    <div class="c-photos">${['t13', 't10', 't16'].map((f) => `<img src="img/trabajos/${f}.webp" alt="">`).join('')}</div>
    <div class="c-contact"><b>${WA}</b><span>${MAIL}</span></div>`, false);

  // Quiénes somos
  page('about', `
    <span class="eyebrow">Quiénes somos</span>
    <h2>De la idea<br><em>al punto de venta</em></h2>
    <p class="lead">Somos tu aliado para todo lo que lleva tu marca: elegimos el producto, diseñamos la aplicación, lo marcamos y lo entregamos donde lo necesites.</p>
    <div class="svc">${SERVICES.map((s, i) => `<div><span>0${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
    <h4 class="sub">Cómo trabajamos</h4>
    <div class="steps">${[['Cuéntanos', 'Qué necesitas, cuántas unidades y para cuándo.'], ['Diseño y cotización', 'Mockup de tu marca y precio en 48 h, sin costo.'], ['Producción', 'Marcamos y revisamos la calidad de cada unidad.'], ['Entrega', 'A tus sedes, tiendas o evento en todo el país.']].map((s, i) => `<div><b>${i + 1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
    <h4 class="sub">Empresas que confían en nosotros</h4>
    <div class="clients">${CLIENTS.map((c) => `<div><img src="img/clientes/${c}.png" alt=""></div>`).join('')}</div>`);

  // Trabajos
  page('works', `
    <span class="eyebrow">Hecho por Magenta POP</span>
    <h2>Trabajos <em>reales</em></h2>
    <div class="wgrid">${WORKS.map((w) => `<figure><img src="img/trabajos/${w[0]}.webp" alt=""><figcaption>${esc(w[1])}</figcaption></figure>`).join('')}</div>`);

  // Índice (se rellena después con los números de página)
  const idxAt = pages.length; page('index', '%%INDEX%%');

  // Productos por categoría
  const index = [];
  CATS.forEach(([id, name, desc]) => {
    const list = items.filter((p) => p.c === id);
    if (!list.length) return;
    for (let i = 0; i < list.length; i += PER_PAGE) {
      const head = i === 0
        ? `<header class="cat-head"><div><span class="eyebrow">Categoría</span><h2>${esc(name)}</h2><p>${esc(desc)}</p></div><b>${list.length}<small>productos</small></b></header>`
        : `<header class="cat-mini"><h2>${esc(name)}</h2><span>continuación</span></header>`;
      const pn = page('products' + (i === 0 ? ' first' : ''), head + '<div class="grid">' + list.slice(i, i + PER_PAGE).map(card).join('') + '</div>');
      if (i === 0) index.push([name, list.length, pn]);
    }
  });

  // Material POP y kits
  const popPage = page('pg-pop', `
    <span class="eyebrow">Punto de venta</span>
    <h2>Material POP <em>a la medida</em></h2>
    <p class="lead">En el punto de venta se decide la compra. Producimos las piezas que capturan la mirada y empujan tu producto fuera del anaquel.</p>
    <div class="pop">${[['Exhibidores', 'De piso y de mostrador, a la medida de tu producto.'], ['Habladores', 'Mensajes y precios justo donde el cliente decide.'], ['Rompetráficos y stoppers', 'Piezas que sobresalen del anaquel y frenan la mirada.'], ['Vinilos y señalización', 'Vitrinas, pisos y paredes con la identidad de tu marca.']].map((s) => `<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
    <h4 class="sub">Kits por ocasión</h4>
    <div class="kits">${KITS.map((k) => `<div><h3>${k[0]}</h3><p>${k[1]}</p></div>`).join('')}</div>
    <figure class="kit-photo"><img src="img/trabajos/t19.webp" alt=""><figcaption>Kit corporativo entregado por Magenta POP</figcaption></figure>`);

  // Magenta Lab
  const labPage = page('lab', `
    <span class="eyebrow">Servicio para empresas</span>
    <div class="lab-mark"><span class="m">Magenta</span><span class="l">Lab</span></div>
    <h2>Tu marca también <em>vive en digital</em></h2>
    <p class="lead">El laboratorio creativo de Magenta POP. Diseñamos tu web, tus redes, tu contenido y tu identidad con el mismo cuidado con el que marcamos tus productos.</p>
    <div class="lgrid">${LAB.map((s) => `<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
    <div class="seal"><b>Validado por un profesional</b><p>Ninguna pieza sale de Magenta Lab sin la revisión de un diseñador profesional: dirección creativa desde el brief hasta la entrega, revisión de calidad y coherencia de marca, y archivos finales listos para usar.</p></div>
    <div class="packs">${[['Marca desde cero', 'Logotipo y manual · Papelería · Primer kit de merch'], ['Marca en redes', 'Estrategia y parrilla · Contenido mensual · Reels'], ['Lanzamiento 360°', 'Landing page · Video · Kits para prensa y aliados']].map((p) => `<div><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div>`);

  // Contraportada
  page('back', `
    <div class="c-blob"></div>
    <img class="b-logo" src="logo.svg" alt="">
    <h2>¿Listos para<br><em>poner tu marca</em><br>en movimiento?</h2>
    <p>Escríbenos con los productos que te gustaron (nombre o referencia), la cantidad y la fecha. Te enviamos el mockup y la cotización en 48 horas, sin costo.</p>
    <div class="b-rows">
      <a href="${WA_LINK}"><small>WhatsApp</small><b>${WA}</b></a>
      <a href="mailto:${MAIL}"><small>Correo</small><b>${MAIL}</b></a>
    </div>
    <span class="b-note">Las fotos de productos son de referencia. Colores, medidas y técnicas de marca pueden variar según disponibilidad.</span>`, false);

  index.push(['Material POP y kits', '', popPage], ['Magenta Lab', '', labPage]);
  pages[idxAt] = pages[idxAt].replace('%%INDEX%%', `
    <span class="eyebrow">Contenido</span>
    <h2>Encuentra<br><em>lo que buscas</em></h2>
    <p class="lead">${items.length} productos listos para llevar tu marca. Cotiza por nombre o referencia.</p>
    <ol class="toc">${index.map((r) => `<li><span>${esc(r[0])}</span><i></i>${r[1] ? `<small>${r[1]} productos</small>` : ''}<b>${r[2]}</b></li>`).join('')}</ol>`);

  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><base href="file://${ROOT}/">
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;800;900&display=swap" rel="stylesheet">
<style>${fs.readFileSync(path.join(__dirname, 'catalogo.css'), 'utf8')}</style></head><body>${pages.join('\n')}</body></html>`;
}

(async () => {
  const html = build();
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'catalogo-')), 'catalogo.html');
  fs.writeFileSync(tmp, html);
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage();
  await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Las fotos WebP se incrustarían sin comprimir: se pasan a JPEG para que el PDF pese poco.
  await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll('img')].filter((i) => /\.webp$/i.test(i.getAttribute('src') || ''));
    await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
    imgs.forEach((img) => {
      const max = img.closest('.cover, .kit-photo') ? 1000 : 640;
      const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      img.src = c.toDataURL('image/jpeg', 0.8);
    });
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (process.argv.includes('--html')) fs.copyFileSync(tmp, process.argv[process.argv.indexOf('--html') + 1]);
  await browser.close();
  console.log('Catálogo generado:', OUT);
})();
