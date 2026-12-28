// Los agentes de Grok Bot: cinco pelotitas que lo corren de derecha a izquierda por el borde de la sección.
const COLORS = ['#5ed27e', '#f23d44', '#8b8b8b', '#55c6b3', '#3f83fb'], D = 28; // Lemon, Bochini, William, Dexter y Satoshi
export const GAP = 58;

function draw(color) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), r = D / 2; c.width = c.height = D;
  g.beginPath(); g.arc(r, r, r - .5, 0, 7); g.fillStyle = color; g.fill(); g.clip();
  const light = g.createRadialGradient(r * .7, r * .5, 1, r, r, r * 1.15); light.addColorStop(0, 'rgb(255 255 255/.38)'); light.addColorStop(.45, 'rgb(255 255 255/0)'); light.addColorStop(1, 'rgb(0 0 0/.34)');
  g.fillStyle = light; g.fillRect(0, 0, D, D);
  g.strokeStyle = '#141414'; g.lineWidth = 3; g.lineCap = 'round';
  for (const [x, y] of [[6.5, 9], [13, 9.5]]) { g.beginPath(); g.moveTo(x + .8, y - 1.6); g.lineTo(x - .8, y + 2.4); g.stroke(); }
  return c;
}

export function createBots(layer) {
  const box = document.createElement('div'); box.id = 'bots'; box.setAttribute('aria-hidden', 'true');
  const all = COLORS.map(color => { const el = document.createElement('div'), body = draw(color); el.append(body); box.append(el); return { el, body, x: 0 }; });
  let on = false, t = 0; box.hidden = true; layer.append(box);
  return {
    get on() { return on; }, get first() { return all[0].x; },
    start(from) { on = true; t = 0; box.hidden = false; all.forEach((b, i) => { b.x = from + 40 + i * GAP + (i % 2) * 9; }); },
    stop() { on = false; box.hidden = true; },
    step(dt, v, floor) {
      if (!on) return; t += dt;
      all.forEach((b, i) => {
        b.x -= v * dt; const k = Math.abs(Math.sin(t * 8.5 + i * 1.3)), flat = Math.max(0, .3 - k) * .7; // al tocar el piso se aplasta un poco
        b.el.style.transform = `translate(${b.x}px,${floor}px)`; b.el.style.setProperty('--up', k);
        b.body.style.transform = `translateY(${-k * 17}px) rotate(${-6 - k * 8}deg) scale(${1 + flat},${1 - flat})`;
      });
      if (all[all.length - 1].x < -50) this.stop();
    },
  };
}
