document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

document.addEventListener('DOMContentLoaded', function () {
  var q = document.getElementById('hub-q');
  if (!q) return;
  var chips = document.querySelectorAll('.chip');
  var village = 'all';
  function apply() {
    var term = q.value.trim().toLowerCase();
    var any = false;
    document.querySelectorAll('.hub-cat').forEach(function (cat) {
      var shown = 0;
      cat.querySelectorAll('li').forEach(function (li) {
        var v = li.getAttribute('data-village');
        var ok = (village === 'all' || v === 'all' || v === village) && (!term || li.getAttribute('data-text').indexOf(term) !== -1);
        li.hidden = !ok;
        if (ok) shown++;
      });
      cat.hidden = shown === 0;
      if (shown) any = true;
    });
    document.getElementById('hub-none').hidden = any;
  }
  q.addEventListener('input', apply);
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      c.classList.add('on'); c.setAttribute('aria-pressed', 'true');
      village = c.getAttribute('data-v');
      apply();
    });
  });
});


document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = Object.fromEntries(new FormData(form).entries());
    button.disabled = true;
    button.textContent = 'Sending…';
    status.className = 'form-status';
    status.textContent = '';
    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) {
        if (j.ok) {
          form.reset();
          status.className = 'form-status ok';
          status.textContent = 'Message sent. Thank you, I will reply soon.';
        } else {
          status.className = 'form-status err';
          status.textContent = j.error || 'Your message could not be sent. Please email chris@christophereccles.co.uk instead.';
        }
      })
      .catch(function () {
        status.className = 'form-status err';
        status.textContent = 'Your message could not be sent. Please email chris@christophereccles.co.uk instead.';
      })
      .finally(function () { button.disabled = false; button.textContent = 'Send message'; });
  });
});
