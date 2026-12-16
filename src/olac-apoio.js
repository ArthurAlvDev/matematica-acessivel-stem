/* Banner "ajude seguindo, salve nos favoritos, volte todo dia" para sites com CSP rígida.
   Mesmo texto do olac-gancho.js (repositório gerencia, scripts/intra-marketing), com o CSS em arquivo próprio.
   Uso: <div data-olac-apoio-leve></div> + olac-apoio.css + este arquivo com defer. Fechar esconde por 30 dias. */
(function () {
  'use strict';
  var el = document.querySelector('[data-olac-apoio-leve]');
  if (!el) return;
  var KEY = 'olac-apoio:ate';
  try { if (Number(localStorage.getItem(KEY)) > Date.now()) return; } catch (e) { /* sem armazenamento: mostra sempre */ }

  var REDES = [
    ['YouTube', 'https://www.youtube.com/@OlacDevBR', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4L15.8 12z"/></svg>'],
    ['Instagram', 'https://www.instagram.com/olacdevbr', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.8.1-1.1.1-1.5.2-1.7.3-.4.2-.7.3-.9.6-.3.3-.5.5-.6.9-.1.2-.2.6-.3 1.7-.1 1.3-.1 1.7-.1 4.8s0 3.5.1 4.8c.1 1.1.2 1.5.3 1.7.2.4.3.7.6.9.3.3.5.5.9.6.2.1.6.2 1.7.3 1.3.1 1.7.1 4.8.1s3.5 0 4.8-.1c1.1-.1 1.5-.2 1.7-.3.4-.2.7-.3.9-.6.3-.3.5-.5.6-.9.1-.2.2-.6.3-1.7.1-1.3.1-1.7.1-4.8s0-3.5-.1-4.8c-.1-1.1-.2-1.5-.3-1.7a2.4 2.4 0 0 0-.6-.9 2.4 2.4 0 0 0-.9-.6c-.2-.1-.6-.2-1.7-.3-1.3-.1-1.7-.1-4.8-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.2-2.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/></svg>'],
    ['TikTok', 'https://www.tiktok.com/@olacdevbr', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 6.7a5.6 5.6 0 0 1-3.3-1.1 5.7 5.7 0 0 1-2.1-2.9h-3.4v13.1a3 3 0 1 1-2.1-2.9V9.4a6.5 6.5 0 1 0 5.5 6.4V8.9a9 9 0 0 0 5.4 1.8V6.7z"/></svg>'],
    ['X', 'https://x.com/olacdevbr', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 1.2h3.7l-8.1 9.2L24 22.8h-7.5l-5.8-7.6-6.7 7.6H.3l8.7-9.9L0 1.2h7.7l5.3 6.9 5.9-6.9zm-1.3 19.4h2L6.5 3.3H4.4l13.2 17.3z"/></svg>'],
    ['GitHub', 'https://github.com/ArthurAlvDev', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.9-10.9A11.5 11.5 0 0 0 12 .5z"/></svg>'],
    ['LinkedIn', 'https://www.linkedin.com/in/arthur-alves-bb8b66238', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.2V9h3.4v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.7 0 4.4 2.4 4.4 5.6v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.4H3.5V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 1 .8 1.7 1.8 1.7h20.4c1 0 1.8-.7 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>']
  ];
  el.className = 'olac-apoio-leve';
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', 'Redes sociais do OlacDev');
  el.innerHTML =
    '<div class="olac-apoio-leve-txt"><p class="olac-apoio-leve-title">Aqui é tudo grátis. Ajude seguindo a gente!</p>' +
    '<p>Cada seguidor ajuda o OlacDev a continuar criando.</p></div>' +
    '<ul>' + REDES.map(function (r) {
      return '<li><a href="' + r[1] + '" target="_blank" rel="noopener noreferrer" aria-label="' + r[0] + ' (abre em outra aba)" title="' + r[0] + '">' + r[2] + '</a></li>';
    }).join('') + '</ul>' +
    '<div class="olac-apoio-leve-fav"><span>Salve nos favoritos e volte todo dia.</span>' +
    '<button type="button" data-como aria-expanded="false" aria-controls="olac-apoio-como">Como salvar</button>' +
    '<p id="olac-apoio-como" hidden>No computador: aperte Ctrl + D (no Mac: Cmd + D) e confirme. No celular: abra o menu do navegador e toque em "Adicionar aos favoritos" (no iPhone: Compartilhar, depois "Adicionar aos Favoritos").</p></div>' +
    '<button type="button" class="olac-apoio-leve-x" data-fechar aria-label="Fechar este aviso"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';

  var como = el.querySelector('[data-como]');
  como.addEventListener('click', function () {
    var p = document.getElementById('olac-apoio-como');
    p.hidden = !p.hidden;
    como.setAttribute('aria-expanded', String(!p.hidden));
  });
  el.querySelector('[data-fechar]').addEventListener('click', function () {
    try { localStorage.setItem(KEY, String(Date.now() + 30 * 24 * 60 * 60 * 1000)); } catch (e) { /* só fecha agora */ }
    el.hidden = true;
  });
})();
