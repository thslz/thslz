// Colina del pie, con el mismo acabado que el personaje. Una capa va detrás de él y otra, con unas pocas matas, adelante.
// El viento pasa en ondas: mueve las matas y arrastra luz sobre la ladera. El mouse, el dedo y él mismo también las empujan.
import hillUrl from './sprites/hill.webp';
import tuftUrl from './sprites/tufts.webp';

const PX = 160 / 120; // píxeles de dibujo por píxel de pantalla, igual que el personaje
const AIR = 60, SINK = 11; // lugar para las puntas, y cuánto por debajo del borde se apoya él
const TW = 64, TH = 56, MIN = 820, TALL = .22;
const noise = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const load = src => new Promise(done => { const i = new Image(); i.onload = () => done(i); i.src = src; });

export async function createGrass({ back, front, reduced, where }) {
  const [hill, tufts] = await Promise.all([load(hillUrl), load(tuftUrl)]);
  let W = 0, H = 0, plants = [], base = null, seen = false, last = 0, time = 0;
  const ctx = [back, front].map(c => c.getContext('2d')), hand = { x: -999, y: 0, vx: 0, t: 0 };

  function build() {
    const cw = back.clientWidth, ch = back.clientHeight, w = Math.round(cw * PX), h = Math.round(ch * PX); if (!w || (w === W && h === H)) return;
    W = w; H = h; for (const c of [back, front]) { c.width = W; c.height = H; }
    base = document.createElement('canvas'); base.width = W; base.height = H;
    const b = base.getContext('2d', { willReadFrequently: true }), top = AIR * PX, wide = Math.max(cw, MIN) * PX, tall = (H - top) / TALL * hill.height / hill.width;
    b.drawImage(hill, (W - wide) / 2, top, wide, tall);
    // Perfil de la colina, para plantar cada mata justo sobre el suelo.
    const data = b.getImageData(0, 0, W, H).data, edge = x => { x = Math.max(0, Math.min(W - 1, Math.round(x))); let y = Math.floor(top); while (y < H && data[(y * W + x) * 4 + 3] < 128) y++; return y; };
    plants = [];
    const add = (x, deep, kind, size, near) => { const g = edge(x); plants.push({ x, y: g + 3 + deep * (H - g), kind, size, near, b: 0, v: 0, soft: .75 + noise(x, 3) * .5 }); };
    const n = Math.round(W / 46);
    for (let i = 0; i < n; i++) {
      const x = (i + .15 + noise(i, 1) * .7) * W / n, deep = noise(i, 2) < .4 ? 0 : noise(i, 5) ** 1.3 * .85, off = Math.abs(x - W / 2) / PX;
      if (off < 105 && deep < .3) continue; // el lugar de él queda libre
      const k = noise(i, 7); add(x, deep, k < .14 ? 3 : k < .24 ? 4 : k < .45 ? 0 : k < .65 ? 1 : k < .75 ? 2 : 5, .5 + deep * .45 + noise(i, 8) * .22, false);
    }
    // Dos matas bajas delante de él, para que quede metido en el pasto.
    for (const [dx, k, s] of [[-71, 5, .62], [67, 0, .5]]) { const x = W / 2 + dx * PX; plants.push({ x, y: top + (SINK + 6) * PX, kind: k, size: s, near: true, b: 0, v: 0, soft: 1 }); }
    plants.sort((p, q) => p.y - q.y);
  }
  function draw(dt) {
    if (!W) return;
    time += dt; hand.vx *= Math.exp(-5 * dt);
    const [far, close] = ctx, box = back.getBoundingClientRect(), me = where(), mx = me.x * PX, my = (me.y - box.top) * PX, hx = hand.x * PX, hy = (hand.y - box.top) * PX;
    const push = Math.max(-1.2, Math.min(1.2, hand.vx / 500)), on = me.ground && Math.abs(my - (AIR + SINK) * PX) < 12;
    far.clearRect(0, 0, W, H); close.clearRect(0, 0, W, H); far.drawImage(base, 0, 0);
    // Luz y sombra de nubes que cruzan la ladera despacio.
    far.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 4; i++) {
      const r = H * (.9 + noise(i, 4) * .5), span = W + r * 4, x = (noise(i, 6) * span + time * (26 + i * 5)) % span - r * 2;
      far.save(); far.translate(x, H * (.45 + .35 * noise(i, 9))); far.scale(1.7, .55);
      const g = far.createRadialGradient(0, 0, 0, 0, 0, r), c = i % 2 ? '18,34,12' : '214,226,120', a = i % 2 ? .3 : .2;
      g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); far.fillStyle = g; far.fillRect(-r, -r, r * 2, r * 2); far.restore();
    }
    // Sombra de apoyo: larga cuando está acostado, chica cuando está parado.
    if (on) {
      const half = (me.lying ? 60 : 26) * PX; far.save(); far.translate(mx - (me.lying ? 25 * PX : 0), my); far.scale(1, me.lying ? .1 : .16);
      const g = far.createRadialGradient(0, 0, half * .35, 0, 0, half); g.addColorStop(0, 'rgba(12,22,8,.55)'); g.addColorStop(1, 'rgba(12,22,8,0)');
      far.fillStyle = g; far.beginPath(); far.arc(0, 0, half, 0, 7); far.fill(); far.restore();
    }
    far.globalCompositeOperation = 'source-over';
    for (const p of plants) {
      const gust = Math.sin(p.x * .008 - time * 1.5 + p.y * .01) * .6 + Math.sin(p.x * .021 - time * 2.7) * .25;
      let goal = .1 + gust * .26 * p.soft;
      const dx = p.x - hx, dy = p.y - 14 - hy, near = Math.exp(-(dx * dx + dy * dy * 1.5) / 4200);
      if (near > .02) goal += near * (Math.sign(dx) * .55 + push);
      if (on && p.near) goal += Math.sign(p.x - mx) * .18;
      if (reduced) p.b = goal; else { p.v += ((goal - p.b) * 52 * p.soft - p.v * 6) * dt; p.b += p.v * dt; }
      const c = p.near ? close : far, w = Math.round(TW * p.size), h = Math.round(TH * p.size), x = Math.round(p.x - w / 2), y = Math.round(p.y);
      c.fillStyle = 'rgba(14,26,9,.28)'; c.fillRect(Math.round(p.x - w * .22), y - 1, Math.round(w * .44), 2);
      c.imageSmoothingEnabled = false;
      for (let k = 0; k < h; k += 2) { const t = k / h, s = Math.max(-1, Math.min(1, p.b)) * t * t * h; c.drawImage(tufts, p.kind * TW, TH - (k + 2) / h * TH, TW, 2 / h * TH, x + Math.round(s), y - k - 2 + Math.round(Math.abs(s) * .25), w, 2); }
    }
  }
  function loop(now) {
    if (!seen) return;
    requestAnimationFrame(loop); const dt = Math.min(.04, (now - last) / 1000); if (dt < .012) return; last = now; draw(dt);
  }
  build(); draw(0);
  new ResizeObserver(() => { build(); draw(0); }).observe(back);
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting && !reduced; if (seen && !was) { last = performance.now(); requestAnimationFrame(loop); } }).observe(back);
  addEventListener('pointermove', e => { const t = performance.now(), d = Math.max(8, t - hand.t); if (d < 200) hand.vx += ((e.clientX - hand.x) / d * 1000 - hand.vx) * .35; hand.x = e.clientX; hand.y = e.clientY; hand.t = t; }, { passive: true });
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') hand.x = -999; });
  document.addEventListener('pointerleave', () => { hand.x = -999; });
}
