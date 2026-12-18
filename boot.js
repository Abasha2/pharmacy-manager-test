// Loader. One stable address: the newest version number comes from version.json (never cached), so no ?v= is ever
// needed in the link. An open page checks again every 5 minutes and when it comes back to the front.
// v25: it reloads itself only for a HIGHER version number, and only when nothing would be lost (app.js answers that
// through window.PM_IDLE: no typed text, no ticked lines, no request on its way). With no answer from version.json at
// start it keeps trying instead of loading an old fixed version.
(function () {
  var loaded = null, tries = 0;
  function ver() {
    return fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) { var v = String(j.v); if (!/^\d{1,6}$/.test(v)) throw new Error('bad version'); return v; });
  }
  function note(msg) { var b = document.getElementById('offline'); if (!b) return; b.textContent = msg; b.classList.toggle('hidden', !msg); b.classList.toggle('bad', !!msg); }
  function load(v) {
    loaded = v; note('');
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'app.css?v=' + v; document.head.appendChild(css);
    var files = ['config.js', 'labels.js', 'app.js'], i = 0;
    (function next() { if (i >= files.length) return; var s = document.createElement('script'); s.src = files[i++] + '?v=' + v; s.onload = next; document.body.appendChild(s); })();
  }
  function start() {
    ver().then(load, function () {
      tries++; if (tries > 1) note('No connection. Trying again… / مفيش اتصال. بحاول تاني…');
      setTimeout(start, Math.min(15000, 2000 * tries));
    });
  }
  start();
  var later = null;
  function check() {
    if (!loaded || document.hidden) return;
    ver().then(function (v) {
      if (!(Number(v) > Number(loaded))) return;
      var idle = true; try { if (typeof window.PM_IDLE === 'function') idle = !!window.PM_IDLE(); } catch (e) { idle = true; }
      if (idle) { location.reload(); return; }
      clearTimeout(later); later = setTimeout(check, 60000);     // he is in the middle of something: look again in a minute
    }, function () {});
  }
  setInterval(check, 300000); document.addEventListener('visibilitychange', check);
})();
