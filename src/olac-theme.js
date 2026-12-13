/* Tema claro, escuro ou automático (igual ao aparelho), no mesmo modelo do Cognireflex.
   Carregar no <head>, sem defer, para aplicar o tema antes do primeiro desenho:
     <script src="/olac-theme.js" data-key="app_theme"></script>
   O seletor aparece em cada elemento com o atributo data-olac-theme (ou em OlacTheme.mount(el)).
   Sem escolha salva, fica no automático. O <html> recebe data-theme="light" ou "dark" (o tema em uso)
   e data-theme-pref="auto", "light" ou "dark" (a escolha). Ao mudar, dispara o evento "olac-theme" na window. */
(function () {
  var s = document.currentScript;
  var KEY = (s && s.getAttribute("data-key")) || "olac_theme";
  var root = document.documentElement;
  var NAMES = { auto: "Auto", light: "Claro", dark: "Escuro" };
  var TITLES = { auto: "Automático: igual ao aparelho", light: "Tema claro", dark: "Tema escuro" };

  function pref() {
    var p = null;
    try { p = localStorage.getItem(KEY); } catch (e) {}
    return p === "light" || p === "dark" ? p : "auto";
  }
  function systemDark() {
    try { return window.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return false; }
  }
  function apply() {
    var p = pref();
    var t = p === "auto" ? (systemDark() ? "dark" : "light") : p;
    var changed = root.getAttribute("data-theme") !== t;
    root.setAttribute("data-theme", t);
    root.setAttribute("data-theme-pref", p);
    root.style.colorScheme = t;
    var pickers = document.querySelectorAll(".olac-theme button[data-v]");
    for (var i = 0; i < pickers.length; i++) {
      var on = pickers[i].getAttribute("data-v") === p;
      pickers[i].setAttribute("aria-checked", on ? "true" : "false");
      pickers[i].tabIndex = on ? 0 : -1;
    }
    if (changed) {
      try { window.dispatchEvent(new CustomEvent("olac-theme", { detail: { theme: t, pref: p } })); } catch (e) {}
    }
  }
  function set(p) {
    try {
      if (p === "light" || p === "dark") localStorage.setItem(KEY, p);
      else localStorage.removeItem(KEY);
    } catch (e) {}
    apply();
  }
  function css() {
    if (document.getElementById("olac-theme-css")) return;
    var st = document.createElement("style");
    st.id = "olac-theme-css";
    st.textContent =
      ".olac-theme{display:inline-flex;align-items:center;gap:8px;font:inherit;font-size:.85rem;color:inherit}" +
      ".olac-theme-label{opacity:.8}" +
      ".olac-theme-seg{display:inline-flex;border:1px solid currentColor;border-radius:10px;padding:2px;gap:2px}" +
      ".olac-theme-seg button{font:inherit;font-size:inherit;color:inherit;background:none;border:0;border-radius:8px;padding:5px 10px;min-height:32px;cursor:pointer;opacity:.75}" +
      ".olac-theme-seg button[aria-checked=true]{opacity:1;font-weight:700;background:rgba(127,127,127,.22)}" +
      ".olac-theme-seg button:focus-visible{outline:2px solid currentColor;outline-offset:1px}";
    (document.head || root).appendChild(st);
  }
  function mount(el) {
    if (!el || el.getAttribute("data-olac-theme-ready")) return;
    el.setAttribute("data-olac-theme-ready", "1");
    css();
    var wrap = document.createElement("div");
    wrap.className = "olac-theme";
    var lab = document.createElement("span");
    lab.className = "olac-theme-label";
    lab.textContent = "Tema";
    lab.id = "olac-theme-l" + Math.random().toString(36).slice(2, 7);
    var seg = document.createElement("div");
    seg.className = "olac-theme-seg";
    seg.setAttribute("role", "radiogroup");
    seg.setAttribute("aria-labelledby", lab.id);
    ["auto", "light", "dark"].forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.setAttribute("data-v", v);
      b.title = TITLES[v];
      b.textContent = NAMES[v];
      b.addEventListener("click", function () { set(v); });
      b.addEventListener("keydown", function (e) {
        var order = ["auto", "light", "dark"], i = order.indexOf(v), n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = order[(i + 1) % 3];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = order[(i + 2) % 3];
        if (n) { e.preventDefault(); set(n); var nb = seg.querySelector('[data-v="' + n + '"]'); if (nb) nb.focus(); }
      });
      seg.appendChild(b);
    });
    wrap.appendChild(lab);
    wrap.appendChild(seg);
    el.appendChild(wrap);
    apply();
  }
  function mountAll() {
    var els = document.querySelectorAll("[data-olac-theme]");
    for (var i = 0; i < els.length; i++) mount(els[i]);
  }

  apply();
  try {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (pref() === "auto") apply();
    });
  } catch (e) {}
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll();
  window.OlacTheme = { get: pref, set: set, mount: mount, mountAll: mountAll };
})();
