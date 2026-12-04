/* =========================================================
   Base compartida: scroll suave, barra, revelados, utilidades
   ========================================================= */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const animate = hasGsap && !reduce;

  root.classList.add('js');
  if (!animate) root.classList.add('no-anim');

  function splitChars(el) {
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    // Las letras de una misma palabra van juntas, para que nunca se corte a la mitad
    text.split(' ').forEach((word, wi, all) => {
      const w = document.createElement('span');
      w.className = 'char-word';
      w.setAttribute('aria-hidden', 'true');
      [...word].forEach((ch) => {
        const wrap = document.createElement('span');
        wrap.className = 'char-wrap';
        const c = document.createElement('span');
        c.className = 'char';
        c.textContent = ch;
        wrap.appendChild(c);
        w.appendChild(wrap);
      });
      el.appendChild(w);
      if (wi < all.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return $$('.char', el);
  }

  function splitWords(el, masked = true) {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
      const inner = document.createElement('span');
      inner.className = masked ? 'word' : 'w';
      inner.textContent = w;
      if (masked) {
        const wrap = document.createElement('span');
        wrap.className = 'word-wrap';
        wrap.appendChild(inner);
        el.appendChild(wrap);
      } else el.appendChild(inner);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return $$(masked ? '.word' : '.w', el);
  }

  // Aviso pequeño (copiar correo)
  const toast = $('[data-toast]');
  let toastT;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('is-on'), 2200);
  }
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); say('Correo copiado'); }
    catch { say(b.dataset.copy); }
  }));

  let lenis = null;
  if (animate) {
    gsap.registerPlugin(ScrollTrigger);
    if (typeof window.Lenis !== 'undefined') {
      lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    // Cuando la página cambia de alto (imágenes que cargan), recalcular el scroll
    let rt;
    new ResizeObserver(() => {
      clearTimeout(rt);
      rt = setTimeout(() => { if (lenis) lenis.resize(); ScrollTrigger.refresh(); }, 150);
    }).observe(document.body);
    // anclas internas con scroll suave
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = $(id);
      if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { offset: 0, duration: 1.2 });
      else t.scrollIntoView({ behavior: 'smooth' });
    }));

    // barra de progreso
    const prog = $('.bar__progress');
    if (prog) gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });
  }

  // Revelados genéricos (se llaman cuando el contenido ya existe)
  function reveals(scope = document) {
    if (!animate) return;
    $$('[data-split-words]', scope).forEach((el) => {
      const words = splitWords(el);
      gsap.from(words, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: el, start: 'top 85%' } });
      el.removeAttribute('data-split-words');
    });
    const items = $$('[data-reveal]', scope);
    if (items.length) {
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (b) => gsap.fromTo(b, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      });
    }
  }

  window.Site = { $, $$, animate, splitChars, splitWords, reveals, say, get lenis() { return lenis; } };
})();
