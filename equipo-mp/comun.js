/* Utilidades compartidas de las herramientas internas de Magenta POP */
(function () {
  var MP = window.MP = {};

  MP.CONTACTO = {
    whatsapp: '310 811 4923',
    correo: 'infomagentapop@gmail.com',
    web: 'magentapop.github.io/info',
    instagram: '@magenta_pop'
  };

  MP.$ = function (s, c) { return (c || document).querySelector(s); };
  MP.$$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  MP.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  MP.num = function (v) { if (typeof v === 'number') return v; var n = parseFloat(String(v || '').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
  MP.money = function (n) { return '$ ' + Math.round(n || 0).toLocaleString('es-CO'); };
  MP.miles = function (n) { return Math.round(n || 0).toLocaleString('es-CO'); };

  MP.get = function (k, def) { try { var v = localStorage.getItem('mp-int-' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } };
  MP.set = function (k, v) {
    try { localStorage.setItem('mp-int-' + k, JSON.stringify(v)); return true; }
    catch (e) { MP.toast('No hay espacio para guardar más. Borra cotizaciones viejas o fotos grandes.'); return false; }
  };

  MP.toast = function (msg) {
    var t = MP.$('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  };

  MP.hoy = function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  MP.fechaLarga = function (iso) { if (!iso) return ''; var p = iso.split('-'); return (+p[2]) + ' de ' + MESES[+p[1] - 1] + ' de ' + p[0]; };
  MP.sumarDias = function (iso, dias) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + dias); return d.toISOString().slice(0, 10); };

  /* Número a letras (pesos colombianos) */
  var U = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
  var D10 = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISÉIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'];
  var V20 = ['VEINTE', 'VEINTIUNO', 'VEINTIDÓS', 'VEINTITRÉS', 'VEINTICUATRO', 'VEINTICINCO', 'VEINTISÉIS', 'VEINTISIETE', 'VEINTIOCHO', 'VEINTINUEVE'];
  var T = ['', '', '', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
  var C = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];
  function dec(n) { if (n < 10) return U[n]; if (n < 20) return D10[n - 10]; if (n < 30) return V20[n - 20]; return T[Math.floor(n / 10)] + (n % 10 ? ' Y ' + U[n % 10] : ''); }
  function tri(n) { if (n === 100) return 'CIEN'; var c = Math.floor(n / 100), r = n % 100; return ((c ? C[c] : '') + (c && r ? ' ' : '') + (r ? dec(r) : '')).trim(); }
  function apoc(s) { return s.replace(/VEINTIUNO$/, 'VEINTIÚN').replace(/UNO$/, 'UN'); }
  MP.letras = function (valor) {
    var n = Math.round(Math.abs(valor || 0));
    if (n === 0) return 'CERO PESOS M/CTE';
    var mm = Math.floor(n / 1e6), m = Math.floor((n % 1e6) / 1000), r = n % 1000, out = [];
    if (mm) out.push(mm === 1 ? 'UN MILLÓN' : apoc(tri(mm % 1000)) + (mm >= 1000 ? '' : '') + ' MILLONES');
    if (m) out.push(m === 1 ? 'MIL' : apoc(tri(m)) + ' MIL');
    if (r) out.push(apoc(tri(r)));
    var s = out.join(' ');
    return s + (mm && !m && !r ? ' DE' : '') + ' PESOS M/CTE';
  };

  /* Imágenes */
  MP.fileToDataURL = function (file, max, png) {
    return new Promise(function (ok, ko) {
      var r = new FileReader();
      r.onload = function () { MP.resize(r.result, max, png).then(ok, ko); };
      r.onerror = ko; r.readAsDataURL(file);
    });
  };
  MP.resize = function (src, max, png) {
    return new Promise(function (ok, ko) {
      var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () {
        var s = Math.min(1, (max || 600) / Math.max(im.naturalWidth, im.naturalHeight));
        var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * s)); c.height = Math.max(1, Math.round(im.naturalHeight * s));
        var x = c.getContext('2d'); if (!png) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
        x.drawImage(im, 0, 0, c.width, c.height);
        ok(png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85));
      };
      im.onerror = ko; im.src = src;
    });
  };
  /* Firma: vuelve transparente el fondo blanco para que se vea limpia sobre el documento */
  MP.firmaTransparente = function (dataUrl) {
    return new Promise(function (ok, ko) {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(1, 700 / im.naturalWidth), c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
        var x = c.getContext('2d'); x.drawImage(im, 0, 0, c.width, c.height);
        var d = x.getImageData(0, 0, c.width, c.height), p = d.data;
        for (var i = 0; i < p.length; i += 4) { var l = (p[i] + p[i + 1] + p[i + 2]) / 3; if (l > 235) p[i + 3] = 0; else if (l > 180) p[i + 3] = Math.round(255 * (235 - l) / 55); }
        x.putImageData(d, 0, 0); ok(c.toDataURL('image/png'));
      };
      im.onerror = ko; im.src = dataUrl;
    });
  };
  MP.logoPNG = function () { return MP.resize('../logo.svg', 400, true); };

  /* PDF */
  MP.pdf = function (el, nombre) {
    var opt = {
      margin: 0, filename: nombre,
      image: { type: 'jpeg', quality: 0.95 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollY: 0 },
      jsPDF: { unit: 'px', format: [794, 1123], orientation: 'portrait', hotfixes: ['px_scaling'] },
      pagebreak: { mode: ['css', 'legacy'], avoid: ['tr', '.cond', '.sign', '.totals'] }
    };
    var holder = el.parentNode, next = el.nextSibling, tmp = document.createElement('div');
    tmp.style.cssText = 'position:fixed;left:-10000px;top:0;';
    document.body.appendChild(tmp); var clone = el.cloneNode(true); clone.style.boxShadow = 'none'; clone.style.transform = 'none'; tmp.appendChild(clone);
    return html2pdf().set(opt).from(clone).outputPdf('blob').then(function (blob) { tmp.remove(); return blob; }, function (e) { tmp.remove(); throw e; });
  };
  MP.descargar = function (blob, nombre) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  };
  /* Envía el PDF: en el celular abre "Compartir" con el archivo; en el computador lo descarga y abre el correo listo para adjuntarlo */
  MP.enviarPorCorreo = function (blob, nombre, para, asunto, cuerpo) {
    var file = new File([blob], nombre, { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      return navigator.share({ files: [file], title: asunto, text: cuerpo }).catch(function () {});
    }
    MP.descargar(blob, nombre);
    setTimeout(function () {
      location.href = 'mailto:' + encodeURIComponent(para || '') + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo + '\n\n(Adjunta el archivo ' + nombre + ' que se acaba de descargar.)');
    }, 600);
    MP.toast('PDF descargado: adjúntalo en el correo que se abrió');
    return Promise.resolve();
  };
  MP.slug = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 40); };

  /* Escala la vista previa para que quepa en pantalla */
  MP.ajustarVista = function (doc, cont) {
    function f() { var w = cont.clientWidth, s = Math.min(1, w / 794); doc.style.transform = 'scale(' + s + ')'; doc.style.transformOrigin = 'top left'; cont.style.height = (doc.offsetHeight * s) + 'px'; }
    window.addEventListener('resize', f); f(); return f;
  };
})();
