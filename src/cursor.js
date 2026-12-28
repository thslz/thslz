// Cursor propio: un punto que sigue al mouse sin retraso y, sobre un texto, se estira hasta ser la raya de escribir.
const TEXT = 'p, h1, h2, h3, dt, dd, time, .kind, .when, .rows span';
export function createCursor() {
  const fine = matchMedia('(hover: hover) and (pointer: fine)'), el = document.createElement('div'), dot = document.createElement('i'), root = document.documentElement;
  el.id = 'cursor'; el.setAttribute('aria-hidden', 'true'); el.append(dot); document.body.append(el);
  let over = null;
  const show = on => { el.classList.toggle('on', on); root.classList.toggle('own-cursor', on); };
  const read = target => {
    if (target === over) return; over = target;
    const t = target instanceof Element && !target.closest('a, button') && target.closest(TEXT);
    dot.classList.toggle('bar-shape', !!t); dot.style.height = t ? `${Math.round(parseFloat(getComputedStyle(t).fontSize)) + 2}px` : '';
  };
  addEventListener('pointermove', e => {
    if (!fine.matches || e.pointerType !== 'mouse') return show(false);
    el.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; read(e.target); show(true);
  }, { passive: true });
  addEventListener('pointerout', e => { if (!e.relatedTarget) { over = null; show(false); } });
  // Al hacer scroll cambia lo que hay debajo aunque el mouse no se mueva.
  addEventListener('scroll', () => { if (el.classList.contains('on')) { const m = new DOMMatrix(el.style.transform); read(document.elementFromPoint(m.e, m.f)); } }, { passive: true });
}
