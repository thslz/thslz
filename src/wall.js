// Pared de proyectos: una fila de imágenes sin fin que se curva al moverse, mientras el personaje corre debajo.
// Se queda quieta hasta que la mueven: arrastrando, con la rueda hacia los costados o con las flechas. Nunca con el scroll vertical: cada gesto mueve la página o la pared.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createWall({ reduced }) {
  let box = null, track, items = [], centers = [], loop = 1;
  let pitch = 0, base = 0, goal = 0, pos = 0, speed = 0, bend = 0, fling = 0, drag = null, moved = false, last = performance.now(), placed = false, flat = true, mid = null, sideways = false, rolled = 0;

  function measure() {
    if (!box?.offsetParent) return;
    const n = items.length / box.dataset.copies;
    loop = items[n].offsetLeft - items[0].offsetLeft; centers = items.map(e => e.offsetLeft + e.offsetWidth / 2);
    // En pantallas anchas entran tres justas en la columna: `pitch` es el paso de una a otra. En el celular es 0 y corre libre.
    const was = pitch; pitch = innerWidth >= 760 ? loop / n : 0; base = items[0].offsetLeft + box.getBoundingClientRect().left - box.closest('section').querySelector('h2').getBoundingClientRect().left;
    if (!placed || was !== pitch) { placed = true; pos = goal = base; fling = 0; } // la primera arranca alineada con el texto
  }
  const resize = new ResizeObserver(measure);
  function mount(el) {
    resize.disconnect(); box = el; if (!el) return;
    track = el.firstElementChild; items = [...track.children]; pos = goal; flat = true; measure(); resize.observe(el); resize.observe(track); document.fonts?.ready.then(measure);
    el.addEventListener('dragstart', e => e.preventDefault());
    el.addEventListener('keydown', e => { const d = { ArrowRight: 160, ArrowLeft: -160 }[e.key]; if (d) { e.preventDefault(); goal += pitch ? Math.sign(d) * pitch : d; } });
    el.addEventListener('focusin', e => { // con el teclado, trae al centro la imagen elegida; si ya se ve entera o está volviendo de la foto abierta, no se mueve
      const k = items.indexOf(e.target.closest('button')); if (k < 0 || !e.target.matches(':focus-visible')) return;
      const r = e.target.closest('button').getBoundingClientRect(), w = box.getBoundingClientRect(); if (document.querySelector('.zoom') || (r.left >= w.left - 2 && r.right <= w.right + 2)) return;
      const to = pitch ? base + (k - 1) * pitch : centers[k] - box.clientWidth / 2; goal = to + Math.round((pos - to) / loop) * loop;
    });
  }
  const over = e => !!box?.offsetParent && box.contains(e.target);
  addEventListener('wheel', e => { // el eje se elige al empezar el gesto y no cambia hasta que termina
    if (e.timeStamp - rolled > 160) sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY); rolled = e.timeStamp;
    if (sideways && over(e)) { e.preventDefault(); goal += e.deltaX; fling = 0; }
  }, { passive: false });
  addEventListener('pointerdown', e => { moved = false; if (e.button || !over(e)) return; drag = { id: e.pointerId, x: e.clientX, t: e.timeStamp, from: e.clientX, top: e.clientY, on: false }; fling = 0; });
  addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } moved = false; }, true); // arrastrar no abre
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) { // con el dedo, recién se mueve cuando el gesto es claramente de costado
      const w = Math.abs(e.clientX - drag.from), h = Math.abs(e.clientY - drag.top);
      if (h > 6 && h >= w) { drag = null; return; } if (w < 6) return; drag.on = true; drag.x = e.clientX; drag.t = e.timeStamp; moved = true; return;
    }
    const dx = drag.x - e.clientX, dt = Math.max(1, e.timeStamp - drag.t) / 1000;
    goal += dx * 1.4; fling = clamp(fling + (dx * 1.7 / dt - fling) * .45, -5200, 5200); drag.x = e.clientX; drag.t = e.timeStamp;
  }, { passive: true });
  const drop = e => { if (drag && e.pointerId === drag.id) { if (e.type === 'pointercancel' || e.timeStamp - drag.t > 90) fling = 0; drag = null; } };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  const seen = () => { if (!box?.offsetParent) return false; const r = box.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

  requestAnimationFrame(function step(now) {
    requestAnimationFrame(step); const dt = Math.min((now - last) / 1000, .05); last = now;
    if (!dt || !seen()) { speed = 0; return; }
    const before = goal;
    if (pitch && !drag?.on && fling) { goal += fling * .35; fling = 0; }
    if (!drag?.on && fling) { goal += fling * dt; fling *= Math.pow(.17, dt); if (Math.abs(fling) < 20) fling = 0; }
    if (pitch && !drag?.on && now - rolled > 140) goal = base + Math.round((goal - base) / pitch) * pitch; // frena siempre en fotos enteras
    const old = pos, soft = (k) => 1 - Math.pow(1 - k, dt * 60);
    pos += (goal - pos) * soft(drag?.on ? .35 : .09); if (Math.abs(goal - pos) < .1 && goal === before) pos = goal;
    const c = ((pos % loop) + loop) % loop, v = (pos - old) / dt; speed += (v - speed) * soft(.22); if (Math.abs(speed) < 4) speed = 0;
    track.style.transform = `translate3d(${-c}px,0,0)`;
    const half = box.clientWidth / 2 + c, near = items[centers.reduce((a, x, k) => Math.abs(x - half) < Math.abs(centers[a] - half) ? k : a, 0)];
    if (near !== mid) { mid?.classList.remove('mid'); near?.classList.add('mid'); mid = near; }
    const want = reduced ? 0 : clamp((Math.abs(v) - 70) / 420, 0, 1); bend += (want - bend) * soft(want > bend ? .15 : .035); if (bend < .002) bend = 0;
    if (!bend) { if (!flat) items.forEach(e => { e.style.transform = ''; }); flat = true; return; }
    flat = false; const w = box.clientWidth / 2;
    items.forEach((e, k) => { const a = clamp((centers[k] - c - w) / w, -1.6, 1.6); e.style.transform = `translateZ(${a * a * 200 * bend}px) rotateY(${-45 * a * bend}deg)`; });
  });
  // La tarjeta que está justo arriba de x: hasta dónde llega su imagen y el rebote cuando le pegan de abajo.
  const block = x => {
    const far = e => { const r = e.getBoundingClientRect(); return Math.max(r.left - x, x - r.right, 0); }, e = items.reduce((a, b) => far(b) < far(a) ? b : a);
    return { bottom: e.querySelector('img').getBoundingClientRect().bottom, knock: () => e.animate([{ translate: '0 0', easing: 'cubic-bezier(.2,.8,.4,1)' }, { translate: '0 -18px', offset: .3, easing: 'ease-in' }, { translate: '0 4px', offset: .68, easing: 'ease-out' }, { translate: '0 0' }], 420) };
  };
  return { mount, block, turn: n => { goal += n * pitch; }, speed: () => speed };
}
