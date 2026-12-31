/* =========================================================
   Página de caso: caso.html?p=<id>
   ========================================================= */
(() => {
  'use strict';
  const { $, animate, splitChars, reveals } = window.Site;
  const { proyectos: P } = window.PORTAFOLIO;
  const main = $('[data-case]');
  const id = new URLSearchParams(location.search).get('p');
  const i = P.findIndex((x) => x.id === id);
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

  if (i < 0) {
    main.innerHTML = `<section class="cmissing"><h1 class="sec-title">No encontré ese proyecto</h1><p><a class="btn btn--blue" href="index.html#archivo">Ver todos los proyectos</a></p></section>`;
    return;
  }

  const p = P[i];
  const next = P[(i + 1) % P.length];
  document.title = `${p.title} · Daniel Caicedo`;
  document.body.style.setProperty('--ac', p.accent);
  // Largo de la palabra más larga: el título se achica para que quepa entera
  const longest = (t) => Math.max(...t.split(' ').map((w) => w.length));

  const pad = (n) => String(n).padStart(2, '0');

  // Láminas: versión de 1200 px para celular y de 2400 px para pantallas grandes
  const slides = p.slides.map((h, k) => {
    const base = `img/casos/${p.id}/${pad(k + 1)}`;
    return `<img src="${base}.jpg?v=7" srcset="${base}-s.jpg?v=7 1200w, ${base}.jpg?v=7 2400w" sizes="(max-width: 1400px) 100vw, 1400px" width="1400" height="${h}" alt="${k === 0 ? 'Presentación del proyecto ' + p.title : ''}" ${k > 1 ? 'loading="lazy"' : ''} decoding="async" data-slide />`;
  }).join('');

  const live = p.live ? `<a class="btn btn--blue" href="${p.live}" target="_blank" rel="noopener"><span>Abrir la experiencia en vivo</span>${arrow}</a>` : '';

  const video = p.video ? `
    <section class="csec cvideo" aria-labelledby="tvid">
      <div class="csec__inner">
        <div class="csec__head"><h2 id="tvid" data-split-words>${p.video.title}</h2></div>
        <div class="cvideo__frame${p.video.ratio === '9 / 16' ? ' cvideo__frame--tall' : ''}" data-reveal${p.video.ratio ? ` style="aspect-ratio:${p.video.ratio}"` : ""}>
          ${p.video.embed
            ? `<iframe src="${p.video.embed}" title="${p.video.title}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
            : `<video src="${p.video.src}" poster="${p.video.poster}" controls playsinline preload="none"></video>`}
        </div>
      </div>
    </section>` : '';

  // Clips verticales sin sonido: se reproducen solos mientras están a la vista
  const clips = p.clips ? `
    <section class="csec cclips" aria-labelledby="tclips">
      <div class="csec__inner">
        <div class="csec__head"><h2 id="tclips" data-split-words>${p.clips.title}</h2><p>${p.clips.note}</p></div>
        <div class="cclips__grid">
          ${p.clips.items.map((c) => `<video src="${c.src}" poster="${c.poster}" aria-label="${c.title}" width="720" height="1280" controls muted loop playsinline preload="none" data-clip></video>`).join('')}
        </div>
      </div>
    </section>` : '';

  const model = p.model ? `
    <section class="csec c3d" aria-labelledby="t3d">
      <div class="csec__inner c3d__inner">
        <div class="c3d__text">
          <h2 class="c3d__title" id="t3d" data-split-words>Gíralo tú mismo</h2>
          <p data-reveal>${p.model.note}</p>
          <ul class="c3d__hint" data-reveal><li>Arrastra para girar</li><li>Rueda o pellizca para acercar</li></ul>
        </div>
        <div class="c3d__viewer" data-viewer data-reveal>
          <span class="c3d__load">Cargando modelo 3D…</span>
        </div>
      </div>
    </section>` : '';

  const liveEmbed = p.live ? `
    <section class="csec clive" aria-labelledby="tlive">
      <div class="csec__inner">
        <div class="csec__head">
          <h2 id="tlive" data-split-words>Pruébala aquí mismo</h2>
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
      <h1 class="chero__title" style="--fit:${longest(p.title)}"><span data-split-chars>${p.title}</span></h1>
      <div class="chero__grid">
        <div>
          <p class="chero__desc" data-enter>${p.desc}</p>
          <div class="chero__actions" data-enter>
            ${live}
            <a class="btn btn--line" href="#lamina"><span>Ver el caso</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>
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
    ${video}
    ${liveEmbed}
    ${model}
    ${clips}
    <section class="cstack" id="lamina" aria-label="Presentación completa del proyecto">
      <div class="cstack__imgs">${slides}</div>
    </section>
    <section class="cnext">
      <a href="caso.html?p=${next.id}">
        <div>
          <p class="cnext__k">Siguiente proyecto</p>
          <p class="cnext__t" style="--fit:${longest(next.title)}">${next.title}</p>
        </div>
        <div class="cnext__img"><img src="img/${next.cover}" alt="" loading="lazy" /></div>
      </a>
    </section>`;

  /* ---------- Visor 3D ----------
     Desde internet o con el .bat se carga el .glb normal.
     Abierto con doble clic (file://) el navegador bloquea leer el .glb,
     así que se usa la copia del modelo guardada dentro de un .js. */
  if (p.model) {
    const viewer = $('[data-viewer]');
    const loadMsg = $('.c3d__load', viewer);
    const fail = () => { loadMsg.textContent = 'No se pudo cargar el modelo 3D.'; };
    const mount = (src) => {
      const mv = document.createElement('model-viewer');
      const attrs = p.model.orbit
        ? { 'camera-orbit': p.model.orbit, 'min-camera-orbit': p.model.min, 'max-camera-orbit': p.model.max }
        : { 'auto-rotate': '', 'auto-rotate-delay': '800', 'rotation-per-second': '18deg' };
      Object.assign(attrs, { src, alt: p.model.alt, 'camera-controls': '', 'touch-action': 'pan-y', 'interaction-prompt': 'none', 'shadow-intensity': '1', 'shadow-softness': '.9', exposure: p.model.exposure || '1.1', 'environment-image': 'neutral', reveal: 'auto' });
      Object.entries(attrs).forEach(([k, v]) => mv.setAttribute(k, v));
      mv.addEventListener('load', () => viewer.classList.add('is-loaded'));
      mv.addEventListener('error', fail);
      viewer.prepend(mv);
    };
    if (location.protocol === 'file:') {
      const s = document.createElement('script');
      s.src = p.model.src + '.js';
      s.onload = () => {
        const b64 = window.GLB && window.GLB[p.model.src];
        if (!b64) return fail();
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
        mount(URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' })));
      };
      s.onerror = fail;
      document.body.appendChild(s);
    } else {
      mount(p.model.src);
    }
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

  if (animate && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {}); else target.pause();
    }), { threshold: 0.4 });
    document.querySelectorAll('[data-clip]').forEach((v) => io.observe(v));
  }

  if (!animate) return;

  const chars = splitChars($('.chero__title [data-split-chars]'));
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(chars, { yPercent: 110, duration: 1.1, stagger: 0.02 })
    .fromTo('[data-enter]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.35)
    .from('.chero__back', { opacity: 0, x: -10, duration: 0.6 }, 0.2);

  // La primera lámina se descubre al entrar
  const first = $('[data-slide]');
  if (first) gsap.fromTo(first, { clipPath: 'inset(8% 6% 8% 6%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: first, start: 'top 95%', end: 'top 30%', scrub: true } });

  gsap.from('.cnext__t', { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.cnext', start: 'top 75%' } });
  gsap.from('.cnext__img', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: '.cnext', start: 'top 75%' } });

  reveals();
})();
