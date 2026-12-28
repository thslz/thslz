import { FRAME } from './character.js';

// Mueve al personaje por la página, en coordenadas del documento: el scroll lo lleva pegado a su piso.
// Entre pisos no cae: salta si está cerca, si está lejos baja descolgándose o con paraguas, y sube con un globo.
const TOP = 64, rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createRoamer({ character, el, reduced, sound, onLedge }) {
  let ledges = [], H = 0, unit = 0, size = 1, at = null, x = 0, y = 0, dir = 0, aim = 0, wait = 1.5;
  let move = null, useClimb = true, vy = 0; // move: { kind, t, x0, y0 }

  function measure() {
    H = innerWidth < 700 ? 122 : 150; unit = H * 1.2 / FRAME.height; // se dibuja al tamaño máximo y se achica
    el.style.width = FRAME.w * unit + 'px'; el.style.height = FRAME.h * unit + 'px';
    character.resize(FRAME.w * unit, FRAME.h * unit);
  }
  const wanted = l => innerWidth < 700 ? 1 : +(l.dataset.size || 1);
  function spot(l) {
    const r = l.getBoundingClientRect(), screen = l.dataset.edge === 'bottom' ? r.bottom : r.top, pad = H * .2;
    const b = r.right - pad, a = Math.min(b, r.left + r.width * +l.dataset.from + pad);
    return { a, b, screen, floor: screen + scrollY };
  }
  const side = () => { const r = document.querySelector('.bar').getBoundingClientRect(); return Math.min(r.right + H * .2, innerWidth - H * .15); };

  // Elige de a un piso por vez, en el sentido del scroll.
  function pick() {
    const i = ledges.indexOf(at), s = spot(at).screen, high = TOP + H * .9;
    if (s < Math.max(high, innerHeight * .34)) {
      for (let k = i + 1; k < ledges.length; k++) { const q = spot(ledges[k]).screen; if (q > high) return q < innerHeight - 12 || s < high ? ledges[k] : at; }
    } else if (s > innerHeight - 10) {
      for (let k = i - 1; k >= 0; k--) if (spot(ledges[k]).screen < innerHeight * .9) return ledges[k];
    }
    return at;
  }
  function depart(l) {
    const s = spot(l), dy = s.floor - y; at = l; onLedge(l.dataset.ledge);
    if (reduced) { y = s.floor; x = (s.a + s.b) / 2; character.play('idle'); return; }
    const up = dy < 0 && dy < -H * 1.1;
    if (move && move.kind !== 'hop' && (dy < 0) !== (move.kind === 'rise')) { // cambió el sentido del scroll
      const kind = dy < 0 ? 'rise' : 'glide'; aim = clamp(x, s.a, s.b); move = { kind, t: 0, x0: x, y0: y }; character.play(kind); sound.play(kind); return;
    }
    if (move && move.kind !== 'hop') {
      // Si pasa de largo un piso, cambia de manera de bajar.
      aim = clamp(aim, s.a, s.b);
      if (dy > 0 && move.edge) { move = { kind: 'glide', t: 0, x0: x, y0: y }; character.play('glide'); sound.play('glide'); }
      return;
    }
    aim = clamp(x + rand(-H, H), s.a, s.b);
    const kind = up ? 'rise' : dy < H * 1.5 ? 'hop' : useClimb ? 'climb' : 'glide';
    if (dy > 0 && kind !== 'hop') useClimb = !useClimb;
    move = { kind, t: 0, x0: x, y0: y, edge: false };
    character.play(kind === 'climb' ? 'walk' : kind); sound.play(kind === 'glide' || kind === 'rise' ? kind : 'hop');
  }
  function arrive() { move = null; dir = 0; wait = rand(1.2, 3); character.play('land'); sound.play('land'); }

  function travel(dt, s) {
    move.t += dt;
    const down = Math.sign(s.floor - y) || 1, feet = y - scrollY;
    // Acompaña el ritmo del scroll: si queda afuera de la pantalla, apura.
    const behind = down > 0 ? Math.max(0, TOP + H * .75 - feet) : Math.max(0, feet - innerHeight + 20), lead = down > 0 ? Math.max(0, innerHeight * .5 - feet) * 1.7 : Math.max(0, feet - innerHeight * .6) * 1.7, rush = behind * 6 + lead;
    if (move.kind !== 'rise') vy = 0;
    if (move.drop) { // suelta el globo y cae parado
      move.t += dt; y = Math.min(s.floor, y + (move.t - .31) * 9 * H * dt); x += (aim - x) * (1 - Math.exp(-6 * dt)); dir *= .9;
      if (y >= s.floor) { y = s.floor; arrive(); }
    } else if (move.kind === 'hop') {
      const high = Math.max(0, move.y0 - s.floor), k = Math.min(1, move.t / (high > H * .4 ? .8 : .62)), up = H * .32 + high * .45;
      x = move.x0 + (aim - move.x0) * k; y = move.y0 + (s.floor - move.y0) * (high ? k : k * k) - up * 4 * k * (1 - k); dir = clamp((aim - move.x0) / 60, -1, 1);
      if (k === 1) { y = s.floor; arrive(); }
    } else if (move.kind === 'climb') {
      const edge = side();
      if (!move.edge) { // camina hasta el costado
        dir = Math.sign(edge - x) * 1.25; x += Math.sign(edge - x) * Math.min(Math.abs(edge - x), (2.2 * unit + rush) * dt);
        if (Math.abs(edge - x) < 1 || behind > H) { x = edge; move.edge = true; character.play('climb'); }
      } else {
        dir = -2.35; // de espaldas, agarrado del borde
        const go = Math.min(Math.abs(s.floor - y), (1.25 * unit + rush) * dt);
        y += down * go; character.climbed(go / (unit * size));
        if (Math.abs(s.floor - y) < 1) { y = s.floor; move = null; aim = rand(s.a, s.b); character.play('walk'); }
      }
    } else if (move.kind === 'rise') {
      // Flota por el costado y recién entra cuando está a la altura del piso.
      const goal = s.floor - H * .3, left = y - goal, near = left < H * 1.4, start = Math.min(1, move.t / .7);
      const hold = s.screen < TOP && feet < innerHeight * .5;
      vy += ((hold ? 0 : Math.min(1.7 * unit * start + rush, left * 3.2 + 12)) - vy) * (1 - Math.exp(-5 * dt));
      y -= Math.min(left, vy * dt);
      const tx = (near ? aim : side()) + Math.sin(move.t * 1.7) * H * .12, was = x;
      x += (tx - x) * (1 - Math.exp((near ? -3.2 : -2) * dt)); dir = clamp((x - was) / dt / 160, -.7, .7);
      if (left < 3 && Math.abs(x - aim) < H * .25) { move = { kind: 'hop', t: .31, x0: x, y0: y, drop: true }; character.play('hop'); }
    } else {
      const hold = s.screen > innerHeight && feet > innerHeight * .55 && down > 0; // espera flotando si el piso aún no se ve
      const start = Math.min(1, move.t / .5), v = hold ? 0 : (1.35 * unit * start + rush);
      if (move.t < .35) y -= H * .9 * (.35 - move.t) * dt * 4;
      y += Math.min(s.floor - y, v * dt);
      x += (clamp(aim + Math.sin(move.t * 1.9) * H * .3, s.a, s.b) - x) * (1 - Math.exp(-1.6 * dt)); dir = Math.cos(move.t * 1.9) * .5;
      if (s.floor - y < 1) { y = s.floor; arrive(); }
    }
  }
  function ground(dt, s) {
    y = s.floor;
    if (character.done) { character.play('idle'); wait = rand(1.5, 4); }
    if (character.mode === 'idle' && !reduced && (wait -= dt) < 0) { aim = rand(s.a, s.b); if (Math.abs(aim - x) > H * .3) character.play('walk'); else wait = 1; }
    if (character.mode === 'walk') {
      if (aim < s.a || aim > s.b) aim = clamp(aim, s.a, s.b);
      dir = Math.sign(aim - x) * 1.25; x += Math.sign(aim - x) * Math.min(Math.abs(aim - x), 1.3 * unit * size * dt);
      if (Math.abs(aim - x) < 1) { character.play('idle'); wait = rand(2, 5); }
    } else { dir = 0; x = clamp(x, s.a, s.b); }
  }
  function step(dt) {
    const next = pick(); if (next !== at) depart(next);
    const s = spot(at); move ? travel(dt, s) : ground(dt, s);
    el.dataset.mode = move ? move.kind : 'ground';
    size += (wanted(at) / 1.2 - size) * (1 - Math.exp(-4 * dt));
    const w = unit * size;
    el.style.transform = `translate3d(${x - FRAME.w * w / 2}px,${y - (FRAME.h - FRAME.floor) * w}px,0) scale(${size})`;
    character.step(dt, dir, reduced);
  }
  function refresh(enter) {
    const i = ledges.indexOf(at);
    ledges = [...document.querySelectorAll('[data-ledge]')].filter(l => l.offsetParent);
    ledges.sort((a, b) => spot(a).floor - spot(b).floor);
    if (enter || !at) {
      const l = ledges.find(l => spot(l).screen > TOP + H) || ledges[0], s = spot(l);
      x = (s.a + s.b) / 2; y = Math.max(scrollY + 40, s.floor - H * 2.2); at = null; move = null; size = wanted(l) / 1.2; useClimb = false; depart(l);
    } else { at = ledges[Math.min(Math.max(i, 0), ledges.length - 1)]; onLedge(at.dataset.ledge); }
  }

  measure(); addEventListener('resize', measure); refresh(true);
  let last = performance.now();
  requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); const dt = clamp((now - last) / 1000, 0, .05); last = now; step(dt); });
  return { refresh, act() { if (!move) character.play(at.dataset.ledge); } };
}
