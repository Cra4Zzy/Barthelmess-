/* Sanfte Bewegung. Ohne dieses Skript oder bei "Bewegung reduzieren" ist alles sofort sichtbar. */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;

  // Überschriften laufen Zeile für Zeile ein. Danach steht wieder der normale Text im Dokument.
  function lines(el) {
    const text = el.textContent.trim();
    el.innerHTML = text.split(/\s+/).map(() => '<span></span>').join(' ');
    const words = text.split(/\s+/), spans = [...el.children], rows = [];
    spans.forEach((span, i) => { span.textContent = words[i]; });
    let top = null;
    spans.forEach((span, i) => {
      if (top === null || Math.abs(span.offsetTop - top) > 6) { rows.push([]); top = span.offsetTop; }
      rows.at(-1).push(words[i]);
    });
    el.replaceChildren(...rows.flatMap((row, i) => {
      const outer = document.createElement('span'), inner = document.createElement('span');
      outer.className = 'zeile'; inner.textContent = row.join(' '); inner.style.animationDelay = i * .11 + 's';
      outer.append(inner);
      return [outer, ' '];
    }));
    el.classList.add('da');
    let done = false;
    const finish = () => { if (!done) { done = true; el.textContent = text; } };
    el.querySelector('.zeile:last-of-type > span').addEventListener('animationend', finish);
    setTimeout(finish, 2600);
  }
  const headings = [...document.querySelectorAll('main h1, main h2')].filter(el => !el.children.length && !el.closest('.form-panel,.dealer-panel,.dealer h2,.legal,.empty,aside'));
  const main = document.querySelector('main h1');
  if (main && !headings.includes(main)) main.classList.add('da');
  const blocks = [...document.querySelectorAll('.card-photo, .bild, .inserate, .ablauf, .trade')];
  headings.forEach(el => el.classList.add('wartet'));
  blocks.forEach(el => {
    el.classList.add('zu');
    const siblings = el.matches('.card-photo') ? [...el.closest('.machine-grid').children].indexOf(el.closest('.machine-card')) % 3 : 0;
    el.style.setProperty('--n', siblings);
    if (el.matches('.inserate, .ablauf')) [...el.children].forEach((child, i) => child.style.setProperty('--n', i));
  });
  const seen = new IntersectionObserver(entries => entries.forEach(({isIntersecting, target}) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    if (target.classList.contains('wartet')) { target.classList.remove('wartet'); lines(target); }
    else target.classList.remove('zu');
  }), {rootMargin: '0px 0px -9% 0px'});
  const begin = () => {
    const first = headings.filter(el => el === main || el.closest('.feld'));
    first.forEach(el => { el.classList.remove('wartet'); lines(el); });
    [...headings.filter(el => !first.includes(el)), ...blocks].forEach(el => seen.observe(el));
  };
  Promise.race([document.fonts.ready, new Promise(go => setTimeout(go, 900))]).then(begin);

  // Kopfzeile macht beim Herunterscrollen Platz und kommt beim Hochscrollen zurück.
  const header = document.querySelector('.header');
  let last = scrollY;
  addEventListener('scroll', () => {
    const now = scrollY;
    if (Math.abs(now - last) < 6) return;
    const busy = header.querySelector('nav.open') || header.contains(document.activeElement);
    header.classList.toggle('weg', now > last && now > 420 && !busy);
    last = now;
  }, {passive:true});
  header.addEventListener('focusin', () => header.classList.remove('weg'));

  // Weiches Scrollen mit dem Mausrad.
  if (window.Lenis && matchMedia('(pointer: fine)').matches) {
    new Lenis({autoRaf:true, lerp:.095, anchors:true, prevent:node => !!node.closest?.('textarea,select,dialog')});
  }

  // Beim Seitenwechsel wächst das angeklickte Maschinenfoto in die Detailseite hinein.
  let clicked = null;
  document.addEventListener('click', event => { clicked = event.target.closest('.machine-card a[href*="maschinen/"]')?.closest('.machine-card'); });
  addEventListener('pageswap', event => {
    if (!event.viewTransition || !clicked) return;
    document.querySelector('.detail-photo img')?.style.setProperty('view-transition-name', 'none');
    clicked.querySelector('img').style.viewTransitionName = 'maschine';
  });
  addEventListener('pageshow', event => {
    if (!event.persisted) return;
    clicked = null;
    document.querySelectorAll('.machine-card img, .detail-photo img').forEach(img => img.style.removeProperty('view-transition-name'));
  });
})();
