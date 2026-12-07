/* PIXELBY main script: navigation, reveals, accordion, portfolio filters,
   contact form, lightbox and the 3D logo loader. No dependencies. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header scroll state ---------- */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = $('[data-nav-toggle]');
  const menu = $('[data-mobile-menu]');
  const closeBtn = $('[data-nav-close]');
  let lastFocus = null;

  function openMenu() {
    lastFocus = document.activeElement;
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    closeBtn.focus();
    document.addEventListener('keydown', menuKeys);
  }
  function closeMenu() {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    document.removeEventListener('keydown', menuKeys);
    setTimeout(() => { menu.hidden = true; }, reducedMotion ? 0 : 250);
    (lastFocus || toggle).focus();
  }
  function menuKeys(e) {
    if (e.key === 'Escape') return closeMenu();
    if (e.key !== 'Tab') return;
    const focusables = $$('a[href], button:not([disabled])', menu);
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  if (toggle && menu) {
    toggle.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    $$('a', menu).forEach((a) => a.addEventListener('click', () => closeMenu()));
    window.matchMedia('(min-width: 1180px)').addEventListener('change', (e) => { if (e.matches && !menu.hidden) closeMenu(); });
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = el.parentElement ? $$(':scope > .reveal', el.parentElement) : [];
        const index = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Accordion (FAQ) ---------- */
  $$('[data-accordion]').forEach((acc) => {
    const triggers = $$('.acc-trigger', acc);
    const setOpen = (btn, open) => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const item = btn.closest('.acc-item');
      btn.setAttribute('aria-expanded', String(open));
      item.classList.toggle('is-open', open);
      if (reducedMotion) { panel.hidden = !open; return; }
      if (open) {
        panel.hidden = false;
        const h = panel.scrollHeight;
        panel.style.height = '0px';
        requestAnimationFrame(() => { panel.style.height = h + 'px'; });
      } else {
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(() => { panel.style.height = '0px'; });
      }
      panel.addEventListener('transitionend', function done() {
        panel.removeEventListener('transitionend', done);
        if (btn.getAttribute('aria-expanded') === 'false') panel.hidden = true;
        panel.style.height = '';
      });
    };
    triggers.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const willOpen = btn.getAttribute('aria-expanded') !== 'true';
        triggers.forEach((other) => { if (other !== btn && other.getAttribute('aria-expanded') === 'true') setOpen(other, false); });
        setOpen(btn, willOpen);
      });
      btn.addEventListener('keydown', (e) => {
        const map = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: triggers.length - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        triggers[(map[e.key] + triggers.length) % triggers.length].focus();
      });
    });
  });

  /* ---------- Portfolio filters ---------- */
  const bar = $('[data-filter-bar]');
  if (bar) {
    const buttons = $$('[data-filter]', bar);
    const cards = $$('[data-filter-grid] .project-card');
    const status = $('[data-filter-status]');
    const empty = $('[data-filter-empty]');
    const apply = (cat, updateUrl = true) => {
      let shown = 0;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
      cards.forEach((card) => {
        const match = cat === 'all' || card.dataset.categories.split(' ').includes(cat);
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('is-entering');
        if (match) {
          shown++;
          card.classList.add('is-visible');
          if (!reducedMotion) { void card.offsetWidth; card.classList.add('is-entering'); }
        }
      });
      const label = buttons.find((b) => b.dataset.filter === cat)?.textContent.trim() || 'All';
      status.textContent = cat === 'all' ? `Showing all ${shown} designs` : `Showing ${shown} ${shown === 1 ? 'design' : 'designs'} in ${label}`;
      empty.hidden = shown > 0;
      if (false) { try { history.replaceState(null, '', cat === 'all' ? location.pathname : `${location.pathname}#${cat}`); } catch {} }
    };
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter)));
    const fromHash = () => {
      const cat = location.hash.slice(1);
      if (cat && buttons.some((b) => b.dataset.filter === cat)) apply(cat, false);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
  }

  /* ---------- Lightbox ---------- */
  const dialog = $('[data-lightbox-dialog]');
  if (dialog && typeof dialog.showModal === 'function') {
    const img = $('[data-lightbox-img]', dialog);
    const cap = $('[data-lightbox-caption]', dialog);
    $$('[data-lightbox]').forEach((btn) => btn.addEventListener('click', () => {
      img.src = btn.dataset.lightbox;
      img.alt = btn.querySelector('img')?.alt || '';
      cap.textContent = btn.dataset.caption || '';
      dialog.showModal();
    }));
    $('[data-lightbox-close]', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  }

  /* ---------- Contact form ---------- */
  const form = $('[data-contact-form]');
  if (form) {
    const statusBox = $('[data-form-status]', form);
    const submit = $('[data-submit]', form);
    const params = new URLSearchParams(location.search);
    const service = params.get('service');
    if (service && form.service.querySelector(`option[value="${CSS.escape(service)}"]`)) form.service.value = service;

    const rules = {
      'f-name': (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
      'f-email': (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address, for example name@example.com.'),
      'f-phone': (v) => (!v.trim() || /^[+\d][\d\s()-]{6,}$/.test(v.trim()) ? '' : 'Please enter a valid phone number or leave this field empty.'),
      'f-service': (v) => (v ? '' : 'Please choose the service you need.'),
      'f-details': (v) => (v.trim().length >= 20 ? '' : 'Please tell us a little more about your project (at least 20 characters).'),
      'f-consent': (_, el) => (el.checked ? '' : 'Please confirm that we may use your details to reply.'),
    };
    const validateField = (el) => {
      const rule = rules[el.id];
      if (!rule) return true;
      const msg = rule(el.value, el);
      const err = $(`[data-error-for="${el.id}"]`, form);
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    };
    Object.keys(rules).forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener('blur', () => { if (el.value || el.type === 'checkbox') validateField(el); });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validateField(el); });
      el.addEventListener('change', () => { if (el.getAttribute('aria-invalid') === 'true') validateField(el); });
    });

    const showStatus = (type, html) => {
      statusBox.innerHTML = `<div class="msg ${type}">${html}</div>`;
      statusBox.focus();
    };
    const setLoading = (on) => {
      submit.disabled = on;
      submit.classList.toggle('is-loading', on);
      submit.setAttribute('aria-busy', String(on));
      $('.btn-label', submit).textContent = on ? 'Sending...' : 'Send message';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusBox.innerHTML = '';
      const invalid = Object.keys(rules).map((id) => document.getElementById(id)).filter((el) => !validateField(el));
      if (invalid.length) {
        invalid[0].focus();
        showStatus('error', `<p>Please fix ${invalid.length === 1 ? 'the highlighted field' : `the ${invalid.length} highlighted fields`} and try again.</p>`);
        invalid[0].focus();
        return;
      }
      if (form._gotcha && form._gotcha.value) return; // spam bot
      if (form.dataset.configured !== 'true') {
        showStatus('error', '<p><strong>This form is not connected yet.</strong> The website owner still needs to add a form service (see README). Please contact us by email or WhatsApp for now.</p>');
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (res.ok) {
          form.reset();
          Object.keys(rules).forEach((id) => document.getElementById(id).removeAttribute('aria-invalid'));
          showStatus('success', '<p><strong>Thank you!</strong> Your message has been sent. We will get back to you soon.</p>');
        } else {
          let detail = '';
          try { const data = await res.json(); detail = (data.errors || []).map((x) => x.message).join(' '); } catch {}
          throw new Error(detail || `Server responded with ${res.status}`);
        }
      } catch (err) {
        showStatus('error', `<p><strong>Sorry, your message could not be sent.</strong> Please check your connection and try again, or contact us by email or WhatsApp.</p>${err.message ? `<p class="small">Details: ${String(err.message).replace(/</g, '&lt;')}</p>` : ''}`);
      } finally {
        setLoading(false);
      }
    });
  }

  /* ---------- Motion layer ---------- */
  const fine = window.matchMedia('(pointer: fine)').matches;

  // Scroll progress bar
  const bar2 = $('[data-scroll-progress]');
  if (bar2) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar2.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // Pixel page transition when leaving to another page of this site
  const curtain = $('[data-pixel-transition]');
  if (curtain && !reducedMotion) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return; // same-page anchor
      e.preventDefault();
      curtain.classList.add('is-leaving');
      setTimeout(() => { location.href = url.href; }, 420);
    });
    window.addEventListener('pageshow', (e) => { if (e.persisted) curtain.classList.remove('is-leaving'); });
  }

  if (!reducedMotion) {
    // Scramble "Our Design." with pixel glyphs, then settle
    const glyphs = '#%&*+=<>/\\_[]{}0123456789';
    $$('[data-scramble]').forEach((el, n) => {
      const final = el.textContent;
      let frame = 0;
      const total = 22 + n * 6;
      setTimeout(function tick() {
        frame++;
        el.textContent = final.split('').map((ch, i) => (i < (frame / total) * final.length || ch === ' ' ? ch : glyphs[(Math.random() * glyphs.length) | 0])).join('');
        if (frame < total) requestAnimationFrame(tick); else el.textContent = final;
      }, (document.documentElement.classList.contains('intro') ? 1700 : 380) + n * 120);
    });

    if (fine) {
      // Magnetic buttons
      $$('.btn-primary, .wa-float, .logo-hint').forEach((btn) => {
        btn.classList.add('magnetic');
        btn.addEventListener('pointermove', (e) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.25;
          const y = (e.clientY - r.top - r.height / 2) * 0.35;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
      });

      // 3D tilt + spotlight on cards
      $$('.card:not(.contact-form-wrap):not(.cta-card), .project-card, .pkg-card, .pkg-option').forEach((card) => {
        card.classList.add('tilt');
        let raf = 0;
        card.addEventListener('pointermove', (e) => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            card.classList.add('is-tilting');
            card.style.setProperty('--ry', `${(px - 0.5) * 8}deg`);
            card.style.setProperty('--rx', `${(0.5 - py) * 8}deg`);
            card.style.setProperty('--mx', `${px * 100}%`);
            card.style.setProperty('--my', `${py * 100}%`);
          });
        });
        card.addEventListener('pointerleave', () => {
          cancelAnimationFrame(raf);
          card.classList.remove('is-tilting');
          ['--rx', '--ry', '--mx', '--my'].forEach((v) => card.style.removeProperty(v));
        });
      });

      // Hero background parallax
      const lines = $('.hero-grid-lines');
      const field = $('.hero-bg .pixel-field');
      if (lines) {
        window.addEventListener('pointermove', (e) => {
          const x = (e.clientX / window.innerWidth - 0.5) * -24;
          const y = (e.clientY / window.innerHeight - 0.5) * -24;
          lines.style.setProperty('--px', `${x}px`);
          lines.style.setProperty('--py', `${y}px`);
          if (field) field.style.translate = `${-x * 0.8}px ${-y * 0.8}px`;
        }, { passive: true });
      }
    }
  }

  /* ---------- Logo motif: lens back-to-top with the mascot ---------- */
  const lens = $('[data-lens-top]');
  if (lens) {
    const ring = $('[data-lens-ring]', lens);
    const C = 2 * Math.PI * 29;
    let tick = false;
    const upd = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      ring.style.strokeDashoffset = String(C * (1 - p));
      lens.classList.toggle('is-shown', window.scrollY > 500);
      tick = false;
    };
    window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
    lens.addEventListener('click', () => {
      lens.classList.remove('is-spinning'); void lens.offsetWidth; lens.classList.add('is-spinning');
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      const target = $('#main');
      if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    });
  }

  /* ---------- Logo motif: camera viewfinder cursor + pixel sparks ---------- */
  if (fine && !reducedMotion) {
    const vf = document.createElement('div');
    vf.className = 'viewfinder';
    vf.setAttribute('aria-hidden', 'true');
    vf.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span class="vf-dot"></span><span class="vf-label">REC</span>';
    document.body.appendChild(vf);
    const label = $('.vf-label', vf);
    const INTERACTIVE = 'a, button, [data-logo3d], summary, select, input, textarea, [role="button"]';
    const cur = { x: -100, y: -100, w: 34, h: 34 };
    const goal = { x: -100, y: -100, w: 34, h: 34 };
    const mouse = { x: -100, y: -100 };
    let target = null;
    let running = false;

    const labelFor = (el) => {
      if (el.matches('[data-logo3d]')) return 'DRAG';
      if (el.matches('[data-lightbox]')) return 'VIEW';
      if (el.matches('a[target="_blank"]')) return 'OPEN';
      return 'FOCUS';
    };
    const loop = () => {
      if (target && document.contains(target)) {
        const r = target.getBoundingClientRect();
        const pad = 6;
        goal.x = r.left - pad; goal.y = r.top - pad; goal.w = r.width + pad * 2; goal.h = r.height + pad * 2;
      } else {
        goal.x = mouse.x - 17; goal.y = mouse.y - 17; goal.w = 34; goal.h = 34;
      }
      const k = target ? 0.22 : 0.35;
      cur.x += (goal.x - cur.x) * k; cur.y += (goal.y - cur.y) * k;
      cur.w += (goal.w - cur.w) * k; cur.h += (goal.h - cur.h) * k;
      vf.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      vf.style.width = `${cur.w}px`;
      vf.style.height = `${cur.h}px`;
      const settled = Math.abs(goal.x - cur.x) + Math.abs(goal.y - cur.y) + Math.abs(goal.w - cur.w) < 0.5;
      if (settled && !target) { running = false; return; }
      requestAnimationFrame(loop);
    };
    const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX; mouse.y = e.clientY;
      vf.classList.add('is-on');
      const el = e.target.closest ? e.target.closest(INTERACTIVE) : null;
      // Large areas (like the 3D stage) keep a small viewfinder that follows the cursor
      const big = el && el.getBoundingClientRect().width * el.getBoundingClientRect().height > 160000;
      const next = el && !big ? el : null;
      if (next !== target) {
        target = next;
        vf.classList.toggle('is-locked', !!target);
      }
      label.textContent = el ? labelFor(el) : 'REC';
      kick();
    }, { passive: true });
    document.addEventListener('pointerleave', () => vf.classList.remove('is-on'));
    window.addEventListener('blur', () => vf.classList.remove('is-on'));
    document.addEventListener('pointerdown', () => vf.classList.add('is-pressed'));
    document.addEventListener('pointerup', () => vf.classList.remove('is-pressed'));
    window.addEventListener('scroll', kick, { passive: true });

    // Pixel sparks in the logo's colors on every click
    const colors = ['#7625E8', '#A66AFF', '#FFFFFF'];
    document.addEventListener('click', (e) => {
      if (!e.clientX && !e.clientY) return;
      for (let i = 0; i < 9; i++) {
        const sp = document.createElement('span');
        sp.className = 'pixel-spark';
        const size = 5 + Math.random() * 6;
        sp.style.cssText = `left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px;width:${size}px;height:${size}px;background:${colors[i % 3]}`;
        document.body.appendChild(sp);
        const a = (i / 9) * Math.PI * 2 + Math.random() * 0.5;
        const d = 30 + Math.random() * 40;
        sp.animate(
          [{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 14}px) scale(.3)`, opacity: 0 }],
          { duration: 550 + Math.random() * 250, easing: 'cubic-bezier(.2,.8,.3,1)' }
        ).onfinish = () => sp.remove();
      }
    });
  }

  // "Drag to rotate, click to spin" button under the 3D logo
  $$('[data-spin-logo]').forEach((b) => b.addEventListener('click', () => window.dispatchEvent(new Event('pixelby:spin'))));

  /* ---------- Team flip cards ---------- */
  $$('[data-flip]').forEach((card) => {
    const front = $('.flip-front', card);
    const back = $('.flip-back', card);
    const openBtn = $('.flip-btn', card);
    const inner = $('.flip-inner', card);
    const setFlipped = (on, moveFocus) => {
      card.classList.toggle('is-flipped', on);
      back.inert = !on;
      front.inert = on;
      openBtn.setAttribute('aria-expanded', String(on));
      if (moveFocus) (on ? $('a, .flip-back-btn', back) : openBtn).focus({ preventScroll: true });
    };
    $$('[data-flip-toggle]', card).forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      setFlipped(!card.classList.contains('is-flipped'), true);
    }));
    // Tap anywhere on the card face to flip (links and buttons keep working)
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      if (fine && !reducedMotion && e.pointerType === 'mouse') return; // mouse users flip by hovering
      setFlipped(!card.classList.contains('is-flipped'), false);
    });
    card.addEventListener('keydown', (e) => { if (e.key === 'Escape' && card.classList.contains('is-flipped')) setFlipped(false, true); });
    if (fine && !reducedMotion) {
      // Hover flips the card; moving the mouse tilts it in 3D
      card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') setFlipped(true, false); });
      card.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        setFlipped(false, false);
        inner.style.removeProperty('--peek'); inner.style.removeProperty('--tiltx');
      });
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        inner.style.setProperty('--peek', `${px * 14}deg`);
        inner.style.setProperty('--tiltx', `${-py * 10}deg`);
        $$('.flip-face', card).forEach((f) => { f.style.setProperty('--mx', `${(px + 0.5) * 100}%`); f.style.setProperty('--my', `${(py + 0.5) * 100}%`); });
      });
    }
  });

  /* ---------- Package builder ---------- */
  const builder = $('[data-builder]');
  if (builder) {
    const rows = $$('.builder-row', builder);
    const list = $('[data-summary-list]', builder);
    const totalEl = $('[data-total]', builder);
    const quotedEl = $('[data-quoted]', builder);
    const hintEl = $('[data-hint]', builder);
    const emailBtn = $('[data-builder-email]', builder);
    const statusEl = $('[data-builder-status]', builder);
    const email = builder.dataset.email;
    const fmt = (n) => Math.round(n).toLocaleString('en-IN');
    let shownTotal = 0;
    let totalRaf = 0;
    const fallbackHref = emailBtn.getAttribute('href');

    const animateTotal = (to) => {
      cancelAnimationFrame(totalRaf);
      const from = shownTotal;
      if (reducedMotion) { shownTotal = to; totalEl.textContent = fmt(to); return; }
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 450);
        shownTotal = from + (to - from) * (1 - (1 - p) ** 3);
        totalEl.textContent = fmt(shownTotal);
        if (p < 1) totalRaf = requestAnimationFrame(step);
      };
      totalRaf = requestAnimationFrame(step);
      totalEl.parentElement.classList.remove('bump'); void totalEl.offsetWidth; totalEl.parentElement.classList.add('bump');
    };

    const read = () => rows.map((r) => {
      const input = $('.step-input', r);
      const max = Number(input.max) || 99;
      let q = Math.max(0, Math.min(max, Math.round(Number(input.value) || 0)));
      input.value = q;
      return { id: r.dataset.item, name: r.dataset.name, unit: r.dataset.unit, price: r.dataset.price ? Number(r.dataset.price) : null, q, row: r };
    });

    const summaryText = (items, total) => {
      const lines = items.filter((i) => i.q > 0).map((i) => `- ${i.name}: ${i.q} ${i.unit}${i.q === 1 ? '' : 's'}${i.price ? ` (NPR ${fmt(i.price * i.q)})` : ' (priced in quote)'}`);
      return `PIXELBY custom package\n\n${lines.join('\n')}\n\nEstimated total: NPR ${fmt(total)}${items.some((i) => i.q > 0 && !i.price) ? ' + quoted items' : ''}`;
    };

    const update = () => {
      const items = read();
      const chosen = items.filter((i) => i.q > 0);
      const total = chosen.reduce((sum, i) => sum + (i.price || 0) * i.q, 0);
      items.forEach((i) => i.row.classList.toggle('is-active', i.q > 0));
      list.innerHTML = chosen.length
        ? chosen.map((i) => `<li><span>${i.q} &times; ${i.name}</span><span>${i.price ? 'NPR ' + fmt(i.price * i.q) : 'Quote'}</span></li>`).join('')
        : '<li class="summary-empty">Add items to build your package.</li>';
      animateTotal(total);
      quotedEl.hidden = !chosen.some((i) => !i.price);

      // Point to a ready-made package when it covers the selection
      const q = Object.fromEntries(items.map((i) => [i.id, i.q]));
      const others = q['reel-edit'] + q.motion + q.video + q['video-actor'];
      let hint = '';
      if (q.posts >= 12 && q.posts <= 15 && !q.tiktok && !others) hint = 'Tip: the Graphics Design Package covers 12 to 15 posts for NPR 4,499 per month.';
      else if (q.posts <= 15 && q.tiktok <= 20 && q.video <= 8 && (q.tiktok || q.video) && !q['reel-edit'] && !q.motion && !q['video-actor']) hint = 'Tip: the Content Growth Package includes 15 posts, 7 to 8 Meta reels and 15 to 20+ TikTok videos for NPR 24,999 per month.';
      hintEl.textContent = hint;
      hintEl.hidden = !hint;

      const text = summaryText(items, total);
      builder.dataset.summary = text;
      emailBtn.href = chosen.length
        ? `mailto:${email}?subject=${encodeURIComponent('Custom package enquiry')}&body=${encodeURIComponent(text + '\n\nName:\nCompany:\nPhone:\n')}`
        : fallbackHref;
    };

    rows.forEach((r) => {
      const input = $('.step-input', r);
      $$('[data-step]', r).forEach((b) => b.addEventListener('click', () => {
        input.value = Math.max(0, (Number(input.value) || 0) + Number(b.dataset.step));
        input.classList.remove('bump'); void input.offsetWidth; input.classList.add('bump');
        update();
      }));
      input.addEventListener('input', update);
      input.addEventListener('change', update);
    });
    $('[data-builder-reset]', builder).addEventListener('click', () => { rows.forEach((r) => { $('.step-input', r).value = 0; }); update(); statusEl.textContent = 'Package cleared.'; });
    emailBtn.addEventListener('click', (e) => {
      if (!read().some((i) => i.q > 0)) { e.preventDefault(); statusEl.textContent = 'Add at least one item first.'; }
    });
    $('[data-builder-copy]', builder).addEventListener('click', async () => {
      if (!read().some((i) => i.q > 0)) { statusEl.textContent = 'Add at least one item first.'; return; }
      const text = builder.dataset.summary + `\n\nSend to: ${email}`;
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch {
        try { const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); ok = document.execCommand('copy'); t.remove(); } catch {}
      }
      statusEl.textContent = ok ? `Copied. Paste it into an email to ${email} or an Instagram message.` : `Copy did not work here. Email us at ${email}.`;
    });
    update();
  }

  /* ---------- Package cards: price count-up ---------- */
  const prices = $$('.pkg-card .price-num');
  if (prices.length && !reducedMotion && 'IntersectionObserver' in window) {
    const pio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        pio.unobserve(en.target);
        const el = en.target;
        const final = el.textContent;
        const target = Number(final.replace(/,/g, ''));
        const start = performance.now();
        const dur = 1100;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          el.textContent = Math.round(target * (1 - (1 - p) ** 4)).toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(tick); else el.textContent = final;
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    prices.forEach((el) => pio.observe(el));
  }

  /* ---------- Copy email button ---------- */
  $$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    const label = $('[data-copy-label]', btn);
    const status = $('[data-copy-status]');
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      try {
        const t = document.createElement('textarea');
        t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select(); ok = document.execCommand('copy'); t.remove();
      } catch {}
    }
    if (label) { label.textContent = ok ? 'Copied!' : 'Copy email address'; setTimeout(() => { label.textContent = 'Copy email address'; }, 2200); }
    if (status) status.textContent = ok ? `${text} copied to your clipboard.` : `Copy did not work here. Our email is ${text}.`;
  }));

  /* ---------- 3D logo loader ---------- */
  const stage = $('[data-logo3d]');
  if (stage) {
    const fallback = $('.logo-fallback', stage);
    const webgl = (() => {
      try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
    })();
    const saveData = navigator.connection && navigator.connection.saveData;
    if (!reducedMotion && webgl && !saveData) {
      const load = () => {
        const s = document.createElement('script');
        s.src = 'js/logo3d.js';
        s.onerror = () => stage.classList.remove('is-3d');
        document.head.appendChild(s);
      };
      if (document.readyState === 'complete') setTimeout(load, 50);
      else window.addEventListener('load', () => setTimeout(load, 50), { once: true });
    } else if (!reducedMotion && fallback && window.matchMedia('(pointer: fine)').matches) {
      // No WebGL: simple CSS tilt on the original image
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        fallback.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
      });
      stage.addEventListener('pointerleave', () => { fallback.style.transform = ''; });
    }
  }
})();
