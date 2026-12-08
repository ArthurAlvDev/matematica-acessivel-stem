/* Botões de compartilhar (OlacDev). Sem script de terceiros: links públicos de cada rede, o menu de
   compartilhar do aparelho (por onde dá para mandar ao Instagram, que não tem link de compartilhar na web)
   e copiar link. Uso: <div id="olac-share" data-title="..."></div> + este arquivo. O link é o canonical da página
   (ou data-url, se houver). */
(function () {
  'use strict';
  function init() {
    var box = document.getElementById('olac-share');
    if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    var lang = (document.documentElement.lang || 'pt').slice(0, 2).toLowerCase();
    var T = {
      pt: ['Compartilhar', 'Instagram e outros apps…', 'Copiar link', 'Link copiado!', 'Copie o link:'],
      en: ['Share', 'Instagram and other apps…', 'Copy link', 'Link copied!', 'Copy the link:'],
      es: ['Compartir', 'Instagram y otras apps…', 'Copiar enlace', '¡Enlace copiado!', 'Copia el enlace:'],
    }[lang] || null;
    if (!T) T = ['Compartilhar', 'Instagram e outros apps…', 'Copiar link', 'Link copiado!', 'Copie o link:'];
    var canon = document.querySelector('link[rel="canonical"]');
    var url = box.getAttribute('data-url') || (canon && canon.href) || location.href.split('#')[0].split('?')[0];
    var title = box.getAttribute('data-title') || document.title;
    var u = encodeURIComponent(url), t = encodeURIComponent(title);
    var links = [
      ['WhatsApp', 'https://wa.me/?text=' + t + '%20' + u],
      ['Telegram', 'https://t.me/share/url?url=' + u + '&text=' + t],
      ['X', 'https://x.com/intent/post?url=' + u + '&text=' + t],
      ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
      ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u],
      ['E-mail', 'mailto:?subject=' + t + '&body=' + u],
    ];
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', T[0]);
    box.classList.add('olac-share');
    var label = document.createElement('strong');
    label.textContent = T[0];
    box.appendChild(label);
    if (typeof navigator.share === 'function') {
      var n = document.createElement('button');
      n.type = 'button';
      n.textContent = T[1];
      n.addEventListener('click', function () { navigator.share({ title: title, url: url }).catch(function () {}); });
      box.appendChild(n);
    }
    links.forEach(function (l) {
      var a = document.createElement('a');
      a.href = l[1];
      a.textContent = l[0];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      box.appendChild(a);
    });
    var c = document.createElement('button');
    c.type = 'button';
    c.textContent = T[2];
    c.setAttribute('aria-live', 'polite');
    c.addEventListener('click', function () {
      var ok = function () { c.textContent = T[3]; setTimeout(function () { c.textContent = T[2]; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, function () { window.prompt(T[4], url); });
      else window.prompt(T[4], url);
    });
    box.appendChild(c);
  }
  function start() {
    init();
    // Sites com seletor de idioma trocam o lang do <html>: refaz os rótulos no idioma novo.
    if (window.MutationObserver) new MutationObserver(init).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
