/* PIXELBY page router: shows one page at a time from the #hash, with smooth page transitions */
(() => {
  'use strict';
  const views = new Map([...document.querySelectorAll('[data-page]')].map((v) => [v.dataset.page, v]));
  const curtain = document.querySelector('[data-pixel-transition]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desc = document.querySelector('meta[name="description"]');
  let current = 'home';
  const parse = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return { page: 'home' };
    const [page, anchor] = h.split('/');
    if (views.has(page)) return { page, anchor };
    if (document.getElementById(h)) return null; // plain in-page anchor, like #main
    return { page: 'notfound' };
  };
  function swap(r) {
    const view = views.get(r.page);
    views.forEach((v, k) => { v.hidden = k !== r.page; });
    current = r.page;
    document.title = view.dataset.title;
    if (desc) desc.setAttribute('content', view.dataset.desc);
    document.querySelectorAll('.nav-link, .mobile-nav-list a').forEach((a) => {
      const k = (a.getAttribute('href') || '').slice(1).split('/')[0];
      if (k === r.page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const target = r.anchor && document.getElementById(r.page + '-' + r.anchor);
    if (target) { target.scrollIntoView({ behavior: 'instant', block: 'start' }); return; }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const h1 = view.querySelector('h1');
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  }
  function go(animate) {
    const r = parse();
    if (!r) return;
    const done = () => window.dispatchEvent(new Event('pb:view'));
    if (animate && !reduce && r.page !== current && document.startViewTransition) {
      document.documentElement.classList.add('vt-active');
      const end = () => { document.documentElement.classList.remove('vt-active'); done(); };
      document.startViewTransition(() => { swap(r); }).finished.then(end, end);
    } else if (animate && !reduce && curtain && r.page !== current) {
      curtain.classList.add('is-leaving');
      setTimeout(() => { swap(r); curtain.classList.remove('is-leaving'); done(); }, 380);
    } else { swap(r); done(); }
  }
  window.addEventListener('hashchange', () => go(true));
  go(false);
})();
