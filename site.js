// Warehouse video: pause button, and no autoplay for visitors who ask for less motion.
(function () {
  var film = document.getElementById('film'), toggle = document.getElementById('film-toggle');
  function label() { toggle.textContent = film.paused ? 'Play video' : 'Pause video'; }
  film.addEventListener('play', label);
  film.addEventListener('pause', label);
  toggle.addEventListener('click', function () { film.paused ? film.play() : film.pause(); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { film.removeAttribute('autoplay'); film.pause(); }
  label();
})();

// Contact form: posts to data-endpoint when set, otherwise opens the visitor's email app.
(function () {
  var form = document.getElementById('contact-form'), status = document.getElementById('form-status');
  var endpoint = form.dataset.endpoint, to = form.dataset.email;
  if (endpoint) status.textContent = '';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (!endpoint) {
      var lines = [];
      data.forEach(function (v, k) { if (v) lines.push(k + ': ' + v); });
      var subject = 'Website inquiry' + (data.get('Brand') ? ' from ' + data.get('Brand') : '');
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\r\n'));
      status.textContent = 'If your email app did not open, write to ' + to + '.';
      return;
    }
    var button = form.querySelector('button');
    button.disabled = true;
    status.textContent = 'Sending...';
    fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); status.textContent = 'Thanks. We got your message and will be in touch.'; })
      .catch(function () { status.textContent = 'That did not send. Please email ' + to + '.'; })
      .then(function () { button.disabled = false; });
  });
})();
