/* =========================================================
   Portada · Daniel Caicedo
   ========================================================= */
(() => {
  'use strict';
  const { $, $$, animate, splitChars, splitWords, reveals } = window.Site;
  const { proyectos: P, cats: CATS } = window.PORTAFOLIO;
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const link = (p) => `caso.html?p=${p.id}`;

  /* ---------- Destacados: tres proyectos, cada uno con su color ---------- */
  const FEAT = ['academia', 'redbull-unity', 'canaima'];
  const badgeFor = (p) => {
    const b = [];
    if (p.live) b.push('<li class="is-hot">En vivo en el navegador</li>');
    if (p.model) b.push('<li class="is-hot">Modelo 3D interactivo</li>');
    return b.join('') + p.tools.slice(0, 3).map((t) => `<li>${t}</li>`).join('');
  };
  $('[data-featured]').innerHTML = FEAT.map((id, i) => {
    const p = P.find((x) => x.id === id);
    const shots = p.shots ? `<div class="feature__shots">${p.shots.map((s) => `<figure data-speed="${i % 2 ? 0.06 : -0.06}"><img src="img/${s}" alt="" loading="lazy" /></figure>`).join('')}</div>` : '';
    return `
    <article class="feature" style="--bg:${p.bg};--fg:${p.ink};--ac:${p.accent}" data-feature>
      <p class="feature__label"><span>${p.title}</span><span>${p.cat} · ${p.year}</span></p>
      <div class="feature__box">
        <div class="feature__text">
          <p class="feature__num">0${i + 1} / 03</p>
          <p class="feature__kicker">${p.kicker}</p>
          <h3 class="feature__title">${p.title}</h3>
          <p class="feature__line">${p.line}</p>
          <ul class="feature__badges">${badgeFor(p)}</ul>
          <span class="feature__cta">Ver el caso completo ${arrow}</span>
        </div>
        <div class="feature__media" data-clip>
          <img src="img/${p.cover}" alt="${p.title}" loading="lazy" data-parallax />
          ${shots}
        </div>
        <a class="feature__link" href="${link(p)}" aria-label="Ver el caso completo de ${p.title}"></a>
      </div>
    </article>`;
  }).join('');

  /* ---------- Archivo: tarjetas, filtros y búsqueda ---------- */
  const grid = $('[data-grid]');
  const filtersEl = $('[data-filters]');
  const searchEl = $('[data-search]');
  const emptyEl = $('[data-empty]');

  grid.innerHTML = P.map((p) => `
    <li class="card" data-id="${p.id}">
      <a href="${link(p)}">
        <span class="card__label"><span>${p.cat}</span><span>${p.year}</span></span>
        <span class="card__media">
          <span class="card__clip"><img src="img/${p.cover}" alt="${p.title}" loading="lazy" width="1400" height="1095" /></span>
          <span class="sel" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </span>
        <span class="card__title">${p.title}</span>
        <span class="card__line">${p.line}</span>
      </a>
    </li>`).join('');

  filtersEl.innerHTML = CATS.map((c, i) => {
    const n = c === 'Todos' ? P.length : P.filter((p) => p.cat === c).length;
    return `<button class="filter" role="tab" aria-selected="${i === 0}" data-filter="${c}">${c}<b>${n}</b></button>`;
  }).join('');

  let current = 'Todos';
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function apply() {
    const q = norm(searchEl.value.trim());
    const shown = [];
    $$('.card', grid).forEach((card) => {
      const p = P.find((x) => x.id === card.dataset.id);
      const hay = norm([p.title, p.cat, p.kicker, p.line, p.tools.join(' ')].join(' '));
      const ok = (current === 'Todos' || p.cat === current) && (!q || hay.includes(q));
      card.classList.toggle('is-hidden', !ok);
      if (ok) shown.push(card);
    });
    emptyEl.hidden = shown.length > 0;
    if (animate) {
      gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.04, overwrite: true });
      ScrollTrigger.refresh();
    }
  }
  filtersEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    current = b.dataset.filter;
    $$('.filter', filtersEl).forEach((x) => x.setAttribute('aria-selected', x === b));
    apply();
  });
  searchEl.addEventListener('input', apply);
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  $('[data-kbd]').textContent = isMac ? '⌘ K' : 'Ctrl K';
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (window.Site.lenis) window.Site.lenis.scrollTo('#archivo', { duration: 1 });
      else document.getElementById('archivo').scrollIntoView();
      setTimeout(() => searchEl.focus({ preventScroll: true }), 600);
    }
  });

  /* ---------- Enlace activo en la barra ---------- */
  const navLinks = $$('.bar__links a');
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['proyectos', 'sobre-mi', 'contacto'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  if (!animate) {
    $$('.skill__bar i').forEach((i) => { i.style.width = i.dataset.level + '%'; });
    return;
  }

  /* =========================================================
     Animaciones
     ========================================================= */

  // Entrada del hero (una vez al cargar)
  const titleChars = $$('.hero__title [data-split-chars]').flatMap(splitChars);
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(titleChars, { yPercent: 115, duration: 1.2, stagger: 0.035 })
    .fromTo('[data-enter]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.5)
    .from('[data-hframe]', { opacity: 0, y: 60, scale: 0.94, duration: 1.2, stagger: 0.12 }, 0.25)
    .from('.hframe .sel, .hframe__dim', { opacity: 0, duration: 0.4 }, 1.2)
    .from('[data-mcursor]', { opacity: 0, x: 80, y: 60, duration: 1 }, 1.1);

  // El cursor de "Daniel" pasea por los marcos
  const mc = $('[data-mcursor]');
  const spots = [[62, 36], [76, 64], [30, 80], [44, 22]];
  let k = 0;
  function wander() {
    k = (k + 1) % spots.length;
    gsap.to(mc, { left: spots[k][0] + '%', top: spots[k][1] + '%', duration: 2.2, ease: 'power2.inOut', onComplete: () => gsap.delayedCall(1.4, wander) });
  }
  gsap.delayedCall(3, wander);

  // Al hacer scroll los marcos se separan a distinta velocidad
  [['.hframe--a', -60], ['.hframe--b', -140], ['.hframe--c', -30]].forEach(([s, y]) => {
    gsap.to(s, { y, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });
  gsap.to('.hero__text', { y: 80, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Marquesina que acelera con la velocidad del scroll
  const track = $('[data-marquee]');
  track.innerHTML += track.innerHTML;
  let x = 0, speed = 1;
  gsap.ticker.add(() => {
    const half = track.scrollWidth / 2;
    x -= speed;
    if (x <= -half) x += half;
    if (x > 0) x -= half;
    track.style.transform = `translate3d(${x}px,0,0)`;
    speed += (1 - speed) * 0.06;
  });
  ScrollTrigger.create({ onUpdate: (self) => { speed = 1 + Math.min(Math.abs(self.getVelocity()) / 220, 14) * self.direction; } });

  // Manifiesto: las palabras se encienden con el scroll (sección fija)
  const words = splitWords($('[data-scrub-words]'), false);
  gsap.to(words, {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '.intro', start: 'top top', end: '+=140%', scrub: true, pin: '.intro__pin' },
  });

  // Destacados: la imagen se descubre y se mueve en paralaje
  $$('[data-feature]').forEach((f) => {
    const media = $('[data-clip]', f);
    gsap.fromTo(media, { clipPath: 'inset(10% 0 10% 0)' }, { clipPath: 'inset(0% 0 0% 0)', ease: 'none', scrollTrigger: { trigger: f, start: 'top 95%', end: 'top 35%', scrub: true } });
    gsap.fromTo($('[data-parallax]', f), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('[data-speed]', f).forEach((s, j) => gsap.fromTo(s, { y: 50 + j * 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.from($$('.feature__text > *', f), { opacity: 0, y: 30, duration: 0.9, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 70%' } });
  });

  // Tarjetas del archivo
  gsap.set('.card', { opacity: 0 });
  ScrollTrigger.batch('.card', {
    start: 'top 92%', once: true,
    onEnter: (b) => gsap.fromTo(b, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });

  // Retrato: aparece como si se dibujara la selección
  gsap.timeline({ scrollTrigger: { trigger: '[data-portrait]', start: 'top 75%' } })
    .from('.portrait__img', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut' })
    .from('.portrait .sel', { opacity: 0, scale: 1.05, duration: 0.5 }, '-=0.4')
    .from('.portrait__dim, .portrait__label', { opacity: 0, y: 6, duration: 0.4 }, '-=0.2')
    .from('.note--photo', { opacity: 0, scale: 0.6, rotate: -10, duration: 0.6, ease: 'back.out(2)' }, '-=0.1');

  // Barras de herramientas
  $$('.skill__bar i').forEach((i) => gsap.to(i, { width: i.dataset.level + '%', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: i, start: 'top 92%' } }));

  // Contacto: título grande letra por letra
  const ct = splitChars($('.contact__title [data-split-chars]'));
  gsap.from(ct, { yPercent: 110, duration: 1.1, stagger: 0.04, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 65%' } });

  reveals();
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
