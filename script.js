(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Botones tipo claqueta ---------- */
  const links = document.querySelectorAll('.clap');

  links.forEach((link) => {
    const body = link.querySelector('.clap__body');

    // Al tocar: la claqueta se cierra, sale una onda y vibra el móvil
    link.addEventListener('pointerdown', (e) => {
      link.classList.add('clap--down');
      if (!reduceMotion) addRipple(body, e);
      if (navigator.vibrate) navigator.vibrate(12);
    });

    // Si el dedo se sale del botón sin soltar, vuelve a abrirse
    ['pointerleave', 'pointercancel'].forEach((type) => {
      link.addEventListener(type, () => link.classList.remove('clap--down'));
    });

    // Deja ver la animación un instante antes de abrir el canal
    link.addEventListener('click', (e) => {
      const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
      if (modified || reduceMotion) return; // comportamiento normal del enlace
      e.preventDefault();
      link.classList.add('clap--down');
      const url = link.href;
      setTimeout(() => { window.location.href = url; }, 260);
    });
  });

  function addRipple(container, e) {
    const rect = container.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = (e.clientX - rect.left - size / 2) + 'px';
    dot.style.top = (e.clientY - rect.top - size / 2) + 'px';
    container.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove());
  }

  // Al volver con el botón "atrás", los botones aparecen abiertos otra vez
  window.addEventListener('pageshow', () => {
    links.forEach((l) => l.classList.remove('clap--down'));
  });

  /* ---------- Foto de perfil: rebote al tocarla ---------- */
  const avatar = document.querySelector('.avatar');
  if (avatar) {
    avatar.addEventListener('click', () => {
      avatar.classList.remove('boing');
      void avatar.offsetWidth; // reinicia la animación
      avatar.classList.add('boing');
    });
    avatar.addEventListener('animationend', (e) => {
      if (e.animationName === 'boing') avatar.classList.remove('boing');
    });
  }
})();
