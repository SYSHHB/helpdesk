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

  /* ---- Helpdesk and iPad Leasing: turn their sign-in page into the shared .ml-* sign-in ---- */
  var GREET = { ms: ["Selamat pagi", "Selamat tengah hari", "Selamat petang", "Selamat malam"], en: ["Good morning", "Good afternoon", "Good evening", "Good night"] };
  var MON = { ms: ["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"], en: ["January","February","March","April","May","June","July","August","September","October","November","December"] };
  var HM = ["Muharram","Safar","Rabiulawal","Rabiulakhir","Jamadilawal","Jamadilakhir","Rejab","Syaaban","Ramadan","Syawal","Zulkaedah","Zulhijjah"];
  function curLang(a) {
    var on = a.querySelector('.langsw button.on');
    if (on) return on.getAttribute("data-l") === "en" ? "en" : "ms";
    var lb = a.querySelector('[data-a="lang"]');
    if (lb) return /english/i.test(lb.textContent) ? "ms" : "en";
    return lang;
  }
  function hijri(d) {
    try {
      var parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(d);
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      return { d: o.day, m: HM[(parseInt(o.month, 10) || 1) - 1], y: String(o.relatedYear || o.year).replace(/\D/g, "") };
    } catch (e) { return { d: "", m: "", y: "" }; }
  }
  function tick() {
    var els = document.querySelectorAll("[data-mlclock]");
    if (!els.length) return;
    var t;
    try { t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Brunei" }).format(new Date()) + " BNT"; } catch (e) { t = new Date().toLocaleTimeString(); }
    for (var i = 0; i < els.length; i++) els[i].textContent = t;
  }
  function buildMl() {
    var auths = document.querySelectorAll(".auth:not([data-ml])");
    for (var i = 0; i < auths.length; i++) {
      var a = auths[i], card = a.querySelector(".auth-card");
      if (!card) continue;
      var L = curLang(a), now = new Date(), h = now.getHours();
      var img = a.querySelector(".brand img"), bt = a.querySelector(".brand .bt") || a.querySelector(".brand span:last-child");
      var tagEl = a.querySelector(".hero p.lead") || a.querySelector(".hero .hero-tag");
      var hj = hijri(now);
      var origBtns = a.querySelectorAll('.langsw button, [data-a="lang"]');
      var greet = GREET[L][h < 12 ? 0 : h < 15 ? 1 : h < 19 ? 2 : 3];
      var hero = document.createElement("div"); hero.className = "ml-hero";
      hero.innerHTML = '<header class="ml-top"><span class="ml-crest"><img alt="" src="' + (img ? img.getAttribute("src") : "") + '"></span><h1></h1></header>' +
        '<div class="ml-dates"><div class="ml-d"><b class="d1">' + now.getDate() + '</b><strong>' + MON[L][now.getMonth()] + " " + now.getFullYear() + '</strong><small>' + (L === "en" ? "Gregorian" : "Masihi") + '</small></div>' +
        '<div class="ml-d hj"><b class="d2">' + hj.d + '</b><strong>' + hj.m + " " + hj.y + 'H</strong><small>' + (L === "en" ? "Hijri" : "Hijrah") + '</small></div></div>' +
        '<div class="ml-row"><span class="ml-greet">' + greet + '</span><span class="ml-clock" data-mlclock></span></div><p class="ml-tag"></p>';
      hero.querySelector("h1").textContent = bt ? bt.textContent : document.title;
      if (tagEl) { var tc = tagEl.cloneNode(true); var brs = tc.querySelectorAll("br"); for (var q = 0; q < brs.length; q++) brs[q].replaceWith(document.createTextNode(" · ")); hero.querySelector(".ml-tag").textContent = tc.textContent; }
      var panel = document.createElement("div"); panel.className = "ml-panel";
      var seg = document.createElement("div"); seg.className = "ml-seg"; seg.setAttribute("role", "group");
      [["en", "English"], ["ms", "Bahasa Melayu"]].forEach(function (x) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = x[1]; b.setAttribute("aria-pressed", L === x[0] ? "true" : "false");
        b.addEventListener("click", function () {
          if (L === x[0]) return;
          for (var k = 0; k < origBtns.length; k++) {
            var ob = origBtns[k];
            if (ob.getAttribute("data-l") === x[0] || ob.getAttribute("data-a") === "lang") { ob.click(); break; }
          }
        });
        seg.appendChild(b);
      });
      panel.appendChild(seg);
      /* the old language button inside the iPad card is no longer needed */
      var oldLang = card.querySelector('[data-a="lang"]');
      if (oldLang) { var par = oldLang.closest("p") || oldLang; oldLang.style.display = "none"; if (par !== oldLang) par.style.display = "none"; }
      card.classList.add("ml-card");
      if (card.querySelector(".msbtn, [data-a=\"demologin\"]") && !card.querySelector(".ml-feat")) {
        var old = card.querySelector(".feat"); if (old) old.remove();
        var app = document.documentElement.getAttribute("data-app");
        var T = app === "ipad"
          ? { ms: ["Mohon peminjaman", "Jejaki permohonan", "Panduan penggunaan"], en: ["Request a loan", "Track your request", "Usage guidelines"] }
          : { ms: ["Hantar aduan", "Jejaki status", "Terima makluman"], en: ["Report a problem", "Track progress", "Get updates"] };
        var IC = ['<path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', '<path d="M5 12l4.5 4.5L19 7"/>'];
        if (true) IC = app === "ipad" ? ['<path d="M12 5v14M5 12h14"/>', '<path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/>', '<path d="M7 3h8l4 4v14H7zM14 3v5h5M10 13h6M10 17h6"/>'] : ['<path d="M12 5v14M5 12h14"/>', '<path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/>', '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"/>'];
        var f = document.createElement("div"); f.className = "ml-feat";
        for (var z = 0; z < 3; z++) f.insertAdjacentHTML("beforeend", '<div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + IC[z] + '</svg></i>' + T[L][z] + '</div>');
        card.appendChild(f);
        var sec = document.createElement("p"); sec.className = "ml-secure";
        sec.textContent = L === "en" ? "Sign in securely with your school Microsoft account" : "Log masuk selamat dengan akaun Microsoft sekolah anda";
        card.appendChild(sec);
      }
      panel.appendChild(card);
      a.setAttribute("data-ml", "1"); a.id = "gate";
      a.insertBefore(panel, a.firstChild); a.insertBefore(hero, a.firstChild);
    }
    tick();
  }
  setInterval(tick, 1000);

  /* ---- Helpdesk and iPad Leasing: same sidebar brand and top bar as the other sites ---- */
  function fixShell() {
    var app = document.documentElement.getAttribute("data-app");
    if (app !== "helpdesk" && app !== "ipad") return;
    var br = document.querySelector("nav.nav .brand:not([data-bf])");
    if (br) {
      br.setAttribute("data-bf", "1");
      var bt = br.querySelector(".bt");
      if (!bt) { bt = document.createElement("span"); bt.className = "bt"; br.appendChild(bt); }
      bt.innerHTML = "<b>SYSHHB IT</b><small>" + (app === "ipad" ? "iPad Leasing" : "Helpdesk") + "</small>";
    }
    if (app === "ipad") {
      var items = document.querySelectorAll("nav.nav>button>span:first-child:not(.u-ic)");
      for (var i = 0; i < items.length; i++) items[i].className = "u-ic";
    }
    var hd = document.querySelector(".pghd");
    if (hd && app === "ipad" && !hd.querySelector(".ph-clock")) {
      var c = document.createElement("div"); c.className = "ph-clock";
      c.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span data-mlclock></span>';
      hd.appendChild(c); tick();
    }
  }

  /* ---- Sign-in safety net: clear a stale "interaction in progress" flag and offer a reset if loading hangs ---- */
  (function () {
    function keys(st) { var r = []; try { for (var i = 0; i < st.length; i++) r.push(st.key(i)); } catch (e) {} return r; }
    function wipe(all) {
      [window.localStorage, window.sessionStorage].forEach(function (st) {
        keys(st).forEach(function (k) {
          if (/interaction\.status/i.test(k) || (all && /^msal\.|\.request\.(params|origin)|msal\.\d/i.test(k))) { try { st.removeItem(k); } catch (e) {} }
        });
      });
    }
    var h = location.hash || "";
    if (!/code=|state=|error=/.test(h)) wipe(false);
    function visible(e) {
      if (!e) return false;
      var c = getComputedStyle(e);
      return c.display !== "none" && c.visibility !== "hidden" && c.opacity !== "0";
    }
    setTimeout(function () {
      var el = document.getElementById("splash");
      var ld = document.getElementById("login");
      var stuck = (el && visible(el) && (!ld || ld.classList.contains("loading"))) || (ld && ld.classList.contains("loading") && visible(ld));
      if (!stuck) return;
      var box = document.createElement("div");
      box.style.cssText = "position:fixed;left:0;right:0;bottom:24px;z-index:2147483600;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0 16px;text-align:center;font:13px Arial,sans-serif;color:#555";
      box.innerHTML = '<span>' + (lang === "en" ? "Taking too long? Reset the sign-in and try again." : "Terlalu lama? Set semula log masuk dan cuba lagi.") + '</span><button type="button" style="font:700 14px Arial,sans-serif;padding:10px 18px;border-radius:8px;border:0;background:#1B7A3A;color:#fff;cursor:pointer">' + (lang === "en" ? "Reset and reload" : "Set semula dan muat semula") + '</button>';
      box.querySelector("button").onclick = function () { wipe(true); location.replace(location.pathname); };
      document.body.appendChild(box);
    }, 15000);
  })();

  /* ---- One loading screen for every site (Portal, Helpdesk, iPad Leasing get the same one the others use) ---- */
  (function () {
    var app = document.documentElement.getAttribute("data-app");
    var TITLES = { portal: "SYSHHB IT Portal", helpdesk: "SYSHHB IT Helpdesk", ipad: "SYSHHB IT iPad Leasing" };
    if (!TITLES[app]) return;
    var logo = "syshhb-crest.webp";
    var sp = document.createElement("div");
    sp.id = "uSplash"; sp.className = "u-splash"; sp.setAttribute("role", "status"); sp.setAttribute("aria-live", "polite");
    sp.innerHTML = '<div class="sp-in"><div class="sp-logo"><img alt="" src="' + logo + '"></div><h1 class="sp-title">' + TITLES[app] + '</h1><p class="sp-org">Yayasan Sultan Haji Hassanal Bolkiah</p><div class="sp-meter" role="progressbar"><i></i></div><p class="sp-txt">0%</p><p class="sp-sub">' + (lang === "en" ? "Thank you for your patience." : "Terima kasih kerana bersabar.") + '</p></div>';
    document.documentElement.appendChild(sp);
    var bar = sp.querySelector(".sp-meter i"), txt = sp.querySelector(".sp-txt"), pct = 0, t0 = Date.now(), done = false;
    function set(v) { pct = v; bar.style.width = v + "%"; txt.textContent = (lang === "en" ? "Loading… " : "Memuatkan… ") + Math.round(v) + "%"; }
    set(0);
    function ready() {
      if (document.readyState !== "complete") return false;
      if (app === "portal") return !!document.querySelector("main, .grid, .cards, #app *");
      if (app === "ipad") return !!document.querySelector(".auth") || (!!document.querySelector("#wrap") && !document.getElementById("meter"));
      return !!document.querySelector(".auth, #wrap, nav.nav, .shell");
    }
    var iv = setInterval(function () {
      if (done) return;
      var el = Date.now() - t0;
      if (pct < 92) set(Math.min(92, pct + (92 - pct) * 0.08 + 0.4));
      if ((el > 900 && ready()) || el > 12000) {
        done = true; clearInterval(iv); set(100);
        setTimeout(function () { sp.classList.add("u-out"); setTimeout(function () { sp.remove(); }, 400); }, 180);
      }
    }, 120);
  })();
  function enhance() {
    paintMeta();
    buildMl();
    fixShell();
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
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhance);
  else enhance();
  /* sign-in screens are sometimes built later by the site's own script */
  try {
    var pending = false;
    var mo = new MutationObserver(function () {
      if (pending) return; pending = true;
      setTimeout(function () { pending = false; enhance(); }, 60);
    });
    document.addEventListener("DOMContentLoaded", function () { mo.observe(document.body, { childList: true, subtree: true }); });
  } catch (e) {}
})();
