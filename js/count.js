/* Counts opens and downloads of free resources: one number per day, nothing about the visitor.
   The totals are on /admin. If counting fails, the page carries on as normal. */
(function () {
  var API = 'https://gnxgefgjsgtqgclyvblh.supabase.co/functions/v1/site-counter/hit';
  var opened = document.currentScript.getAttribute('data-open');
  function saved(store, key, value) {
    try {
      if (value === undefined) return store().getItem(key);
      store().setItem(key, value);
    } catch (e) { return null; }
  }
  function local() { return localStorage; }
  function session() { return sessionStorage; }

  function add(item, kind) {
    if (saved(local, 'site-admin')) return; // Chris's own visits, once signed in on this device
    fetch(API, {
      method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ item: item, kind: kind })
    }).catch(function () {});
  }

  // Refreshing the page or coming back in the same tab counts as one open
  if (opened && !saved(session, 'open-' + opened)) {
    saved(session, 'open-' + opened, '1');
    add(opened, 'open');
  }
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[data-count]');
    if (link) add(link.getAttribute('data-count'), 'download');
  });
})();
