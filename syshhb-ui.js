/* SYSHHB UI  v1  -  shared helper for every SYSHHB website.
   What it does:
   1. Remembers the dark / light mode and the language (BM / EN) once for ALL SYSHHB sites.
      (A small cookie on the parent domain, so choosing dark mode in one site also applies in the others.)
   2. Puts the chosen mode on <html data-theme="..."> before the page paints (no white flash).
   3. Adds a language switch and a dark-mode button on the sign-in screen if the site does not have one.
   It holds no personal data: only the two words "light/dark" and "ms/en".
   Load it in <head> BEFORE every other script:  <script src="syshhb-ui.js"></script>
   Set <html data-app="portal|helpdesk|ipad|inventory|map|purchase|docs"> so it knows the site's own storage names. */
(function () {
  "use strict";
  var root = document.documentElement;
  var APPS = {
    /* app        theme key        language key    language values */
    portal:    { t: "theme",        l: "lang" },
    helpdesk:  { t: "hd.theme",     l: "hd.lang" },
    ipad:      { t: "ipad-theme",   l: "ipad-lang" },
    inventory: { t: "syshhb_theme", l: "syshhb_lang" },
    map:       { t: "syshhb_theme", l: "syshhb_lang" },
    purchase:  { t: "apt-theme",    l: "apt-lang" },
    docs:      { t: "syshhb-theme", l: "syshhb-lang" }
  };
  var app = APPS[root.getAttribute("data-app")] || null;
  var COOKIE = "syshhb_prefs";
  var CFG = window.SYSHHB_UI || {};

  function cookieDomain() {
    if (CFG.cookieDomain) return CFG.cookieDomain;
    var h = location.hostname;
    var m = /(^|\.)(syayasan\.edu\.bn)$/i.exec(h);
    return m ? ".syayasan.edu.bn" : "";
  }
  function readCookie() {
    var out = {};
    try {
      var m = document.cookie.match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([^;]*)"));
      if (m) decodeURIComponent(m[1]).split("&").forEach(function (p) {
        var kv = p.split("="); if (kv[0]) out[kv[0]] = kv[1];
      });
    } catch (e) {}
    return out;
  }
  function writeCookie(p) {
    try {
      var s = "theme=" + (p.theme || "") + "&lang=" + (p.lang || "");
      var d = cookieDomain();
      document.cookie = COOKIE + "=" + encodeURIComponent(s) + "; Max-Age=31536000; Path=/; SameSite=Lax" +
        (d ? "; Domain=" + d : "") + (location.protocol === "https:" ? "; Secure" : "");
    } catch (e) {}
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var rawSet = null;
  try { rawSet = Storage.prototype.setItem; } catch (e) {}
  function lsSet(k, v) { try { (rawSet || localStorage.setItem).call(localStorage, k, v); } catch (e) {} }

  var prefs = readCookie();
  function sysDark() { try { return matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return false; } }
  function clean(v, a, b) { return v === a || v === b ? v : null; }

  /* ---- start values: cookie first, then this site's own saved value, then the device setting ---- */
  var theme = clean(prefs.theme, "light", "dark") || (app && clean(lsGet(app.t), "light", "dark")) || (sysDark() ? "dark" : "light");
  var lang  = clean(prefs.lang, "ms", "en")       || (app && clean(lsGet(app.l), "ms", "en"))       || "ms";

  root.setAttribute("data-theme", theme);
  root.setAttribute("data-dark", theme === "dark" ? "1" : "0");
  if (!root.getAttribute("lang") || /^(en|ms)/i.test(root.getAttribute("lang"))) root.setAttribute("lang", lang);
  if (app) { lsSet(app.t, theme); lsSet(app.l, lang); }
  writeCookie({ theme: theme, lang: lang });

  /* ---- keep the cookie in step when the site itself changes theme or language ---- */
  if (app && rawSet) {
    Storage.prototype.setItem = function (k, v) {
      rawSet.apply(this, arguments);
      try {
        if (this === window.localStorage) {
          if (k === app.t && clean(v, "light", "dark")) { theme = v; root.setAttribute("data-dark", v === "dark" ? "1" : "0"); writeCookie({ theme: theme, lang: lang }); }
          else if (k === app.l && clean(v, "ms", "en")) { lang = v; root.setAttribute("lang", v); writeCookie({ theme: theme, lang: lang }); }
        }
      } catch (e) {}
    };
  }
  /* sites that set data-theme directly (without saving) are caught here */
  try {
    new MutationObserver(function () {
      var t = clean(root.getAttribute("data-theme"), "light", "dark");
      if (t && t !== theme) {
        theme = t; root.setAttribute("data-dark", t === "dark" ? "1" : "0");
        if (app) lsSet(app.t, t);
        writeCookie({ theme: theme, lang: lang });
      }
    }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  } catch (e) {}

  var meta = null;
  function paintMeta() {
    try {
      meta = meta || document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", theme === "dark" ? "#0D1210" : "#FFFFFF");
    } catch (e) {}
  }

  /* ---- public helpers ---- */
  window.SYSHHB_UI_PREFS = {
    theme: function () { return theme; },
    lang: function () { return lang; },
    setTheme: function (t) {
      if (!clean(t, "light", "dark")) return;
      theme = t; root.setAttribute("data-theme", t);
      if (app) lsSet(app.t, t);
      writeCookie({ theme: theme, lang: lang }); paintMeta();
    }
  };

  /* ---- sign-in screen: make sure it has a language switch and a theme button ---- */
  var SUN = '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>';
  var MOON = '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 14.5A8.5 8.5 0 0 1 9.5 3a.5.5 0 0 0-.6-.6A10 10 0 1 0 21.6 15.1a.5.5 0 0 0-.6-.6z"/></svg>';

  function addThemeButton(host) {
    if (!host || host.querySelector(".u-theme")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "u-theme";
    b.setAttribute("aria-label", lang === "en" ? "Dark mode" : "Mod gelap");
    b.title = b.getAttribute("aria-label");
    b.innerHTML = MOON + SUN;
    b.addEventListener("click", function () {
      window.SYSHHB_UI_PREFS.setTheme(theme === "dark" ? "light" : "dark");
    });
    var wrap = document.createElement("span");
    wrap.className = "u-ctl"; wrap.appendChild(b);
    host.insertBefore(wrap, host.firstChild);
  }
  function enhance() {
    paintMeta();
    var segs = document.querySelectorAll(".ml-panel");
    for (var i = 0; i < segs.length; i++) {
      var p = segs[i];
      if (document.querySelector(".u-theme")) continue;
      var seg = p.querySelector(".ml-seg");
      /* put the theme button on the same row as the language switch */
      var row = document.createElement("div");
      row.style.cssText = "display:flex;justify-content:flex-end;align-items:center;gap:8px";
      if (seg) { p.insertBefore(row, seg); row.appendChild(seg); } else { p.insertBefore(row, p.firstChild); }
      addThemeButton(row);
    }
    /* Helpdesk and iPad Leasing sign-in card */
    var cards = document.querySelectorAll(".auth-card");
    for (var j = 0; j < cards.length; j++) {
      var c = cards[j];
      if (document.querySelector(".u-theme")) continue;
      var r2 = document.createElement("div");
      r2.style.cssText = "display:flex;justify-content:flex-end;align-items:center;gap:8px;margin:-8px 0 8px";
      c.insertBefore(r2, c.firstChild);
      addThemeButton(r2);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhance);
  else enhance();
  /* sign-in screens are sometimes built later by the site's own script */
  try {
    var n = 0;
    var mo = new MutationObserver(function () { if (++n > 400) { mo.disconnect(); return; } enhance(); });
    document.addEventListener("DOMContentLoaded", function () { mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); }, 15000); });
  } catch (e) {}
})();
