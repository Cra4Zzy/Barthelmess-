(() => {
  const yard = document.querySelector('.yard');
  if (!yard) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const frames = yard.querySelector('.frames');
  const pictures = [...frames.children];
  const buttons = [...yard.querySelectorAll('[data-sector]')];
  const link = yard.querySelector('.sector-link');
  let active = 0;
  function show(index) {
    if (active === index) return;
    active = index;
    frames.classList.add('changed');
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      pictures[i].setAttribute('aria-hidden', String(i !== index));
    });
    const { sector, label } = buttons[index].dataset;
    const url = new URL(link.href);
    url.searchParams.set('kategorie', sector);
    link.href = url.href;
    link.textContent = label + ' ansehen';
    if (motion.matches) link.animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:420});
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
  let start;
  yard.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  yard.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0], dx = end.clientX-start.clientX;
    if (Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(end.clientY-start.clientY)) {
      show((active+(dx<0?1:-1)+buttons.length)%buttons.length);
    }
    start = null;
  }, {passive:true});
  let waiting = false;
  function drift() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      const rect = yard.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const offset = motion.matches && innerWidth>700 ? Math.max(0,-rect.top*.13) : 0;
      frames.style.setProperty('--drift', offset+'px');
    });
  }
  motion.addEventListener('change', drift);
  window.addEventListener('scroll', drift, {passive:true});
  window.addEventListener('resize', drift);
  drift();
})();
