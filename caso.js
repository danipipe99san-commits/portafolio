/* =========================================================
   Página de caso: caso.html?p=<id>
   ========================================================= */
(() => {
  'use strict';
  const { $, $$, animate, splitChars, reveals } = window.Site;
  const { proyectos: P } = window.PORTAFOLIO;
  const main = $('[data-case]');
  const id = new URLSearchParams(location.search).get('p');
  const i = P.findIndex((x) => x.id === id);
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  if (i < 0) {
    main.innerHTML = `<section class="cmissing"><h1 class="sec-title">No encontré ese proyecto</h1><p><a class="btn btn--ink" href="index.html#archivo">Ver todos los proyectos</a></p></section>`;
    return;
  }

  const p = P[i];
  const next = P[(i + 1) % P.length];
  document.title = `${p.title} · Daniel Caicedo`;
  $('[data-file]').textContent = p.title;
  document.body.style.setProperty('--bg', p.bg);
  document.body.style.setProperty('--pbg', p.bg);
  document.body.style.setProperty('--fg', p.ink);
  document.body.style.setProperty('--ac', p.accent);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = p.bg;

  const pad = (n) => String(n).padStart(2, '0');
  const slides = Array.from({ length: p.slides }, (_, k) => `img/casos/${p.id}/${pad(k + 1)}.jpg`);

  const live = p.live ? `<a class="btn btn--acc" href="${p.live}" target="_blank" rel="noopener"><span>Abrir la experiencia en vivo</span>${arrow}</a>` : '';
  const stats = p.stats ? `<section class="cstats"><ul>${p.stats.map(([n, t]) => `<li data-reveal><strong>${n}</strong><span>${t}</span></li>`).join('')}</ul></section>` : '';

  const model = p.model ? `
    <section class="c3d" aria-labelledby="t3d">
      <div class="c3d__inner">
        <div class="c3d__text">
          <p class="frame-tag">Modelo 3D</p>
          <h2 class="c3d__title" id="t3d" data-split-words>Gíralo tú mismo</h2>
          <p data-reveal>${p.model.note}</p>
          <ul class="c3d__hint" data-reveal><li>Arrastra para girar</li><li>Rueda o pellizca para acercar</li></ul>
        </div>
        <div class="c3d__stage" data-reveal>
          <span class="hframe__label">${p.model.src.split('/').pop()}</span>
          <div class="c3d__viewer" data-viewer>
            <model-viewer src="${p.model.src}" alt="${p.model.alt}" camera-controls touch-action="pan-y" ${p.model.orbit ? `camera-orbit="${p.model.orbit}" min-camera-orbit="${p.model.min}" max-camera-orbit="${p.model.max}"` : 'auto-rotate auto-rotate-delay="800" rotation-per-second="18deg"'} interaction-prompt="none" shadow-intensity="1" shadow-softness=".9" exposure="1.05" environment-image="neutral" loading="lazy" reveal="auto"></model-viewer>
            <span class="c3d__load">Cargando modelo 3D…</span>
          </div>
          <span class="sel" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
      </div>
    </section>` : '';

  const liveEmbed = p.live ? `
    <section class="clive" aria-labelledby="tlive">
      <div class="clive__inner">
        <div class="clive__head">
          <div><p class="frame-tag">En vivo</p><h2 id="tlive" data-split-words>Pruébala aquí mismo</h2></div>
          <a class="btn btn--line" href="${p.live}" target="_blank" rel="noopener"><span>Abrir en pantalla completa</span>${arrow}</a>
        </div>
        <div class="clive__frame" data-reveal>
          <button class="clive__poster" type="button" data-live="${p.live}">
            <img src="img/${p.cover}" alt="" loading="lazy" />
            <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>Cargar la experiencia</span>
          </button>
        </div>
      </div>
    </section>` : '';

  main.innerHTML = `
    <section class="chero">
      <a class="chero__back" href="index.html#archivo"><span>←</span> Todos los proyectos</a>
      <p class="chero__kicker" data-enter>${p.kicker}</p>
      <h1 class="chero__title"><span data-split-chars>${p.title}</span></h1>
      <div class="chero__grid">
        <div>
          <p class="chero__desc" data-enter>${p.desc}</p>
          <div class="chero__actions" data-enter>
            ${live}
            <a class="btn btn--out" href="#lamina"><span>Ver el caso</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
        <dl class="chero__meta" data-enter>
          <div><dt>Año</dt><dd>${p.year}</dd></div>
          <div><dt>Disciplina</dt><dd>${p.cat}</dd></div>
          <div><dt>Mi papel</dt><dd>${p.role}</dd></div>
          <div><dt>Herramientas</dt><dd>${p.tools.join(' · ')}</dd></div>
        </dl>
      </div>
    </section>
    ${stats}
    ${model}
    ${liveEmbed}
    <section class="cstack" id="lamina" aria-label="Lámina completa del proyecto">
      <div class="cstack__inner">
        <p class="cstack__label"><span>${p.title} · Lámina</span><span>1400 px</span></p>
        <div class="cstack__imgs">
          ${slides.map((s, k) => `<img src="${s}" alt="${k === 0 ? 'Lámina del proyecto ' + p.title : ''}" ${k > 1 ? 'loading="lazy"' : ''} decoding="async" width="1400" data-slide />`).join('')}
        </div>
      </div>
    </section>
    <section class="cnext">
      <a href="caso.html?p=${next.id}">
        <div>
          <p class="cnext__k">Siguiente proyecto</p>
          <p class="cnext__t">${next.title}</p>
        </div>
        <div class="cnext__img"><img src="img/${next.cover}" alt="" loading="lazy" /></div>
      </a>
    </section>`;

  // Visor 3D: quitar el aviso de carga cuando el modelo esté listo
  const mv = $('model-viewer');
  if (mv) {
    mv.addEventListener('load', () => $('[data-viewer]').classList.add('is-loaded'));
    mv.addEventListener('error', () => { $('.c3d__load').textContent = 'No se pudo cargar el modelo. Abre la página desde internet o con el archivo .bat.'; });
  }

  // Experiencia en vivo: se carga solo cuando la persona lo pide
  const poster = $('[data-live]');
  if (poster) poster.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = poster.dataset.live;
    f.title = `Experiencia en vivo: ${p.title}`;
    f.allow = 'fullscreen; autoplay; xr-spatial-tracking';
    f.allowFullscreen = true;
    poster.replaceWith(f);
  });

  // Las imágenes cargadas cambian la altura: refrescar el scroll
  if (animate) $$('[data-slide]').forEach((img) => img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true }));

  if (!animate) return;

  const chars = splitChars($('.chero__title [data-split-chars]'));
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(chars, { yPercent: 115, duration: 1.1, stagger: 0.025 })
    .fromTo('[data-enter]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.4)
    .from('.chero__back', { opacity: 0, x: -10, duration: 0.6 }, 0.2);

  // Cada lámina se descubre al entrar
  $$('[data-slide]').forEach((img) => {
    gsap.fromTo(img, { clipPath: 'inset(6% 4% 6% 4%)', opacity: 0.4 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top 98%', end: 'top 55%', scrub: true } });
  });

  gsap.from('.cnext__t', { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.cnext', start: 'top 75%' } });
  gsap.from('.cnext__img', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: '.cnext', start: 'top 75%' } });

  reveals();
})();
