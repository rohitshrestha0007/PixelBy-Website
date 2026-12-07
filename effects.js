/* PIXELBY 3.0: glass reflections, liquid glass, headline reveals, count-up,
   stacking cards, horizontal gallery, quick search and pixel particles.
   Plain JavaScript, no libraries. Everything degrades gracefully. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;

  /* ---------- E. Liquid glass: only where the browser can refract the backdrop ---------- */
  const brands = (navigator.userAgentData && navigator.userAgentData.brands) || [];
  const chromium = brands.some((b) => /Chromium/i.test(b.brand));
  if (chromium && !reduced) root.classList.add('liquid');

  /* ---------- D. Reflection that follows the pointer ---------- */
  const followSel = '.card, .feature, .process-step, .hero-fact, .hero-bento > .hero-copy, .hero-bento > .hero-visual, .page-hero > .container, .service-intro, .cta-card, .acc-item, .builder-summary, .client-feature, .pkg-option';
  $$(followSel).forEach((el) => {
    if (el.closest('.flip-card')) return;
    el.classList.add('glass-follow');
    if (!finePointer) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* ---------- Headline reveal: split words, slide them up from a mask ---------- */
  const splitTargets = $$('.page-title, .section-head .h2, .cta-card .h2, .hscroll-head .h2');
  const splitWords = (el) => {
    if (el.classList.contains('is-split')) return;
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const wr = document.createElement('span'); wr.className = 'wr';
            const wi = document.createElement('span'); wi.className = 'wi'; wi.style.setProperty('--wi', i++); wi.textContent = part;
            wr.appendChild(wi); frag.appendChild(wr);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) walk(child);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.wr', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
    el.classList.add('is-split');
  };
  if (!reduced && 'IntersectionObserver' in window) {
    const hio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); hio.unobserve(en.target); } });
    }, { threshold: 0.2, rootMargin: '0px 0px -5% 0px' });
    splitTargets.forEach((el) => { splitWords(el); hio.observe(el); });
    // Re-play the title animation each time a page is opened
    window.addEventListener('pb:view', () => {
      const v = $$('[data-page]').find((x) => !x.hidden);
      const t = v && $('.page-title', v);
      if (t) { t.classList.remove('in'); void t.offsetWidth; requestAnimationFrame(() => t.classList.add('in')); }
    });
  }

  /* ---------- Count-up for hero facts and other prices ---------- */
  const countEls = [...$$('.hero-fact .fact-value'), ...$$('.price-num').filter((n) => !n.closest('.pkg-card'))];
  if (!reduced && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        const textNode = [...en.target.childNodes].find((n) => n.nodeType === 3 && /\d/.test(n.textContent));
        if (!textNode) return;
        const original = textNode.textContent;
        const m = original.match(/\d[\d,]*/);
        const target = Number(m[0].replace(/,/g, ''));
        const useComma = m[0].includes(',');
        const start = performance.now();
        const dur = 1200;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const val = Math.round(target * (1 - (1 - p) ** 4));
          textNode.textContent = original.replace(m[0], useComma ? val.toLocaleString('en-US') : String(val));
          if (p < 1) requestAnimationFrame(tick); else textNode.textContent = original;
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    countEls.forEach((el) => cio.observe(el));
  }

  /* ---------- Stacking service cards ---------- */
  const stack = $('.stack-wrap');
  if (stack) {
    const cards = $$(':scope > .service-detail', stack);
    cards.forEach((c, i) => c.style.setProperty('--si', i));
    const stackMQ = window.matchMedia('(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)');
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!stackMQ.matches || stack.closest('[data-page]').hidden) return;
      cards.forEach((c, i) => {
        const grid = $('.service-detail-grid', c);
        const next = cards[i + 1];
        let p = 0;
        if (next) {
          const a = c.getBoundingClientRect();
          const b = next.getBoundingClientRect();
          p = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
        }
        grid.style.setProperty('--shrink', (1 - p * 0.06).toFixed(3));
        grid.style.setProperty('--dim', (1 - p * 0.45).toFixed(3));
      });
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('pb:view', update);
  }

  /* ---------- Horizontal pinned gallery ---------- */
  const hs = $('[data-hscroll]');
  if (hs) {
    const track = $('.hscroll-track', hs);
    const bar = $('.hs-progress span', hs);
    const pinMQ = window.matchMedia('(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
    let distance = 0;
    const layout = () => {
      if (pinMQ.matches) {
        hs.classList.add('is-pinned');
        distance = Math.max(0, track.scrollWidth - window.innerWidth);
        hs.style.height = `${window.innerHeight + distance}px`;
      } else {
        hs.classList.remove('is-pinned');
        hs.style.height = '';
        track.style.removeProperty('--hx');
      }
      onScroll();
    };
    const onScroll = () => {
      if (!hs.classList.contains('is-pinned')) {
        const max = track.scrollWidth - track.clientWidth;
        if (bar) bar.parentElement.style.setProperty('--hp', max > 0 ? (track.scrollLeft / max).toFixed(3) : 0);
        return;
      }
      const r = hs.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, hs.offsetHeight - window.innerHeight)));
      track.style.setProperty('--hx', `${(-p * distance).toFixed(1)}px`);
      if (bar) bar.parentElement.style.setProperty('--hp', p.toFixed(3));
    };
    let raf = 0;
    window.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(onScroll); }, { passive: true });
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', layout);
    window.addEventListener('pb:view', () => requestAnimationFrame(layout));
    $$('img', track).forEach((img) => img.addEventListener('load', layout, { once: true }));
    pinMQ.addEventListener('change', layout);
    layout();
  }

  /* ---------- Quick search (Ctrl + K) ---------- */
  const dlg = $('[data-cmdk]');
  if (dlg && typeof dlg.showModal === 'function') {
    const input = $('[data-cmdk-input]', dlg);
    const list = $('[data-cmdk-list]', dlg);
    const icon = (d) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const ICON = {
      page: icon('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'),
      section: icon('<path d="M4 6h16M4 12h16M4 18h10"/>'),
      article: icon('<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5"/>'),
      action: icon('<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>'),
    };
    const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
    const items = [];
    const views = $$('[data-page]');
    views.forEach((v) => {
      const page = v.dataset.page;
      if (page === 'notfound') return;
      const title = page === 'home' ? 'Home' : clean((v.dataset.title || page).split('|')[0].split(':')[0]);
      const isArticle = page.startsWith('insights--');
      items.push({ group: isArticle ? 'Articles' : 'Pages', title, sub: clean(v.dataset.desc).slice(0, 90), href: `#${page}`, kind: isArticle ? 'article' : 'page', keys: clean(v.dataset.desc) });
      if (isArticle) return;
      $$(`[id^="${page}-"]`, v).forEach((sec) => {
        const h = $('h2, h3', sec);
        if (!h || !/SECTION|ARTICLE/.test(sec.tagName)) return;
        const anchor = sec.id.slice(page.length + 1);
        items.push({ group: 'Sections', title: clean(h.textContent), sub: `On ${title}`, href: `#${page}/${anchor}`, kind: 'section', keys: clean(sec.textContent).slice(0, 400) });
      });
    });
    const email = ($('a[href^="mailto:"]') || {}).href;
    const ig = ($('a[href*="instagram.com"]') || {}).href;
    const tt = ($('a[href*="tiktok.com"]') || {}).href;
    if (email) items.push({ group: 'Actions', title: 'Email PIXELBY', sub: email.replace('mailto:', '').split('?')[0], href: email.split('?')[0], kind: 'action', keys: 'contact mail email start project' });
    items.push({ group: 'Actions', title: 'Copy email address', sub: 'Copies the address to your clipboard', action: 'copy', kind: 'action', keys: 'copy email contact' });
    if (ig) items.push({ group: 'Actions', title: 'Message us on Instagram', sub: '@pixe1by', href: ig, external: true, kind: 'action', keys: 'instagram dm social' });
    if (tt) items.push({ group: 'Actions', title: 'Follow us on TikTok', sub: '@pixelby_', href: tt, external: true, kind: 'action', keys: 'tiktok social video' });

    let shown = [];
    let active = 0;
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const render = () => {
      const q = input.value.toLowerCase().trim();
      const words = q.split(/\s+/).filter(Boolean);
      shown = items.filter((it) => {
        const hay = `${it.title} ${it.sub} ${it.keys} ${it.group}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      }).sort((a, b) => {
        if (!q) return 0;
        const at = a.title.toLowerCase().includes(q) ? 0 : 1;
        const bt = b.title.toLowerCase().includes(q) ? 0 : 1;
        return at - bt;
      });
      if (!q) shown = shown.filter((it) => it.group !== 'Sections').slice(0, 14);
      else shown = shown.slice(0, 30);
      active = 0;
      if (!shown.length) { list.innerHTML = `<li class="cmdk-empty" role="presentation">No results for "${esc(input.value)}". Try "packages", "video" or "contact".</li>`; input.removeAttribute('aria-activedescendant'); return; }
      let html = ''; let lastGroup = '';
      shown.forEach((it, i) => {
        if (it.group !== lastGroup && !q) { html += `<li class="cmdk-group" role="presentation">${it.group}</li>`; lastGroup = it.group; }
        html += `<li class="cmdk-item" role="option" id="cmdk-opt-${i}" data-i="${i}" aria-selected="${i === 0}"><span class="cmdk-ico">${ICON[it.kind]}</span><span class="cmdk-text"><span class="cmdk-title">${esc(it.title)}</span><span class="cmdk-sub">${esc(it.sub || '')}</span></span><span class="cmdk-enter" aria-hidden="true">Enter</span></li>`;
      });
      list.innerHTML = html;
      input.setAttribute('aria-activedescendant', 'cmdk-opt-0');
    };
    const setActive = (i) => {
      if (!shown.length) return;
      active = (i + shown.length) % shown.length;
      $$('.cmdk-item', list).forEach((el) => el.setAttribute('aria-selected', String(Number(el.dataset.i) === active)));
      const el = $(`#cmdk-opt-${active}`, list);
      if (el) { el.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', el.id); }
    };
    let lastFocus = null;
    const open = () => {
      if (dlg.open) return;
      lastFocus = document.activeElement;
      input.value = ''; render(); dlg.showModal(); input.focus();
    };
    const close = () => { if (dlg.open) dlg.close(); };
    dlg.addEventListener('close', () => { if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); });
    const choose = (i) => {
      const it = shown[i];
      if (!it) return;
      close();
      if (it.action === 'copy') { const b = $('[data-copy]'); if (b) b.click(); else if (email && navigator.clipboard) navigator.clipboard.writeText(email.replace('mailto:', '')); return; }
      if (it.external) { window.open(it.href, '_blank', 'noopener'); return; }
      if (it.href.startsWith('mailto:')) { location.href = it.href; return; }
      if (location.hash === it.href) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = it.href;
    };
    input.addEventListener('input', render);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    list.addEventListener('click', (e) => { const it = e.target.closest('.cmdk-item'); if (it) choose(Number(it.dataset.i)); });
    list.addEventListener('pointermove', (e) => { const it = e.target.closest('.cmdk-item'); if (it && Number(it.dataset.i) !== active) setActive(Number(it.dataset.i)); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    $$('[data-cmdk-open]').forEach((b) => b.addEventListener('click', open));
    $$('[data-cmdk-close]').forEach((b) => b.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || '')) || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? close() : open(); }
      else if (e.key === '/' && !typing && !dlg.open) { e.preventDefault(); open(); }
    });
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    $$('.cmdk-btn kbd').forEach((k) => { k.textContent = isMac ? '⌘ K' : 'Ctrl K'; });
  }

  /* ---------- Pixel particles near the cursor ---------- */
  if (finePointer && !reduced && 'animate' in Element.prototype) {
    const colours = ['#7625E8', '#A66AFF', '#FFFFFF', '#C026D3'];
    let last = 0; let alive = 0;
    const zones = '.hero, .cta-card, .page-hero, .hscroll';
    document.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - last < 45 || alive > 26) return;
      if (!e.target.closest || !e.target.closest(zones)) return;
      last = now; alive++;
      const px = document.createElement('i');
      const size = 4 + Math.round(Math.random() * 4);
      px.className = 'pb-pixel';
      px.setAttribute('aria-hidden', 'true');
      px.style.width = px.style.height = `${size}px`;
      px.style.background = colours[Math.floor(Math.random() * colours.length)];
      document.body.appendChild(px);
      const x = e.clientX + (Math.random() * 24 - 12);
      const y = e.clientY + (Math.random() * 24 - 12);
      const dx = Math.random() * 40 - 20;
      const dy = 20 + Math.random() * 30;
      const a = px.animate([
        { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.9 },
        { transform: `translate(${x + dx}px, ${y + dy}px) scale(.3)`, opacity: 0 },
      ], { duration: 700 + Math.random() * 400, easing: 'cubic-bezier(.16,1,.3,1)' });
      a.onfinish = () => { px.remove(); alive--; };
    }, { passive: true });
  }
})();
