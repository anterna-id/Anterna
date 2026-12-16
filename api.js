const API_URL = 'https://script.google.com/macros/s/AKfycbyYe_bGG6L_89roD_fNWVNeGh-KbrsWOhfD5Pa6u2xJew2_iNBwSigxo8y7ZTe6rr_8Nw/exec';
(function () {
  var h = document.head;
  function add(tag, attrs) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    h.appendChild(e);
  }
  add('meta', { name: 'theme-color', content: '#7a1fd3' });
  add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  add('meta', { name: 'mobile-web-app-capable', content: 'yes' });
  add('meta', { name: 'apple-mobile-web-app-title', content: 'Anterna' });
  add('link', { rel: 'apple-touch-icon', href: '/icon-192.png' });
  add('link', { rel: 'icon', href: '/icon-192.png' });
  if (location.pathname === '/' || location.pathname === '/index.html')
    add('link', { rel: 'manifest', href: '/manifest.json' });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(function () {});

  function runner(ok, fail) {
    return new Proxy({}, {
      get: function (_, name) {
        if (name === 'withSuccessHandler') return function (f) { return runner(f, fail); };
        if (name === 'withFailureHandler') return function (f) { return runner(ok, f); };
        return function () {
          var args = Array.prototype.slice.call(arguments);
          if (name === 'getLogo') { if (ok) ok('/logo.png'); return; }
          fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ fn: name, args: args })
          })
            .then(function (r) { return r.json(); })
            .then(function (d) {
              if (d && d.__error) { if (fail) fail({ message: d.__error }); else console.error(d.__error); return; }
              if (ok) ok(d);
            })
            .catch(function () {
              if (fail) fail({ message: 'Koneksi gagal. Coba lagi.' });
            });
        };
      }
    });
  }
  window.google = { script: { run: runner(null, null) } };
})();
