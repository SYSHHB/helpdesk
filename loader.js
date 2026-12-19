/* SYSHHB IT Helpdesk: security and sign-in library loader.
   Runs after config.js. It (1) refuses to run inside another website, (2) limits the page to its own code,
   (3) loads the Microsoft sign-in library. The settings are in config.js. */
(function () {
  var c = window.HELPDESK_CONFIG || {};
  if (c.ALLOW_FRAMING !== true && window.top !== window.self) {
    window.__framed = 1;
    try { window.top.location = window.self.location; } catch (x) {}
    document.write('<style>html{display:none!important}</style>');
    return;
  }
  var POLICY = "default-src 'none'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://graph.microsoft.com https://login.microsoftonline.com https://*.sharepoint.com https://cdn.jsdelivr.net; frame-src https://login.microsoftonline.com; worker-src 'self'; manifest-src 'self'; base-uri 'self'; form-action 'self' https://login.microsoftonline.com; object-src 'none'";
  if (c.MSAL_LOCAL === true) POLICY = POLICY.replace(/\s*https:\/\/cdn\.jsdelivr\.net/g, "");
  if (c.CSP !== false) {
    var pm = document.createElement("meta");
    pm.httpEquiv = "Content-Security-Policy";
    pm.content = POLICY;
    document.head.insertBefore(pm, document.head.firstChild);
  }
  var local = c.MSAL_LOCAL === true;
  var sri = (!local && c.MSAL_SRI) ? String(c.MSAL_SRI).replace(/[^A-Za-z0-9+\/=_ -]/g, "") : "";
  document.write('<script src="' + (local ? 'msal-browser.min.js' : 'https://cdn.jsdelivr.net/npm/@azure/msal-browser@2.38.3/lib/msal-browser.min.js') + '"' + (sri ? ' integrity="' + sri + '" crossorigin="anonymous"' : '') + '><\/script>');
})();
