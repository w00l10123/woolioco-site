/* Motion: headline rises word by word, images open as they enter, wide images drift, numbers count up.
   Plays once. Off when the visitor's device asks for less motion. */
{
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const head = document.querySelector('header.w');
  if (head) addEventListener('scroll', () => head.classList.toggle('line', scrollY > 8), { passive: true });
  if (!calm) {
    root.classList.add('mo');

    const h1 = document.querySelector('h1');
    h1.innerHTML = h1.textContent.trim().split(/\s+/)
      .map((w, i) => `<span class="wd"><span style="--i:${i}">${w}</span></span>`).join(' ');

    const count = el => {
      const { to, dec = 0, pre = '', suf = '' } = el.dataset, end = +to, final = el.textContent, t0 = performance.now();
      const step = t => {
        const k = Math.min(1, (t - t0) / 1600), v = end * (1 - (1 - k) ** 4);
        el.textContent = k < 1 ? pre + v.toLocaleString('en-US', { minimumFractionDigits: +dec, maximumFractionDigits: +dec }) + suf : final;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const seen = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('on'); seen.unobserve(e.target);
      if (e.target.dataset.to) count(e.target);
    }), { rootMargin: '0px 0px -8% 0px' });

    const below = el => el.getBoundingClientRect().top > innerHeight * .92;
    document.querySelectorAll('main h2,main section p:not(details p),main li,main dl>div,main details,.contact>*').forEach(el => {
      if (!below(el) || el.closest('.trio li') && el.tagName !== 'LI') return;
      const row = [...el.parentElement.children].filter(c => c.tagName === el.tagName);
      if (row.length > 1) el.style.setProperty('--d', Math.min(row.indexOf(el), 5) * 90 + 'ms');
      el.classList.add('in'); seen.observe(el);
    });
    document.querySelectorAll('.ph').forEach(el => { if (below(el)) { el.classList.add('open'); seen.observe(el); } });
    document.querySelectorAll('[data-to]').forEach(el => seen.observe(el));

    const drift = [...document.querySelectorAll('.ph.drift')]; let busy = false;
    const move = () => {
      busy = false;
      for (const el of drift) {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue;
        const k = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
        el.firstElementChild.style.translate = `0 ${(k * -4).toFixed(2)}%`;
      }
    };
    if (drift.length) { move(); addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(move); } }, { passive: true }); }
  }
}
