// Pared de proyectos: una fila de imágenes sin fin que se curva al moverse, mientras el personaje camina adelante.
// Avanza sola, con el scroll, arrastrando, con la rueda hacia los costados o con las flechas.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), AUTO = 70, REST = 5000;

export function createWall({ reduced, paused }) {
  let box = null, track, items = [], centers = [], loop = 1;
  let goal = 0, pos = 0, speed = 0, bend = 0, fling = 0, way = 1, drag = null, moved = false, awake = performance.now(), last = awake, page = scrollY, flat = true;
  const wake = () => { awake = performance.now(); };

  function measure() {
    if (!box?.offsetParent) return;
    const n = items.length / box.dataset.copies;
    loop = items[n].offsetLeft - items[0].offsetLeft; centers = items.map(e => e.offsetLeft + e.offsetWidth / 2);
  }
  const resize = new ResizeObserver(measure);
  function mount(el) {
    resize.disconnect(); box = el; if (!el) return;
    track = el.firstElementChild; items = [...track.children]; pos = goal; flat = true; measure(); resize.observe(el);
    el.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); goal += e.deltaX; fling = 0; } }, { passive: false });
    el.addEventListener('pointerdown', e => { if (e.button) return; drag = { id: e.pointerId, x: e.clientX, t: e.timeStamp, from: e.clientX }; moved = false; fling = 0; });
    el.addEventListener('dragstart', e => e.preventDefault());
    el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } moved = false; }, true); // arrastrar no abre
    el.addEventListener('keydown', e => { const d = { ArrowRight: 160, ArrowLeft: -160 }[e.key]; if (d) { e.preventDefault(); goal += d; } });
    el.addEventListener('focusin', e => { // con el teclado, trae al centro la imagen elegida
      const k = items.indexOf(e.target.closest('button')); if (k < 0 || !e.target.matches(':focus-visible')) return;
      const to = centers[k] - box.clientWidth / 2; goal = to + Math.round((pos - to) / loop) * loop;
    });
  }
  addEventListener('pointermove', e => {
    wake(); if (!drag || e.pointerId !== drag.id) return;
    const dx = drag.x - e.clientX, dt = Math.max(1, e.timeStamp - drag.t) / 1000;
    if (Math.abs(e.clientX - drag.from) > 6) moved = true;
    goal += dx * 1.2; fling += (dx * 1.2 / dt - fling) * .4; drag.x = e.clientX; drag.t = e.timeStamp;
  }, { passive: true });
  const drop = e => { if (drag && e.pointerId === drag.id) { if (e.type === 'pointercancel' || e.timeStamp - drag.t > 90) fling = 0; drag = null; } };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  for (const k of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(k, wake, { passive: true });
  addEventListener('scroll', () => { const d = scrollY - page; page = scrollY; if (seen() && Math.abs(d) < innerHeight) goal += d * .6; wake(); }, { passive: true });
  const seen = () => { if (!box?.offsetParent) return false; const r = box.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

  requestAnimationFrame(function step(now) {
    requestAnimationFrame(step); const dt = Math.min((now - last) / 1000, .05); last = now;
    if (!dt || !seen()) { speed = 0; return; }
    const resting = now - awake > REST, before = goal;
    if (!reduced && !resting && !drag && !paused()) goal += AUTO * dt * way;
    if (!drag && fling) { goal += fling * dt; fling *= Math.pow(.05, dt); if (Math.abs(fling) < 20) fling = 0; }
    if (Math.abs(goal - pos) > 40) way = Math.sign(goal - pos); // sigue solo para donde lo llevaron
    const old = pos, soft = (k) => 1 - Math.pow(1 - k, dt * 60);
    pos += (goal - pos) * soft(drag ? .35 : .09); if (Math.abs(goal - pos) < .1 && goal === before) pos = goal;
    const c = ((pos % loop) + loop) % loop, v = (pos - old) / dt; speed += (v - speed) * soft(.12); if (Math.abs(speed) < 4) speed = 0;
    track.style.transform = `translate3d(${-c}px,0,0)`;
    const want = reduced ? 0 : clamp((Math.abs(v) - 70) / 420, 0, 1); bend += (want - bend) * soft(want > bend ? .15 : .035); if (bend < .002) bend = 0;
    if (!bend) { if (!flat) items.forEach(e => { e.style.transform = ''; }); flat = true; return; }
    flat = false; const mid = box.clientWidth / 2;
    items.forEach((e, k) => { const a = clamp((centers[k] - c - mid) / mid, -1.6, 1.6); e.style.transform = `translateZ(${a * a * 200 * bend}px) rotateY(${-45 * a * bend}deg)`; });
  });
  return { mount, speed: () => speed };
}
