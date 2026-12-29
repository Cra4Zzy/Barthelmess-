/* Startbild: Wechsel zwischen Bau, Land und Garten. Läuft von selbst weiter, bis jemand auswählt oder anhält. */
(() => {
  const yard = document.querySelector('.yard');
  if (!yard) return;
  const pictures = [...yard.querySelectorAll('.frame')];
  const buttons = [...yard.querySelectorAll('[data-sector]')];
  const link = yard.querySelector('.sector-link');
  const pause = yard.querySelector('.pause');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  function show(index) {
    if (active === index) return;
    active = index;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      pictures[i].setAttribute('aria-hidden', String(i !== index));
    });
    const { sector, label } = buttons[index].dataset;
    const url = new URL(link.href);
    url.searchParams.set('kategorie', sector);
    link.href = url.href;
    link.textContent = label + ' ansehen';
  }
  function run(on) {
    yard.classList.toggle('laeuft', on);
    pause.setAttribute('aria-label', on ? 'Bildwechsel anhalten' : 'Bildwechsel starten');
    pause.classList.toggle('aus', !on);
    link.setAttribute('aria-live', on ? 'off' : 'polite');
  }
  const step = by => show((active + by + buttons.length) % buttons.length);
  buttons.forEach((button, i) => button.addEventListener('click', () => { run(false); show(i); }));
  yard.addEventListener('animationend', event => { if (event.animationName === 'lauf') step(1); });
  if (!calm.matches) {
    pause.hidden = false;
    pause.addEventListener('click', () => run(!yard.classList.contains('laeuft')));
    run(true);
    new IntersectionObserver(([entry]) => yard.classList.toggle('steht', !entry.isIntersecting)).observe(yard);
    calm.addEventListener('change', () => { run(false); pause.hidden = true; });
  }
  let start;
  yard.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  yard.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0], dx = end.clientX-start.clientX;
    if (Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(end.clientY-start.clientY)) { run(false); step(dx<0?1:-1); }
    start = null;
  }, {passive:true});
})();
