/* SYSHHB IT Helpdesk: first thing that runs.
   1. Adds the styles (from styles.js) and the font to the page.
   2. Draws the loading screen at once, so the person never sees a blank page
      while the bigger app.js is still downloading. app.js takes over from here. */
(function () {
  var head = document.head;

  /* The styles go in first, as the first <style> on the page (the report download in app.js copies it). */
  var st = document.createElement("style");
  st.id = "app-style";
  st.textContent = window.SYSHHB_CSS || "";
  head.appendChild(st);

  /* Fonts, then the shared, login and loading-screen styles, in this order. */
  var sheets = [
    "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Public+Sans:wght@400;500;600;700&display=swap",
    "syshhb-shared.css?v=2",
    "syshhb-login.css?v=1",
    "syshhb-splash.css?v=1"
  ];
  sheets.forEach(function (href) {
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    head.appendChild(l);
  });

  /* Loading screen */
  var LOGO = window.SYSHHB_LOGO || "";
  var root = document.getElementById("root");
  if (!root) return;
  root.dataset.mode = "splash";
  root.innerHTML = '<main class="splash" role="status" aria-live="polite"><div class="sp2"><div class="sp-orbit"><svg class="sp-arc" viewBox="0 0 200 200" aria-hidden="true"><circle class="rb" cx="100" cy="100" r="98"/><circle class="rf" cx="100" cy="100" r="98" pathLength="100"/></svg><img class="sp-emblem" src="' + LOGO + '" alt=""></div><h1 class="sp-title">SYSHHB IT Helpdesk System</h1><p class="sp-sub">Yayasan Sultan Haji Hassanal Bolkiah</p><div class="sp-meter" aria-hidden="true"><i></i></div><p class="sp-load"><span>Loading…</span> <b class="sp-pct" translate="no"></b></p><p class="sp-wait">Thank you for your patience.</p></div></main>';

  /* The number under the bar follows the real width of the bar. app.js runs the same count once it starts. */
  var timer = setInterval(function () {
    var f = document.querySelector(".sp-meter i"), b = document.querySelector(".sp-meter"), l = document.querySelector(".sp-pct");
    if (!f || !b) { clearInterval(timer); return; }
    var p = Math.max(1, Math.min(99, Math.round(f.getBoundingClientRect().width / b.getBoundingClientRect().width * 100)));
    if (l) l.textContent = p + "%";
  }, 60);
})();
