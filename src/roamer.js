import { FRAME } from './character.js';

// Mueve al personaje por la página, en coordenadas del documento: el scroll lo lleva pegado a su piso.
// Entre pisos no cae: salta si está cerca, si está lejos baja con paraguas, y sube con un globo.
const TOP = 64, WINDUP = .2, rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createRoamer({ character, el, reduced, sound, onLedge }) {
  let ledges = [], H = 0, unit = 0, size = 1, at = null, x = 0, y = 0, dir = 0, aim = 0, wait = 1.5;
  let move = null, vy = 0; // move: { kind, t, x0, y0 }

  function measure() {
    H = 120; unit = H * 1.2 / FRAME.height; // se dibuja al tamaño máximo y se achica
    el.style.width = FRAME.w * unit + 'px'; el.style.height = FRAME.h * unit + 'px';
  }
  const wanted = l => innerWidth < 700 ? 1 : +(l.dataset.size || 1);
  // Mide qué parte de cada piso tiene lugar vacío para el cuerpo: nunca se para delante de textos, botones ni imágenes.
  const free = new Map(), edgeOf = (l, r) => l.dataset.edge === 'bottom' ? r.bottom : r.top;
  function survey() {
    const app = document.querySelector('#app'), solid = [...app.querySelectorAll('button, a, .shot, .desk, .photos > div')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect());
    const words = document.createTreeWalker(app, NodeFilter.SHOW_TEXT), range = document.createRange();
    while (words.nextNode()) if (words.currentNode.data.trim() && words.currentNode.parentElement.offsetParent) { range.selectNodeContents(words.currentNode); solid.push(...range.getClientRects()); }
    free.clear();
    for (const l of document.querySelectorAll('[data-ledge]')) {
      if (!l.offsetParent) continue;
      const r = l.getBoundingClientRect(), y = edgeOf(l, r), tall = H * wanted(l) * 1.02, pad = H * wanted(l) * .3;
      let from = r.left, best = [0, 0];
      const blocks = solid.filter(q => q.width > 1 && q.bottom > y - tall && q.top < y - 2 && q.right > r.left && q.left < r.right).sort((p, q) => p.left - q.left);
      for (const q of [...blocks, { left: r.right, right: r.right }]) { if (q.left - from > best[1] - best[0]) best = [from, q.left]; from = Math.max(from, q.right); }
      if ('home' in l.dataset) best[1] = best[0] + pad * 2; // en la portada queda alineado con el nombre
      if (best[1] - best[0] >= pad * 2) free.set(l, { a: best[0] + pad - r.left, b: best[1] - pad - r.left });
    }
  }
  function spot(l) {
    const r = l.getBoundingClientRect(), screen = edgeOf(l, r), f = free.get(l);
    return { a: r.left + f.a, b: r.left + f.b, screen, floor: screen + scrollY };
  }
  // Viaja y espera por el margen derecho, fuera de la columna si hay lugar.
  const side = () => { const r = document.querySelector('.bar').getBoundingClientRect(); return Math.min(r.right + H * .6, innerWidth - H * .34); };

  // Elige de a un piso por vez, en el sentido del scroll. En viaje, solo se da vuelta si el otro piso ya se ve o si quedó afuera de la pantalla.
  function pick() {
    const i = ledges.indexOf(at), s = spot(at).screen, high = TOP + H * .9, feet = y - scrollY, home = ledges[0]?.dataset.home !== undefined;
    if (home && i > 0 && spot(ledges[0]).screen > high + 40) return ledges[0]; // arriba de todo vuelve a la portada
    if (s < (home && !i ? high : Math.max(high, innerHeight * .34))) {
      for (let k = i + 1; k < ledges.length; k++) { const q = spot(ledges[k]).screen; if (q > high) return q < innerHeight - 12 || (s < high && (move?.kind !== 'rise' || feet < high)) ? ledges[k] : at; }
    } else if (s > innerHeight - 10) {
      for (let k = i - 1; k >= 0; k--) { const q = spot(ledges[k]).screen; if (q < innerHeight * .9) return q > high || move?.kind !== 'glide' || feet > innerHeight ? ledges[k] : at; }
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
    if (move && move.kind !== 'hop') { aim = clamp(aim, s.a, s.b); return; } // ya va en camino
    aim = clamp(x + rand(-H, H), s.a, s.b);
    const kind = up ? 'rise' : dy < H * 1.5 ? 'hop' : 'glide';
    move = { kind, t: kind === 'hop' && !move ? -WINDUP : 0, x0: x, y0: y };
    character.play(kind); sound.play(kind === 'glide' || kind === 'rise' ? kind : 'hop');
  }
  const calm = () => rand(18, 36); // casi siempre está quieto
  function arrive() { move = null; dir = 0; wait = calm(); character.play('land'); sound.play('land'); }

  function travel(dt, s) {
    move.t += dt;
    const down = Math.sign(s.floor - y) || 1, feet = y - scrollY;
    // Acompaña el ritmo del scroll: si queda afuera de la pantalla, apura.
    const behind = down > 0 ? Math.max(0, TOP + H * .75 - feet) : Math.max(0, feet - innerHeight + 20), lead = down > 0 ? Math.max(0, innerHeight * .5 - feet) * 1.7 : Math.max(0, feet - innerHeight * .6) * 1.7, rush = behind * 6 + lead;
    if (move.kind !== 'rise') vy = 0;
    if (move.t < 0) character.hop(move.t / WINDUP); // toma impulso
    else if (move.drop) { // suelta el globo y cae parado
      character.hop(Math.min(.95, .6 + move.t * .5));
      move.t += dt; y = Math.min(s.floor, y + (move.t - .31) * 9 * H * dt); x += (aim - x) * (1 - Math.exp(-6 * dt)); dir *= .9;
      if (y >= s.floor) { y = s.floor; arrive(); }
    } else if (move.kind === 'hop') {
      const high = Math.max(0, move.y0 - s.floor), k = Math.min(1, move.t / (high > H * .4 ? .8 : .62)), up = H * .32 + high * .45;
      x = move.x0 + (aim - move.x0) * k; y = move.y0 + (s.floor - move.y0) * (high ? k : k * k) - up * 4 * k * (1 - k); dir = clamp((aim - move.x0) / 60, -1, 1); character.hop(k);
      if (k === 1) { y = s.floor; arrive(); }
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
      const left = s.floor - y, near = left < Math.max(H * 1.5, Math.abs(x - aim) * .5 + H * .5);
      y += Math.min(Math.max(0, left - Math.abs(x - aim) * .5), v * dt); // no apoya hasta estar arriba de su lugar
      const tx = (near ? aim : side()) + Math.sin(move.t * 1.9) * H * (near ? 0 : .1), was = x;
      x += (tx - x) * (1 - Math.exp((near ? -3.4 : -2.4) * dt)); dir = clamp((x - was) / dt / 160, -.7, .7);
      if (s.floor - y < 1) { y = s.floor; arrive(); }
    }
  }
  function ground(dt, s) {
    y = s.floor;
    if (character.done) { character.play('idle'); wait = calm(); }
    if (character.mode === 'idle' && !reduced && (wait -= dt) < 0) { aim = clamp(x + rand(-H, H), s.a, s.b); wait = calm(); if (Math.abs(aim - x) > H * .3) character.play('walk'); }
    if (character.mode === 'walk') {
      if (aim < s.a || aim > s.b) aim = clamp(aim, s.a, s.b);
      dir = Math.sign(aim - x) * 1.25; x += Math.sign(aim - x) * Math.min(Math.abs(aim - x), 1.3 * unit * size * dt);
      if (Math.abs(aim - x) < 1) { character.play('idle'); wait = calm(); }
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
    const i = ledges.indexOf(at); survey();
    ledges = [...free.keys()];
    ledges.sort((a, b) => spot(a).floor - spot(b).floor);
    if (enter || !at) {
      const l = ledges.find(l => spot(l).screen > TOP + H) || ledges[0], s = spot(l);
      x = (s.a + s.b) / 2; y = Math.max(scrollY + 40, s.floor - H * 1.9); at = null; move = null; size = wanted(l) / 1.2; depart(l);
    } else {
      // Si cambió el lugar libre y quedó tapando algo, salta a donde haya; si no, sigue donde estaba.
      const l = free.has(at) ? at : ledges[clamp(i, 0, ledges.length - 1)], s = spot(l);
      if (!move && (x < s.a - 2 || x > s.b + 2)) depart(l); else at = l;
      onLedge(at.dataset.ledge);
    }
  }

  measure(); refresh(true);
  // El lugar libre cambia con el ancho, la tipografía y las imágenes.
  let later = 0; new ResizeObserver(() => { clearTimeout(later); later = setTimeout(() => { measure(); refresh(false); }, 120); }).observe(document.querySelector('#app'));
  document.fonts?.ready.then(() => refresh(false));
  let last = performance.now();
  requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); const dt = clamp((now - last) / 1000, 0, .05); last = now; step(dt); });
  return { refresh, act() { // mientras hace algo, otro toque no lo reinicia
    if (move || !['idle', 'walk'].includes(character.mode)) return false;
    character.play(at.dataset.ledge); return true;
  } };
}
