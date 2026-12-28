import { FRAME } from './character.js';

// Mueve al personaje por la página. Cada [data-ledge] es un piso: su borde inferior.
// Vive en coordenadas del documento, así el scroll lo lleva pegado a su piso.
const GRAVITY = 2600, TERMINAL = 1500, HEADER = 64;
const rand = (a, b) => a + Math.random() * (b - a);

export function createRoamer({ character, el, reduced, onLedge }) {
  const ledges = [...document.querySelectorAll('[data-ledge]')];
  let H = 0, unit = 0, ledge = null, x = 0, y = 0, vy = 0, aim = 0, wait = 2, dir = 0;

  function measure() {
    H = Math.min(320, Math.max(176, innerWidth * .13 + 125)); unit = H / FRAME.height;
    document.documentElement.style.setProperty('--room', Math.round(H * 1.16) + 'px');
    el.style.width = FRAME.w * unit + 'px'; el.style.height = FRAME.h * unit + 'px';
    character.resize(FRAME.w * unit, FRAME.h * unit);
  }
  // Piso y tramo libre: al lado del texto si lo hay, o todo el ancho si el texto queda arriba.
  function spot(l) {
    const r = l.getBoundingClientRect(), cap = l.querySelector('.cap')?.getBoundingClientRect(), pad = H * .33;
    const beside = cap && cap.bottom > r.bottom - H;
    const a = (beside ? cap.right : r.left) + pad, b = Math.max(a, r.right - pad);
    return { floor: r.bottom + scrollY, a: Math.min(a, b), b, screen: r.bottom };
  }
  const visible = s => s.screen > HEADER + H * .8 && s.screen < innerHeight - 6;

  function choose() {
    const s = ledge && spot(ledge);
    // Se queda mientras se lo vea razonablemente bien.
    if (s && s.screen > HEADER + H * .72 && s.screen < innerHeight + H * .1) return;
    const all = ledges.map(l => [l, spot(l)]), seen = all.filter(([, q]) => visible(q));
    const goal = innerHeight * .7, near = (p, q) => Math.abs(p[1].screen - goal) - Math.abs(q[1].screen - goal);
    const next = (seen.length ? seen : all).sort(near)[0];
    if (next[0] === ledge) return;
    ledge = next[0]; onLedge(ledge.dataset.ledge);
    const to = next[1]; aim = rand(to.a, to.b);
    // Si el destino queda más arriba, entra cayendo desde el borde superior.
    if (y > to.floor - 4) { y = Math.min(scrollY, to.floor - H); x = aim; }
    vy = Math.max(vy, 0); character.play('fall');
    if (reduced) { y = to.floor; x = aim; character.play('idle'); }
  }

  function step(dt) {
    choose();
    const s = spot(ledge);
    if (character.mode === 'fall') {
      aim = Math.min(s.b, Math.max(s.a, aim));
      y = Math.max(y, Math.min(scrollY - H * .1, s.floor - H)); // nunca queda perdido muy arriba
      vy = Math.min(TERMINAL, vy + GRAVITY * dt); y += vy * dt;
      x += (aim - x) * (1 - Math.exp(-5 * dt)); dir = Math.abs(aim - x) > 40 ? Math.sign(aim - x) * .6 : 0;
      if (y >= s.floor) { y = s.floor; vy = 0; dir = 0; wait = rand(1.5, 3); character.play('land'); }
    } else {
      y = s.floor;
      if (character.done) { character.play('idle'); wait = rand(1.5, 4); }
      if (character.mode === 'idle' && !reduced && (wait -= dt) < 0) { aim = rand(s.a, s.b); if (Math.abs(aim - x) > H * .25) character.play('walk'); else wait = 1; }
      if (character.mode === 'walk') {
        dir = Math.sign(aim - x) * 1.25; x += Math.sign(aim - x) * Math.min(Math.abs(aim - x), 1.3 * unit * dt);
        if (Math.abs(aim - x) < 1) { character.play('idle'); wait = rand(2, 5); }
      } else dir = 0;
      x = Math.min(s.b, Math.max(s.a, x));
    }
    el.style.transform = `translate3d(${x - FRAME.w * unit / 2}px,${y - (FRAME.h - FRAME.floor) * unit}px,0)`;
    character.step(dt, dir, reduced);
  }

  measure(); addEventListener('resize', measure);
  const first = spot(ledges[0]); x = aim = (first.a + first.b) / 2; y = scrollY - 40;
  let last = performance.now();
  requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; step(dt); });
  return { act() { if (character.mode !== 'fall') character.play(ledge.dataset.ledge); } };
}
