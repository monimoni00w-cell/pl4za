/* ==========================================================
   BANCO PLAZA — TEMPORIZADOR
   Parámetros: t = segundos · dest = página destino · err = 1
   ========================================================== */
(function () {
  'use strict';

  const $ = function (id) { return document.getElementById(id); };

  /* ---------- logo con respaldo ---------- */
  const logo = $('logo');
  if (logo) {
    logo.addEventListener('error', function () {
      const ph = document.createElement('div');
      ph.className = 'logo-ph';
      ph.textContent = 'TU LOGO (logo.jpg)';
      this.replaceWith(ph);
    });
  }

  /* ---------- parámetros ---------- */
  const P = new URLSearchParams(location.search);

  const bruto = parseInt(P.get('t') || '30', 10);
  const total = isNaN(bruto) || bruto < 1 ? 30 : Math.min(bruto, 600);

  const dest = P.get('dest') || 'codigo.html';
  const conErr = P.get('err') === '1';

  if (total <= 10) {
    const t = $('titulo');
    const x = $('texto');
    if (t) t.textContent = 'Validando código';
    if (x) x.textContent = 'Comprobando el código SMS ingresado…';
  }

  /* ---------- destino ---------- */
  function construirDestino() {
    if (!conErr) return dest;
    const sep = dest.indexOf('?') === -1 ? '?' : '&';
    return dest + sep + 'err=1';
  }

  /* ---------- temporizador ---------- */
  const numEl = $('num');
  const barEl = $('bar');
  let rest = total;
  let terminado = false;

  if (numEl) numEl.textContent = String(rest);
  if (barEl) barEl.style.width = '0%';

  const timer = setInterval(function () {
    rest--;

    if (rest <= 0) {
      clearInterval(timer);
      if (terminado) return;
      terminado = true;

      if (numEl) numEl.textContent = '0';
      if (barEl) barEl.style.width = '100%';

      setTimeout(function () { location.href = construirDestino(); }, 350);
      return;
    }

    if (numEl) numEl.textContent = String(rest);
    if (barEl) barEl.style.width = ((total - rest) / total * 100) + '%';
  }, 1000);
})();