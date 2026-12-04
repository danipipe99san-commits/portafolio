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
  $('[data-featured]').innerHTML = FEAT.map((id, i) => {
    const p = P.find((x) => x.id === id);
    const shots = p.shots ? `<div class="feature__shots">${p.shots.map((s) => `<figure data-speed="${i % 2 ? 0.06 : -0.06}"><img src="img/${s}" alt="" loading="lazy" /></figure>`).join('')}</div>` : '';
    return `
    <article class="feature" style="--pb:${p.bg};--pf:${p.ink};--pa:${p.accent}" data-feature>
      <div class="feature__box">
        <div class="feature__text">
          <p class="feature__kicker">${p.kicker} · ${p.year}</p>
          <h3 class="feature__title">${p.title}</h3>
          <p class="feature__line">${p.line}</p>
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

  /* ---------- Contenido: un bloque por disciplina, como en el portafolio impreso ---------- */
  const NAMES = { '3D': 'Modelado 3D' };
  $('[data-cats]').innerHTML = CATS.filter((c) => c !== 'Todos').map((c) => {
    const list = P.filter((p) => p.cat === c);
    if (!list.length) return '';
    return `
    <section class="cat" aria-label="${NAMES[c] || c}">
      <h3 class="cat__title" data-split-words>${NAMES[c] || c}</h3>
      <ul class="grid">${list.map((p) => `
        <li class="card">
          <a href="${link(p)}">
            <span class="card__media"><img src="img/${p.cover}" alt="${p.title}" loading="lazy" width="1400" height="1095" /></span>
            <span class="card__title">${p.title}</span>
            <span class="card__line">${p.line} <i>${p.year}</i></span>
          </a>
        </li>`).join('')}</ul>
    </section>`;
  }).join('');

  /* ---------- Enlace activo en la barra ---------- */
  const navLinks = $$('.bar__links a');
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['proyectos', 'sobre-mi', 'contacto'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  if (!animate) return;

  /* =========================================================
     Animaciones
     ========================================================= */

  // Entrada de la portada (una vez al cargar)
  const titleChars = $$('.hero__title [data-split-chars]').flatMap(splitChars);
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(titleChars, { yPercent: 110, duration: 1.2, stagger: 0.03 })
    .fromTo('[data-enter]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.35)
    .fromTo('[data-reel]', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.inOut' }, 0.3);

  // Al bajar, el nombre sube y el video se acerca
  gsap.to('.hero__title', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo('[data-reel] video', { scale: 1 }, { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Destacados: la imagen se descubre y se mueve en paralaje
  $$('[data-feature]').forEach((f) => {
    const media = $('[data-clip]', f);
    gsap.fromTo(media, { clipPath: 'inset(10% 0 10% 0)' }, { clipPath: 'inset(0% 0 0% 0)', ease: 'none', scrollTrigger: { trigger: f, start: 'top 95%', end: 'top 35%', scrub: true } });
    gsap.fromTo($('[data-parallax]', f), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('[data-speed]', f).forEach((s, j) => gsap.fromTo(s, { y: 50 + j * 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.from($('.feature__text > *', f), { opacity: 0, y: 30, duration: 0.9, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: f, start: 'top 70%' } });
  });

  // Tarjetas del archivo
  gsap.set('.card', { opacity: 0 });
  ScrollTrigger.batch('.card', {
    start: 'top 92%', once: true,
    onEnter: (b) => gsap.fromTo(b, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });

  // Retrato: se descubre de abajo hacia arriba
  gsap.from('[data-portrait] img', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: '[data-portrait]', start: 'top 80%' } });

  // Contacto: título grande letra por letra
  const ct = splitChars($('.contact__title [data-split-chars]'));
  gsap.from(ct, { yPercent: 110, duration: 1.1, stagger: 0.04, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 65%' } });

  reveals();
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
