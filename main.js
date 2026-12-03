/* =========================================================
   Portafolio · Daniel Caicedo — interacción y animaciones
   ========================================================= */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const animate = hasGsap && !reduce;

  root.classList.add('js');
  if (!animate) root.classList.add('no-anim');

  /* ---------------- Datos de proyectos ---------------- */
  const CATS = ['Todos', 'UX/UI', 'Motion', 'Animación', '3D', 'Editorial', 'Ilustración', 'Branding'];
  const PROJECTS = [
    { id: 'academia', title: 'Academia del Punto de Venta', cat: 'UX/UI', kicker: 'Experiencia web 3D · UX/UI', year: '2026',
      line: 'Tienda 3D narrada para formar mercaderistas.',
      desc: 'Capacitación para mercaderistas dentro de una tienda en 3D, narrada con voz. Una ruta lineal y guiada de 10 pasos —cada uno en un estand distinto— con una intro de conceptos de mercadeo: partes de la góndola, planograma, errores de exhibición, matemáticas del punto de venta, cacería de agotados, distribución de la tienda y negociación de un espacio adicional. Termina con un certificado. Funciona en celular y computador desde el navegador.',
      tags: ['Babylon.js', 'Blender', 'TypeScript', 'Voz neural', 'Gamificación'],
      imgs: ['exito-4.jpg', 'exito-1.jpg', 'exito-2.jpg', 'exito-3.jpg', 'exito-5.jpg'] },
    { id: 'redbull-unity', title: 'Experiencia Red Bull Unity', cat: 'UX/UI', kicker: 'Experiencia inmersiva · Unity', year: '2026',
      line: 'Capacitación gamificada en 3D para el punto de venta.',
      desc: 'Capacitación gamificada en 3D para mercaderistas: misiones para conocer el producto, organizar la nevera y armar la exhibición en el punto de venta. La interfaz tipo HUD mantiene a la vista el paso actual, los consejos, el orden objetivo de la nevera y el progreso.',
      tags: ['Unity', 'C#', 'UI de juego', 'Gamificación'],
      imgs: ['redbull-unity.jpg', 'rbu-1.jpg', 'rbu-3.jpg'] },
    { id: 'nowaste', title: 'NoWaste Kitchen', cat: 'UX/UI', kicker: 'UX/UI · Proyecto de grado 2026', year: '2026',
      line: 'App para rescatar alimentos próximos a vencer.',
      desc: 'Modelo de negocio digital para rescatar alimentos próximos a vencer en supermercados. Investigación con Double Diamond y Lean Startup, prototipo en Framer y validación con 10 usuarios.',
      tags: ['App móvil', 'Investigación', 'Framer', 'Prototipado'], imgs: ['nowaste.jpg'] },
    { id: 'redbull-motion', title: 'Red Bull', cat: 'Motion', kicker: 'Motion graphics · After Effects', year: '2025',
      line: 'Cinco ediciones especiales, en movimiento.',
      desc: 'Una animación corta para presentar cinco ediciones especiales: modelos 3D de las latas, movimientos de cámara y transiciones con ritmo.',
      tags: ['After Effects', '3D', 'Motion'], imgs: ['redbull-motion.jpg'] },
    { id: 'alunicinaciones', title: 'Alunicinaciones', cat: 'Animación', kicker: 'Animación 2D · Adobe Animate', year: '2025',
      line: 'Cortometraje animado sobre familia y memoria.',
      desc: 'Un cortometraje animado sobre una familia, una casa y los recuerdos que pesan más que el silencio. Personajes, escenarios y animación cuadro por cuadro.',
      tags: ['Animate', 'Storytelling', '2D'], imgs: ['alunicinaciones.jpg'] },
    { id: 'super', title: 'Llavero Super', cat: '3D', kicker: 'Modelado 3D · UX/UI', year: '2025',
      line: 'Muestrario de acabados en 3D y visor web.',
      desc: 'Un muestrario de bolsillo con los ocho acabados de madera de Pinturas Super, modelado y renderizado en Blender y llevado a un visor web.',
      tags: ['Blender', 'Render', 'Visor web'], imgs: ['super.jpg'] },
    { id: 'submarina', title: 'Civilización Submarina', cat: '3D', kicker: 'Concept art → Blender 3D', year: '2025',
      line: 'Ecosistema marino hecho con desechos reutilizados.',
      desc: 'Un ecosistema marino construido con desechos reutilizados: de la ilustración conceptual en una pecera al modelado, la luz y el render en equipo.',
      tags: ['Concept art', 'Blender', 'Equipo'], imgs: ['submarina.jpg'] },
    { id: 'libro-nowaste', title: 'Libro NoWaste', cat: 'Editorial', kicker: 'Diseño editorial · InDesign', year: '2026',
      line: 'El libro del proyecto de grado.',
      desc: 'El libro del proyecto de grado: un sistema editorial con retícula, jerarquía y color, e ilustraciones que cuentan la historia sin necesidad de leer.',
      tags: ['InDesign', 'Retícula', 'Ilustración'], imgs: ['libro-nowaste.jpg'] },
    { id: 'olimpica', title: 'Olímpica Stereo', cat: 'Editorial', kicker: 'Diseño gráfico · Calendario 2025', year: '2025',
      line: 'Calendario 2025 · primer lugar en la competencia.',
      desc: 'El calendario oficial 2025 de la emisora, con sus locutores convertidos en personajes. Ganó el primer lugar de la competencia para estudiantes.',
      tags: ['Calendario', 'Personajes', 'Primer lugar'], imgs: ['olimpica.jpg'] },
    { id: 'pocion', title: 'Creadores de la Poción', cat: 'Ilustración', kicker: 'Concept art 2025-2 · Ilustración', year: '2025',
      line: 'Personaje y escenario para el Cuarto Reino.',
      desc: 'Azhura, la Madre Escamada: personaje y escenario para el universo del Cuarto Reino, presentados como un libro de arte con su propia paleta de brasas.',
      tags: ['Personaje', 'Escenario', 'Libro de arte'], imgs: ['pocion.jpg'] },
    { id: 'canaima', title: 'Canaima', cat: 'Branding', kicker: 'Identidad visual · Restaurante', year: '2025',
      line: 'Restaurante tradicional de Bogotá desde 1969.',
      desc: 'Identidad para un restaurante tradicional de Bogotá desde 1969: logotipo e isotipo, paleta, patrón, los abuelos Alicia y Pedro, menú tríptico, tarjetas y flyer.',
      tags: ['Branding', 'Menú', 'Ilustración'], imgs: ['canaima.jpg'] },
    { id: 'mcfly', title: 'McFly', cat: 'Branding', kicker: 'Branding · Restaurante temático', year: '2025',
      line: 'Restaurante temático con estética retro de los 80.',
      desc: 'Identidad para un restaurante temático inspirado en el cine de los 80: logotipo con estética retro-futurista, ilustración de personajes, menú y piezas digitales.',
      tags: ['Branding', 'Menú', 'Ilustración', 'UX/UI'], imgs: ['mcfly.jpg'] },
  ];

  /* ---------------- Utilidades de texto ---------------- */
  function splitChars(el) {
    const text = el.textContent;
    el.textContent = '';
    [...text].forEach((ch) => {
      const wrap = document.createElement('span');
      wrap.className = 'char-wrap';
      const c = document.createElement('span');
      c.className = 'char';
      c.textContent = ch === ' ' ? ' ' : ch;
      wrap.appendChild(c);
      el.appendChild(wrap);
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

  /* ---------------- Archivo: tarjetas y filtros ---------------- */
  const grid = $('[data-grid]');
  const filtersEl = $('[data-filters]');
  const searchEl = $('[data-search]');
  const emptyEl = $('[data-empty]');
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  grid.innerHTML = PROJECTS.map((p) => `
    <li class="card" data-cat="${p.cat}" data-id="${p.id}">
      <button class="card__btn" data-open="${p.id}" data-cursor="Ver">
        <div class="card__media">
          <img src="img/${p.imgs[0]}" alt="Portada de ${p.title}" loading="lazy" width="808" height="632" />
          <span class="card__badge">${p.cat}</span>
          <span class="card__arrow">${arrow}</span>
        </div>
        <div class="card__info"><h3 class="card__title">${p.title}</h3><span class="card__meta">${p.year}</span></div>
        <p class="card__line">${p.line}</p>
      </button>
    </li>`).join('');

  filtersEl.innerHTML = CATS.map((c, i) => {
    const n = c === 'Todos' ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c).length;
    return `<button class="filter" role="tab" aria-selected="${i === 0}" data-filter="${c}">${c}<b>${n}</b></button>`;
  }).join('');

  let currentCat = 'Todos';
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function applyFilter() {
    const q = norm(searchEl.value.trim());
    const cards = $$('.card', grid);
    const show = [];
    cards.forEach((card) => {
      const p = PROJECTS.find((x) => x.id === card.dataset.id);
      const hay = norm([p.title, p.cat, p.kicker, p.line, p.tags.join(' ')].join(' '));
      const ok = (currentCat === 'Todos' || p.cat === currentCat) && (!q || hay.includes(q));
      card.classList.toggle('is-hidden', !ok);
      if (ok) show.push(card);
    });
    emptyEl.hidden = show.length > 0;
    if (animate) {
      gsap.fromTo(show, { opacity: 0, y: 30, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', stagger: 0.05, overwrite: true });
      ScrollTrigger.refresh();
    }
  }
  filtersEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    currentCat = b.dataset.filter;
    $$('.filter', filtersEl).forEach((f) => f.setAttribute('aria-selected', String(f === b)));
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    applyFilter();
  });
  searchEl.addEventListener('input', applyFilter);
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const kbd = $('[data-kbd]');
  if (kbd && isMac) kbd.textContent = '⌘K';
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const target = $('#archivo');
      if (lenis) lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      else target.scrollIntoView();
      setTimeout(() => searchEl.focus({ preventScroll: true }), reduce ? 0 : 700);
    }
  });

  /* ---------------- Modal de proyecto ---------------- */
  const modal = $('[data-modal]');
  const mImg = $('[data-modal-img]');
  const mThumbs = $('[data-modal-thumbs]');
  let openIndex = 0;
  let lastFocus = null;

  function showImage(p, i) {
    mImg.src = 'img/' + p.imgs[i];
    mImg.alt = `${p.title} — imagen ${i + 1} de ${p.imgs.length}`;
    $$('button', mThumbs).forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
  }
  function fillModal(index) {
    openIndex = (index + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[openIndex];
    $('[data-modal-kicker]').textContent = p.kicker;
    $('[data-modal-title]').textContent = p.title;
    $('[data-modal-desc]').textContent = p.desc;
    $('[data-modal-tags]').innerHTML = p.tags.map((t) => `<li>${t}</li>`).join('');
    mThumbs.innerHTML = p.imgs.length > 1
      ? p.imgs.map((src, i) => `<button aria-label="Imagen ${i + 1}" data-thumb="${i}"><img src="img/${src}" alt="" loading="lazy" /></button>`).join('')
      : '';
    showImage(p, 0);
    $('.modal__inner', modal).scrollTop = 0;
  }
  function openModal(id) {
    lastFocus = document.activeElement;
    fillModal(PROJECTS.findIndex((p) => p.id === id));
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    if (lenis) lenis.stop();
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (modal.open) modal.close();
  }
  modal.addEventListener('close', () => {
    if (lenis) lenis.start();
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open]');
    if (opener) { openModal(opener.dataset.open); return; }
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
    if (e.target.closest('[data-close]')) closeModal();
    if (e.target.closest('[data-prev]')) fillModal(openIndex - 1);
    if (e.target.closest('[data-next]')) fillModal(openIndex + 1);
    const t = e.target.closest('[data-thumb]');
    if (t) showImage(PROJECTS[openIndex], Number(t.dataset.thumb));
  });
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') fillModal(openIndex + 1);
    if (e.key === 'ArrowLeft') fillModal(openIndex - 1);
  });

  /* ---------------- Copiar correo ---------------- */
  const toast = $('[data-toast]');
  let toastT;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('is-on'), 2200);
  }
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); showToast('Correo copiado'); }
    catch { showToast(b.dataset.copy); }
  }));

  /* ---------------- Barras de habilidades (valor base) ---------------- */
  $$('.skill__bar i').forEach((i) => i.style.setProperty('--lvl', i.dataset.level + '%'));

  /* ---------------- Navegación: activa por sección ---------------- */
  const navLinks = $$('.nav__links a');
  const sections = navLinks.map((a) => $(a.getAttribute('href')));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => s && io.observe(s));
  }

  /* =========================================================
     A partir de aquí: animaciones (solo si hay GSAP y no se pidió movimiento reducido)
     ========================================================= */
  let lenis = null;
  const loader = $('.loader');

  if (!animate) {
    if (loader) loader.remove();
    $$('.skill__bar i').forEach((i) => (i.style.width = i.dataset.level + '%'));
    $$('[data-countup]').forEach((el) => (el.textContent = el.dataset.countup));
    // Navegación: ocultar/mostrar básica
    initNavBasic();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---- Smooth scroll ---- */
  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    // Enlaces internos con scroll suave
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const t = id.length > 1 ? $(id) : null;
      if (!t) return;
      e.preventDefault();
      lenis.scrollTo(t, { offset: id === '#inicio' ? 0 : -20, duration: 1.4 });
    }));
  }

  /* ---- Nav: progreso + ocultar al bajar ---- */
  const nav = $('[data-nav]');
  gsap.to('.nav__progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  ScrollTrigger.create({
    start: 'top -120',
    end: 'max',
    onUpdate: (self) => nav.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 400 && !modal.open),
  });
  function initNavBasic() {
    let last = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      $('[data-nav]').classList.toggle('is-hidden', y > last && y > 400);
      last = y;
    }, { passive: true });
  }

  /* ---- Preparar textos ---- */
  const heroChars = $$('[data-split-chars]').flatMap((el) => splitChars(el));
  const titleWords = $$('[data-split-words]').map((el) => ({ el, words: splitWords(el) }));

  /* ---- Loader + entrada del hero ---- */
  document.body.classList.add('is-loading');
  gsap.set(heroChars, { yPercent: 110 });
  gsap.set('[data-glass]', { opacity: 0, y: 60, filter: 'blur(10px)' });
  gsap.set('[data-hero-fade]', { opacity: 0, y: 16 });
  gsap.set('[data-figcursor]', { opacity: 0, x: 140, y: 80 });
  gsap.set('.spark', { scale: 0, rotate: -90 });

  const counter = { v: 0 };
  const countEl = $('[data-count]');
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const minTime = new Promise((r) => setTimeout(r, 900));
  gsap.to(counter, { v: 92, duration: 1.1, ease: 'power2.out', onUpdate: () => (countEl.textContent = Math.round(counter.v)) });
  gsap.to('.loader__bar span', { scaleX: 0.92, duration: 1.1, ease: 'power2.out' });

  Promise.all([fontsReady, minTime]).then(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to(counter, { v: 100, duration: 0.35, ease: 'power1.out', onUpdate: () => (countEl.textContent = Math.round(counter.v)) })
      .to('.loader__bar span', { scaleX: 1, duration: 0.35, ease: 'power1.out' }, '<')
      .to('.loader', { yPercent: -100, duration: 1, ease: 'expo.inOut', onComplete: () => { loader.remove(); document.body.classList.remove('is-loading'); ScrollTrigger.refresh(); } })
      .to(heroChars, { yPercent: 0, duration: 1.3, stagger: 0.035 }, '-=0.45')
      .to('[data-glass]', { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.3 }, '-=1.0')
      .fromTo('.hero__glass-shine', { xPercent: -100 }, { xPercent: 120, duration: 1.6, ease: 'power2.inOut' }, '-=0.9')
      .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, '-=1.4')
      .to('.spark', { scale: 1, rotate: 0, duration: 1.2, stagger: 0.1, ease: 'back.out(2)' }, '-=1.2')
      .to('[data-figcursor]', { opacity: 1, x: 0, y: 0, duration: 1.4, ease: 'power3.out', onComplete: driftCursor }, '-=1.2');
  });

  // Cursor "multijugador" de Figma que deambula
  function driftCursor() {
    const fc = $('[data-figcursor]');
    const move = () => {
      gsap.to(fc, { x: gsap.utils.random(-120, 120), y: gsap.utils.random(-60, 60), duration: gsap.utils.random(2.4, 3.6), ease: 'sine.inOut', onComplete: move });
    };
    move();
  }
  gsap.to('.spark--a', { rotate: 360, duration: 18, repeat: -1, ease: 'none', delay: 3 });
  gsap.to('.spark--b, .spark--c', { scale: 0.6, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.5, delay: 3 });

  /* ---- Hero: parallax al bajar ---- */
  const heroTl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  heroTl.to('.hero__row--1', { yPercent: -35, scale: 0.92, ease: 'none' }, 0)
    .to('.hero__row--2', { yPercent: -10, xPercent: -6, ease: 'none' }, 0)
    .to('[data-glass]', { yPercent: -60, ease: 'none' }, 0)
    .to('.hero__grid', { yPercent: 20, ease: 'none' }, 0)
    .to('.hero__title', { opacity: 0.15, ease: 'none' }, 0);

  // El cristal sigue el mouse (inclinación suave)
  if (finePointer) {
    const glass = $('[data-glass]');
    const rx = gsap.quickTo(glass, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    const ry = gsap.quickTo(glass, 'rotationY', { duration: 0.8, ease: 'power3.out' });
    gsap.set(glass, { transformPerspective: 900 });
    $('.hero').addEventListener('pointermove', (e) => {
      const r = glass.getBoundingClientRect();
      ry(((e.clientX - (r.left + r.width / 2)) / r.width) * 6);
      rx((-(e.clientY - (r.top + r.height / 2)) / r.height) * 6);
    });
    $('.hero').addEventListener('pointerleave', () => { rx(0); ry(0); });
  }

  /* ---- Marquesina con velocidad según el scroll ---- */
  const track = $('[data-marquee]');
  track.innerHTML += track.innerHTML;
  let mx = 0;
  let mDir = 1;
  let boost = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => { mDir = self.direction; boost = Math.min(Math.abs(self.getVelocity()) / 260, 14); },
  });
  gsap.ticker.add(() => {
    const half = track.scrollWidth / 2;
    mx -= (0.6 + boost) * mDir;
    boost *= 0.92;
    if (mx <= -half) mx += half;
    if (mx > 0) mx -= half;
    track.style.transform = `translate3d(${mx}px,0,0)`;
  });

  /* ---- Manifiesto: palabras que se encienden con el scroll ---- */
  const scrubWords = splitWords($('[data-scrub-words]'), false);
  gsap.set(scrubWords, { opacity: 0.14 });
  gsap.timeline({
    scrollTrigger: { trigger: '.intro', start: 'top top', end: '+=140%', scrub: 0.6, pin: '.intro__pin', anticipatePin: 1 },
  })
    .to(scrubWords, { opacity: 1, stagger: 0.12, ease: 'none' })
    .from('.intro__eyebrow', { opacity: 0, x: -30, duration: 0.6 }, 0);

  /* ---- Títulos de sección: palabras que suben + fantasma desenfocado ---- */
  titleWords.forEach(({ el, words }) => {
    gsap.from(words, { yPercent: 110, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('[data-ghost]').forEach((t) => {
    gsap.fromTo($('.section-title__ghost', t), { xPercent: -42 }, { xPercent: -58, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---- Revelados genéricos ---- */
  gsap.set('[data-reveal]', { opacity: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.07 }),
  });

  /* ---- Foto con marco de selección de Figma ---- */
  const photoTl = gsap.timeline({ scrollTrigger: { trigger: '[data-photo]', start: 'top 75%' } });
  photoTl.from('.photo__cols', { opacity: 0, scaleY: 0.85, transformOrigin: 'top', duration: 1, ease: 'expo.out' })
    .from('.photo__cols i', { scaleY: 0, transformOrigin: 'bottom', stagger: 0.05, duration: 0.8, ease: 'expo.out' }, '<0.1')
    .from('.photo__img', { clipPath: 'inset(100% 0 0 0 round 26px)', duration: 1.3, ease: 'expo.inOut' }, '<0.1')
    .from('.photo__img img', { scale: 1.4, duration: 1.6, ease: 'expo.out' }, '<0.2')
    .from('.photo__sel', { opacity: 0, scale: 1.08, duration: 0.6, ease: 'power3.out' }, '-=0.8')
    .from('.photo__sel i', { scale: 0, stagger: 0.04, duration: 0.4, ease: 'back.out(3)' }, '<0.15')
    .from('.photo__label, .photo__dim', { opacity: 0, y: 10, duration: 0.5 }, '<')
    .from('.photo__card--palette', { opacity: 0, x: -40, rotate: -6, duration: 0.9, ease: 'back.out(1.6)' }, '<0.1')
    .from('.photo__card--type', { opacity: 0, x: 40, rotate: 6, duration: 0.9, ease: 'back.out(1.6)' }, '<0.1')
    .from('.figcursor--small', { opacity: 0, x: 60, y: 40, duration: 1, ease: 'power3.out' }, '<0.2');
  gsap.to('.photo__img img', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '[data-photo]', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.to('.photo__card--palette', { y: -40, ease: 'none', scrollTrigger: { trigger: '[data-photo]', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.to('.photo__card--type', { y: -70, ease: 'none', scrollTrigger: { trigger: '[data-photo]', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---- Barras de habilidad ---- */
  $$('.skill__bar i').forEach((bar) => {
    gsap.to(bar, { width: bar.dataset.level + '%', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 92%' } });
  });

  /* ---- Línea punteada de flujo (se dibuja con el scroll) ---- */
  const flow = $('[data-flow]');
  if (flow && flow.getTotalLength) {
    const len = flow.getTotalLength();
    const wrapper = document.createElementNS('http://www.w3.org/2000/svg', 'mask');
    wrapper.id = 'flow-mask';
    const mPath = flow.cloneNode();
    mPath.removeAttribute('data-flow');
    mPath.setAttribute('stroke', '#fff');
    mPath.setAttribute('stroke-dasharray', len);
    mPath.setAttribute('stroke-dashoffset', len);
    mPath.setAttribute('stroke-width', '6');
    wrapper.appendChild(mPath);
    flow.ownerSVGElement.prepend(wrapper);
    flow.setAttribute('mask', 'url(#flow-mask)');
    gsap.to(mPath, { attr: { 'stroke-dashoffset': 0 }, ease: 'none', scrollTrigger: { trigger: '.about__lower', start: 'top 80%', end: 'bottom 70%', scrub: true } });
  }

  /* ---- Firma "DANIEL CAICEDO" ---- */
  gsap.from('.signature span', {
    clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'power3.inOut', stagger: 0.25,
    scrollTrigger: { trigger: '.signature', start: 'top 85%' },
  });

  /* ---- Casos destacados ---- */
  $$('[data-case]').forEach((c) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 75%' } });
    tl.from($('.case__index', c), { opacity: 0, y: 20, duration: 0.6 })
      .from($('.case__kicker', c), { opacity: 0, y: 20, duration: 0.6 }, '<0.05')
      .from($('.case__title', c), { opacity: 0, y: 60, duration: 1.1, ease: 'expo.out' }, '<0.05')
      .from([$('.case__desc', c), $('.stats', c), $('.tags', c), $('.btn', c)], { opacity: 0, y: 30, stagger: 0.08, duration: 0.9, ease: 'power3.out' }, '<0.2');
    $$('[data-countup]', c).forEach((el) => {
      const o = { v: 0 };
      tl.to(o, { v: Number(el.dataset.countup), duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)) }, '<');
    });
  });
  $$('[data-clip]').forEach((fig) => {
    const img = $('img', fig);
    gsap.fromTo(fig, { clipPath: 'inset(18% 10% 18% 10% round 24px)', opacity: 0.4 }, {
      clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1, ease: 'power2.out',
      scrollTrigger: { trigger: fig, start: 'top 95%', end: 'top 45%', scrub: 0.8 },
    });
    gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed);
    gsap.to(el, { yPercent: s * 100, ease: 'none', scrollTrigger: { trigger: el.closest('.case__media'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---- Archivo: tarjetas entran escalonadas ---- */
  gsap.set('.card', { opacity: 0 });
  ScrollTrigger.batch('.card', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 70, rotate: 1.5 }, { opacity: 1, y: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09 }),
  });
  // Inclinación 3D de tarjetas con el mouse
  if (finePointer) {
    $$('.card__media').forEach((m) => {
      gsap.set(m, { transformPerspective: 800 });
      const rx = gsap.quickTo(m, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(m, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      m.addEventListener('pointermove', (e) => {
        const r = m.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      m.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  /* ---- Gracias: las mitades se encuentran ---- */
  gsap.timeline({ scrollTrigger: { trigger: '.outro', start: 'top bottom', end: 'center center', scrub: 0.8 } })
    .fromTo('.outro__gra', { xPercent: -60, opacity: 0.2 }, { xPercent: 0, opacity: 1, ease: 'none' }, 0)
    .fromTo('.outro__cias', { xPercent: 60, opacity: 0.2 }, { xPercent: 0, opacity: 1, ease: 'none' }, 0)
    .fromTo('.outro__glow', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none' }, 0);

  /* ---- Cursor personalizado + botones magnéticos ---- */
  if (finePointer) {
    root.classList.add('has-cursor');
    const cur = $('.cursor');
    const label = $('.cursor__label');
    const xTo = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3.out' });
    window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
    document.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));
    document.addEventListener('pointerover', (e) => {
      const big = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button, input, [role="tab"]');
      cur.classList.toggle('is-big', !!big);
      cur.classList.toggle('is-link', !big && !!link);
      if (big) label.textContent = big.dataset.cursor;
    });
    modal.addEventListener('pointerover', () => cur.classList.add('is-hidden'));
    modal.addEventListener('pointerout', (e) => { if (!modal.contains(e.relatedTarget)) cur.classList.remove('is-hidden'); });
    modal.addEventListener('close', () => cur.classList.remove('is-hidden'));

    $$('.magnetic').forEach((el) => {
      const xT = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const yT = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xT((e.clientX - (r.left + r.width / 2)) * 0.25);
        yT((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      el.addEventListener('pointerleave', () => { xT(0); yT(0); });
    });
  }

  // Recalcular cuando cargan imágenes perezosas (alturas cambian)
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
