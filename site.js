// Small replacement for Webflow's script: phone menu, scroll-in header, contact form.
document.querySelectorAll('.navbar').forEach(function (bar) {
  var btn = bar.querySelector('.menu-button'), nav = bar.querySelector('.nav-menu');
  if (!btn || !nav) return;
  function set(open) { nav.toggleAttribute('data-nav-menu-open', open); btn.classList.toggle('w--open', open); }
  btn.addEventListener('click', function () { set(!nav.hasAttribute('data-nav-menu-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
});
var fixed = document.querySelector('.fixed-wrapper');
if (fixed) addEventListener('scroll', function () {
  fixed.classList.toggle('show', scrollY / (document.documentElement.scrollHeight - innerHeight) > 0.18);
}, { passive: true });
document.querySelectorAll('form').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var body = Array.from(f.querySelectorAll('input:not([type=submit]),textarea')).map(function (i) { return i.placeholder + ': ' + i.value; }).join('\n');
    location.href = 'mailto:will@wooliodistribution.com?subject=Website%20inquiry&body=' + encodeURIComponent(body);
  });
});
