import { FRAME, GRIP, PUNCH, DAILY } from './character.js';
import { createBots } from './bots.js';

// Mueve al personaje por la página, en coordenadas del documento: el scroll lo lleva pegado a su piso.
// Entre pisos no cae: salta si está cerca, si está lejos baja con paraguas, y sube con un globo.
const TOP = 64, WINDUP = .2, rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createRoamer({ character, el, reduced, sound, pace, block, onLedge, onPoint }) {
  let ledges = [], H = 0, unit = 0, size = 1, at = null, x = 0, y = 0, dir = 0, aim = 0, wait = 1.5, soon = 0;
  let move = null, vy = 0, vx = 0, held = null, swing = 0, spin = 0, back = false, seen = scrollY, rolled = 0, rush = 0, bump = null, tour = false, flee = null; const bots = createBots(el.parentElement); // move: { kind, t, x0, y0 }; held: dónde está el mouse mientras lo levantan de la campera; swing: balanceo, en grados

  function measure() {
    H = 120; unit = H * 1.2 / FRAME.height; // se dibuja al tamaño máximo y se achica
    el.style.width = FRAME.w * unit + 'px'; el.style.height = FRAME.h * unit + 'px';
  }
  const wanted = () => innerWidth < 700 ? .84 : 1;
  // Mide qué parte de cada piso tiene lugar vacío para el cuerpo: nunca se para delante de textos, botones ni imágenes.
  const free = new Map(), edgeOf = (l, r) => l.dataset.edge === 'bottom' ? r.bottom : r.top;
  function survey() {
    const app = document.querySelector('#app'), solid = [...app.querySelectorAll('button:not(.wall button), a')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect());
    const words = document.createTreeWalker(app, NodeFilter.SHOW_TEXT), range = document.createRange();
    while (words.nextNode()) if (words.currentNode.data.trim() && words.currentNode.parentElement.offsetParent) { range.selectNodeContents(words.currentNode); if (!words.currentNode.parentElement.closest('[inert],.wall')) solid.push(...range.getClientRects()); }
    free.clear();
    for (const l of document.querySelectorAll('[data-ledge]')) {
      if (!l.offsetParent) continue;
      const r = l.getBoundingClientRect(), y = edgeOf(l, r), tall = H * wanted() * .97, pad = H * wanted() * (l.dataset.ledge === 'lie' ? .42 : .3);
      if (l.dataset.ledge === 'walk') { free.set(l, { a: r.width / 2, b: r.width / 2 }); continue; } // corre en el lugar, centrado debajo del carrusel
      let from = r.left, best = [0, 0];
      const blocks = solid.filter(q => q.width > 1 && q.bottom > y - tall && q.top < y - 2 && q.right > r.left && q.left < r.right).sort((p, q) => p.left - q.left);
      for (const q of [...blocks, { left: r.right, right: r.right }]) { if (q.left - from > best[1] - best[0]) best = [from, q.left]; from = Math.max(from, q.right); }
      if ('home' in l.dataset) best = [r.left, r.left + pad * 2]; // en la portada queda alineado con el nombre
      if ('end' in l.dataset) best[0] = Math.max(best[0], best[1] - pad * 2); // en los títulos, siempre contra el borde derecho y mirando a la izquierda
      if (l.dataset.ledge === 'lie') { const mid = (best[0] + best[1]) / 2; best = [mid - pad, mid + pad]; } // en la cima, entre el nombre y las redes
      if (best[1] - best[0] >= pad * 2 - 1) free.set(l, { a: best[0] + pad - r.left, b: best[1] - pad - r.left });
    }
  }
  function spot(l) {
    const r = l.getBoundingClientRect(), screen = edgeOf(l, r), f = free.get(l);
    return { a: r.left + f.a, b: r.left + f.b, screen, floor: screen + scrollY };
  }
  // Si el próximo piso todavía no se ve, espera flotando en el margen que le quede del lado de su destino.
  const side = () => { const r = document.querySelector('.bar').getBoundingClientRect(); return aim < innerWidth / 2 ? Math.max(r.left - H * .6, H * .34) : Math.min(r.right + H * .6, innerWidth - H * .34); };
  // Todo movimiento de costado es suave: arranca y frena de a poco y nunca pasa de una velocidad tranquila.
  function drift(tx, dt) {
    const top = H * (back ? 3.2 : .8 + Math.min(3.2, rush / 350)), // si lo soltaron lejos, vuelve más rápido
       want = clamp((tx - x) * (1.5 + Math.min(2.5, rush / 500)), -top, top);
    vx += (want - vx) * (1 - Math.exp(-3.5 * dt)); x += vx * dt; dir = clamp(vx / 160, -.7, .7);
  }

  // Sin margen al costado (celular) no espera flotando sobre el texto: se queda en su piso hasta que se vea el próximo.
  // Tampoco espera flotando para ir al carrusel: ahí aparece directamente caminando.
  const wide = l => l?.dataset.ledge === 'walk', tight = (l = at) => innerWidth < 860 || wide(l);
  // Elige de a un piso por vez, en el sentido del scroll. En viaje, solo se da vuelta si el otro piso ya se ve o si quedó afuera de la pantalla.
  function pick() {
    const i = ledges.indexOf(at), s = spot(at).screen, high = TOP + H * .9, feet = y - scrollY, home = ledges[0]?.dataset.home !== undefined;
    if (scrollY <= 8 && spot(ledges[0]).screen < innerHeight - 12) return ledges[0]; // sin scroll se queda en el primer lugar
    // En Personal el scroll se reparte parejo entre los temas: arranca arriba, con el primer scroll baja al primero y pasa por todos.
    if (ledges[0] && 'intro' in ledges[0].dataset) {
      const end = document.documentElement.scrollHeight - innerHeight, stops = ledges.filter(l => l.dataset.ledge !== 'lie');
      if (end - scrollY <= 48) return ledges[ledges.length - 1];
      const from = spot(ledges[0]).floor + 1, focus = from + (spot(stops[stops.length - 1]).floor - 60 - from) * Math.min(1, scrollY / Math.max(1, end * .82));
      const seen = l => spot(l).screen > high && spot(l).screen < innerHeight - 12, k = stops.findIndex(l => spot(l).floor > focus), l = stops[k];
      return seen(l) ? l : k > 0 && seen(stops[k - 1]) ? stops[k - 1] : stops.find(seen) || at;
    }
    if (ledges.length > 1 && scrollY + innerHeight > document.documentElement.scrollHeight - 48) return ledges[ledges.length - 1]; // al final descansa en el pie
    if (home && i > 0 && spot(ledges[0]).screen > high + 16) return ledges[0]; // arriba de todo vuelve a la portada
    const wall = ledges.find(wide), w = wall && spot(wall).screen; // con el carrusel a la vista, siempre está ahí
    // Los hitos están pegados al carrusel: levanta el trofeo ahí hasta que ese borde pasa la mitad de la pantalla.
    const cup = ledges.find(l => l.dataset.ledge === 'trophy'), c = cup && spot(cup).screen;
    if (cup && (i || s < high) && c > high && c > innerHeight * (at === cup ? .42 : .52) && c < innerHeight - 12) return cup;
    if (wall && (i || !home) && w > (at === wall ? high : TOP + H * 1.3) && w < innerHeight - 12) return wall;
    if (s < ((home && !i) || at === wall ? high : Math.max(high, innerHeight * .34))) {
      for (let k = i + 1; k < ledges.length; k++) { const q = spot(ledges[k]).screen; if (q > high) return q < innerHeight - 12 || (!tight(ledges[k]) && s < high && (move?.kind !== 'rise' || feet < high)) ? ledges[k] : at; }
    } else if (s > innerHeight - 10) {
      for (let k = i - 1; k >= 0; k--) { const q = spot(ledges[k]).screen; if (q < innerHeight * .9) return q > high || (!k && (tight(ledges[1]) || move?.kind !== 'glide')) /* portada a medio tapar: si ya va bajando no vuelve, o quedaría yendo y viniendo */ || (!tight(ledges[k]) && move?.kind !== 'glide') || !tight(ledges[k]) && feet > innerHeight ? ledges[k] : at; }
    }
    return at;
  }
  const middle = s => (s.a + s.b) / 2 + (down() ? H * .22 : 0); // acostado, el cuerpo queda centrado
  // Mira siempre hacia el centro de la página, nunca hacia el margen.
  const down = () => at?.dataset.ledge === 'lie', look = px => character.face(!down() && px < innerWidth / 2), RISE = { lie: 'up', rest: 'up', up: 'up', sit: 'stand', read: 'stand', stand: 'stand' }, lying = () => character.mode in RISE && !(character.mode === RISE[character.mode] && character.done);
  const doing = l => l.dataset.ledge === 'read' ? 'sit' : l.dataset.ledge; // para leer primero se sienta
  const top = l => l && ('home' in l.dataset || 'intro' in l.dataset); // el primer lugar de cada solapa: cada vez que vuelve, saluda
  const perform = l => { if (doing(l) === 'bots') return scare(); character.play(doing(l)); if (doing(l) === 'point') onPoint(); }; // en Personal señala la foto y lo dice
  const able = l => doing(l) === 'bots' ? character.ready('walk') && !bots.on && !reduced : character.ready(doing(l));
  let encore = false, chased = null; // chased: el borde por donde corren los bots
  function depart(l) {
    const s = spot(l), dy = s.floor - y; at = l; bump = null; if (flee) { flee = null; x = clamp(x, H * .4, innerWidth - H * .4); } onLedge(l.dataset.ledge);
    if (reduced) { y = s.floor; x = middle(s); look(x); character.play(down() ? 'rest' : 'idle'); return; }
    const up = dy < 0 && dy < -H * 1.1;
    if (move && move.kind !== 'hop' && (dy < 0) !== (move.kind === 'rise')) { // cambió el sentido del scroll
      const kind = dy < 0 ? 'rise' : 'glide'; aim = clamp(x, s.a, s.b); look(aim); move = { kind, t: 0, x0: x, y0: y }; character.play(kind); sound.play(kind); return;
    }
    if (move && move.kind !== 'hop') { aim = clamp(aim, s.a, s.b); look(aim); return; } // ya va en camino
    aim = down() ? middle(s) : clamp(x + rand(-H, H), s.a, s.b); look(aim);
    const kind = up ? 'rise' : dy < H * 1.5 ? 'hop' : 'glide';
    move = { kind, t: kind === 'hop' && !move ? -WINDUP : 0, x0: x, y0: y };
    character.play(kind); sound.play(kind === 'glide' || kind === 'rise' ? kind : 'hop');
  }
  const calm = () => rand(18, 36); // casi siempre está quieto
  function arrive() { tour = down() && 'intro' in ledges[0].dataset; move = null; back = false; vx = vy = 0; dir = 0; wait = down() ? 0 : calm(); soon = top(at) ? .25 : ['trophy', 'laptop', 'read', 'juggle', 'bots', ...DAILY].includes(at.dataset.ledge) ? .7 : 0; character.play('land'); sound.play('land'); }

  function travel(dt, s) {
    move.t += dt;
    const down = Math.sign(s.floor - y) || 1;
    // Si el scroll lo dejó afuera de la pantalla no corre: reaparece por el borde, ya cerca de su destino, y sigue despacio.
    if (move.kind === 'glide' || move.kind === 'rise') {
      const f = y - scrollY, edge = down > 0 ? -2 : innerHeight + H * 1.35;
      if (down > 0 ? f < edge - 2 && s.screen > edge : f > edge + 2 && s.screen < edge) { y = scrollY + edge; x = clamp(aim + H * .4 * Math.sin(move.t * 9), s.a, s.b); vx = vy = 0; }
    }
    const feet = y - scrollY, calmly = 1.25 * unit; // misma velocidad para subir y bajar
    const lead = down > 0 ? innerHeight * (at.dataset.ledge === 'lie' ? .75 : .4) - feet : feet - innerHeight * .45, hurry = Math.min(1, rush / 900), pace = calmly + clamp(lead * (.3 + 1.7 * hurry), 0, H * (.7 + 4.3 * hurry)) + H * 1.6 * hurry;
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
      const goal = s.floor - H * .3, left = y - goal, hold = !tight() && s.screen < TOP && feet < innerHeight * .5;
      const room = Math.max(0, left - Math.abs(x - aim) * .6); // no llega antes de estar arriba de su lugar
      vy += ((hold ? 0 : Math.min(pace * Math.min(1, move.t / .9), room * 2.4 + (room ? 8 : 0))) - vy) * (1 - Math.exp(-3.5 * dt));
      y -= Math.min(room, vy * dt + Math.max(0, -rolled)); drift((hold ? side() : aim) + Math.sin(move.t * 1.5) * H * .08, dt);
      if (left < 3 && Math.abs(x - aim) < H * .25) { move = { kind: 'hop', t: .31, x0: x, y0: y, drop: true }; character.play('hop'); }
    } else {
      const hold = !tight() && s.screen > innerHeight && feet > innerHeight * .55; // espera flotando si el piso aún no se ve
      const left = s.floor - y, room = Math.max(0, left - Math.abs(x - aim) * .6);
      if (move.t < .35) y -= H * .9 * (.35 - move.t) * dt * 4;
      vy += ((hold ? 0 : pace * Math.min(1, move.t / .6)) - vy) * (1 - Math.exp(-3.5 * dt));
      y += Math.min(room, vy * dt + Math.max(0, rolled)); // el scroll lo lleva: no se queda atrás
      drift((hold ? side() : aim) + Math.sin(move.t * 1.5) * H * (left < H ? 0 : .08), dt);
      if (s.floor - y < 1) { y = s.floor; arrive(); }
    }
  }
  // En el carrusel, al tocarlo salta con el puño en alto y le pega de abajo a la tarjeta que tiene encima.
  const fist = () => x + PUNCH.side * unit * size * (x < innerWidth / 2 ? -1 : 1);
  const UP = .19, FALL = .27;
  function jump(dt, s) {
    const t = bump.t += dt, up = Math.min(1, t / UP), fall = Math.min(1, (t - UP) / FALL); x += (s.a - x) * (1 - Math.exp(-6 * dt)); dir = 0;
    if (t < 0) { y = s.floor; character.hop(t / WINDUP); return; }
    if (character.mode !== 'punch') character.play('punch');
    if (up < 1) { y = s.floor - bump.high * up * (1.6 - .6 * up); return; }
    if (!bump.hit) { bump.hit = true; block(fist()).knock(); sound.play('bump'); }
    y = s.floor - bump.high * (1 - fall * fall);
    if (fall === 1) { bump = null; character.play('land'); sound.play('land'); }
  }
  // En Construir con IA lo corren sus propios bots: se asusta, escapa por todo el borde y, cuando pasó el último, vuelve a su lugar por el otro lado.
  const quick = () => clamp(innerWidth * .4, 250, 620);
  function scare() { flee = { step: 'wait', t: 0, home: x, v: 0 }; chased = at; bots.start(innerWidth); }
  function run(dt, s) {
    y = s.floor; dir = 0; const f = flee; f.t += dt;
    if (f.step === 'wait') { if (bots.first < Math.min(x + H * 2.1, innerWidth + 8)) { f.step = 'jump'; f.t = 0; character.play('hop'); sound.play('hop'); } return; }
    if (f.step === 'jump') {
      const k = Math.min(1, f.t / .34); character.hop(k); y -= H * .26 * 4 * k * (1 - k);
      if (k === 1) { f.step = 'away'; character.play('walk'); } return;
    }
    dir = -1;
    if (f.step === 'away') {
      f.v += (quick() * 1.06 - f.v) * (1 - Math.exp(-9 * dt)); x -= f.v * dt;
      if (x < -H * .6) { x = -H * .6; if (!bots.on) { f.step = 'back'; x = innerWidth + H * .6; } } return;
    }
    const left = x - f.home; f.v = Math.min(quick() * .8, Math.max(60, left * 4)); x -= Math.min(left, f.v * dt); // frena de a poco
    if (x <= f.home + .5) { x = clamp(f.home, s.a, s.b); flee = null; dir = 0; look(x); character.play('idle'); wait = calm(); }
  }
  function ground(dt, s) {
    if (flee) return run(dt, s);
    if (bump) return jump(dt, s);
    y = s.floor;
    if (character.done) {
      if (character.mode === 'lie') character.play('rest'); else if (character.mode === 'sit') character.play('read');
      else if (character.mode === 'up' && encore) { encore = false; character.play('dance'); }
      else { character.play('idle'); wait = down() ? 0 : calm(); }
    }
    // Debajo de la pared camina al ritmo de las imágenes.
    if (at.dataset.ledge === 'walk') {
      const v = reduced ? 0 : pace(); x += (s.a - x) * (1 - Math.exp(-6 * dt)); dir = character.mode === 'walk' ? Math.sign(v) : 0;
      if (character.mode === 'idle' && v) character.play('walk'); else if (character.mode === 'walk' && !v) character.play('idle');
      return;
    }
    // En Experiencia abre la compu y en Estudios se sienta a leer, apenas llega; en la portada saluda y solo baila si lo tocan.
    if (soon && character.mode === 'idle' && !reduced && able(at) && (soon -= dt) <= 0) { soon = 0; if ('home' in at.dataset) { character.play('wave'); } else perform(at); return; }
    // En el pie de página se acuesta a descansar.
    if (tour && character.mode === 'idle' && !reduced && character.ready('map')) { tour = false; character.play('map'); return; } // en Personal primero mira el mapa: el último tema es viajar
    if (down() && character.mode === 'idle' && !reduced) { if ((wait -= dt) < 0) character.play('lie'); return; }
    if (character.mode === 'idle' && !reduced && (wait -= dt) < 0) { aim = clamp(x + rand(-H, H), s.a, s.b); wait = calm(); if (Math.abs(aim - x) > H * .3) character.play('walk'); }
    if (character.mode === 'walk') {
      if (aim < s.a || aim > s.b) aim = clamp(aim, s.a, s.b);
      dir = Math.sign(aim - x) * 1.25; x += Math.sign(aim - x) * Math.min(Math.abs(aim - x), 1.3 * unit * size * dt);
      if (Math.abs(aim - x) < 1) { look(x); character.play('idle'); wait = calm(); }
    } else { dir = 0; x = clamp(x, s.a, s.b); }
  }
  // Colgado de la capucha: la punta queda en el mouse y el cuerpo se balancea según cómo lo mueven.
  function hang(dt) {
    const tall = GRIP * unit * size, k = 1 - Math.exp(-22 * dt), ox = x;
    x += (held.x - x) * k; y += (held.y + scrollY + tall - y) * k;
    vx += ((x - ox) / Math.max(dt, .001) - vx) * (1 - Math.exp(-12 * dt));
  }
  function sway(dt) {
    if (reduced) return;
    const to = held ? clamp(vx * .05, -42, 42) : 0; spin += ((to - swing) * (held ? 70 : 160) - spin * (held ? 5 : 18)) * dt; swing += spin * dt;
    if (!held && Math.abs(swing) < .1 && Math.abs(spin) < 1) swing = spin = 0;
  }
  function step(dt) {
    // Cuánto se movió la página en este cuadro y qué tan apurado viene el scroll: se nota enseguida y se va de a poco.
    rolled = scrollY - seen; seen = scrollY; const fast = Math.min(4000, Math.abs(rolled) / Math.max(dt, .008)); rush += (fast - rush) * (1 - Math.exp(-(fast > rush ? 14 : 1.6) * dt));
    sway(dt);
    const next = held ? at : pick();
    if (next !== at) { if (!move && lying() && !reduced && rush < 700 && Math.abs(spot(at).screen - innerHeight / 2) < innerHeight / 2 + 40) { encore = false; const rise = RISE[character.mode]; if (character.mode !== rise) character.play(rise); } else depart(next); } // antes de irse se levanta
    const s = spot(at); held ? hang(dt) : move ? travel(dt, s) : ground(dt, s);
    el.dataset.mode = held ? 'held' : move ? move.kind : 'ground';
    size += (wanted() / 1.2 - size) * (1 - Math.exp(-4 * dt));
    // Debajo de la pared, cuanto más rápido pasan las imágenes más rápido corre, siempre derecho.
    const v = !move && !held && at.dataset.ledge === 'walk' && character.mode === 'walk' ? pace() : flee && !move ? flee.v : 0;
    if (bots.on) bots.step(dt, quick() * (flee?.step === 'wait' ? .75 : flee && x > 0 ? clamp((bots.first - x) / (H * .62) - .45, .08, 1) : 1), chased ? spot(chased).floor : 0); // le pisan los talones, sin alcanzarlo
    const fx = FRAME.w * unit / 2, fy = (FRAME.h - FRAME.floor) * unit;
    el.style.transform = `translate3d(${x - fx * size}px,${y - fy * size}px,0) scale(${size})${swing ? ` translate(${fx}px,${fy - GRIP * unit}px) rotate(${swing}deg) translate(${-fx}px,${GRIP * unit - fy}px)` : ''}`;
    character.step(dt, dir, reduced, flee && v ? Math.max(500, v * 1.5) : v); // si lo persiguen, corre siempre
  }
  function refresh(enter, hello) {
    if (enter) { held = bump = flee = null; bots.stop(); }
    const i = ledges.indexOf(at); survey(); if (chased && !free.has(chased)) { chased = flee = null; bots.stop(); } // cambió el idioma o la solapa: ese borde ya no está
    ledges = [...free.keys()];
    ledges.sort((a, b) => spot(a).floor - spot(b).floor);
    if (enter || !at) {
      const l = ledges.find(l => spot(l).screen > TOP + H) || ledges[0], s = spot(l);
      x = middle(s); y = Math.max(scrollY + 40, s.floor - H * 1.9); at = null; move = null; size = wanted() / 1.2; soon = 0;
      // Al abrir el sitio ya está parado en la portada y saluda.
      if (hello && 'home' in l.dataset) { at = l; y = s.floor; look(x); onLedge(l.dataset.ledge); wait = calm(); if (!reduced) character.play('wave'); } else depart(l);
    } else {
      // Si cambió el lugar libre y quedó tapando algo, salta a donde haya; si no, sigue donde estaba.
      const l = free.has(at) ? at : ledges[clamp(i, 0, ledges.length - 1)], s = spot(l);
      if (held) at = l; else if (!move && !flee && (x < s.a - 2 || x > s.b + 2)) depart(l); else at = l;
      onLedge(at.dataset.ledge);
    }
  }

  measure(); refresh(true, true);
  // El lugar libre cambia con el ancho, la tipografía y las imágenes.
  let later = 0; new ResizeObserver(() => { clearTimeout(later); later = setTimeout(() => { measure(); refresh(false); }, 120); }).observe(document.querySelector('#app'));
  document.fonts?.ready.then(() => refresh(false));
  let last = performance.now();
  requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); const dt = clamp((now - last) / 1000, 0, .05); last = now; step(dt); });
  return { refresh, where: () => ({ x, y: y - scrollY, ground: !move && !held, low: character.low }), lift(px, py) {
    if (!at || held) return false;
    held = { x: px, y: py }; move = bump = flee = null; soon = 0; encore = false; dir = 0; vx = vy = 0; onLedge(at.dataset.ledge, true); character.play('held'); sound.play('hop'); return true;
  }, carry(px, py) { if (held) { held.x = px; held.y = py; } }, release() {
    if (!held) return; held = null; vx = vy = 0; back = true; const s = spot(at), dy = s.floor - y; depart(at); // vuelve con paraguas o con globo
    if (!reduced && dy >= 0 && dy < H * 3 && Math.abs(aim - x) < H * 2) { move = { kind: 'hop', t: .31, x0: x, y0: y, drop: true }; character.play('hop'); } // si está cerca, cae ahí nomás
  }, act() { // mientras hace algo, otro toque no lo reinicia
    if (!move && character.mode === 'rest') { encore = true; character.play('up'); return true; }
    if (!move && character.mode === 'read') { character.play('stand'); return true; }
    if (!move && at.dataset.ledge === 'walk') {
      if (bump || held || reduced) return false;
      bump = { t: -WINDUP * .6, hit: false, high: clamp(spot(at).screen - PUNCH.tall * unit * size - block(fist()).bottom, H * .1, H * .8) }; character.play('hop'); character.hop(-.6); return true;
    }
    if (move || down() || flee || !['idle', 'walk'].includes(character.mode) || !able(at)) return false;
    soon = 0; perform(at); return true;
  } };
}
