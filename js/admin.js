/* The numbers on /admin. They are only sent to someone signed in with the CPD admin password. */
(function () {
  var API = 'https://gnxgefgjsgtqgclyvblh.supabase.co/functions/v1/';
  var KEY = 'site-admin-pass';
  var ITEM = 'ai-for-teachers';
  function mine(row) { return row.item === ITEM; }
  function el(id) { return document.getElementById(id); }

  function showLogin(message) {
    sessionStorage.removeItem(KEY);
    el('stats').hidden = el('signout').hidden = true;
    el('login').hidden = false;
    el('problem').textContent = message || '';
  }
  function niceDay(day) {
    return new Date(day + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  async function load() {
    var response, data;
    try {
      response = await fetch(API + 'site-counter/stats', { headers: { 'x-admin-pass': sessionStorage.getItem(KEY) }, cache: 'no-store' });
      data = await response.json();
    } catch (e) { return showLogin('Couldn’t reach the counter. Please try again.'); }
    if (response.status === 401) return showLogin('Please sign in again.');
    if (!response.ok) return showLogin(data.error);

    var days = {}, since = '';
    el('download').textContent = el('open').textContent = '0';
    data.totals.filter(mine).forEach(function (row) {
      el(row.kind).textContent = Number(row.total).toLocaleString('en-GB');
      if (!since || row.since < since) since = row.since;
    });
    data.days.filter(mine).forEach(function (row) { (days[row.day] = days[row.day] || {})[row.kind] = row.n; });
    el('since').textContent = since ? 'Counting since ' + niceDay(since) + '.' : 'Nothing counted yet.';
    el('days').replaceChildren.apply(el('days'), Object.keys(days).slice(0, 30).map(function (day) {
      var tr = document.createElement('tr');
      [niceDay(day), days[day].download || 0, days[day].open || 0].forEach(function (text) {
        tr.appendChild(document.createElement('td')).textContent = text;
      });
      return tr;
    }));
    el('table').hidden = !since;
    el('login').hidden = true;
    el('stats').hidden = el('signout').hidden = false;
    localStorage.setItem('site-admin', '1'); // stops this device being counted
  }

  el('login').onsubmit = async function (event) {
    event.preventDefault();
    el('problem').textContent = '';
    try {
      var response = await fetch(API + 'cpd-api/admin/login', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password: el('password').value })
      });
      var data = await response.json();
      if (!response.ok) { el('problem').textContent = data.error; return; }
      sessionStorage.setItem(KEY, data.pass);
      el('password').value = '';
      load();
    } catch (e) { el('problem').textContent = 'Couldn’t reach the server. Please try again.'; }
  };
  el('refresh').onclick = load;
  el('signout').onclick = function () { showLogin(); };
  if (sessionStorage.getItem(KEY)) load(); else showLogin();
})();
