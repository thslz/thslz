import clips from './sprites/clips.json';

// El personaje es una serie de videos cortos generados con IA y pasados a sprites de baja definición.
// Cada hoja tiene los cuadros en grilla; x e y van del punto de apoyo entre los pies a la esquina del cuadro, y feet dice dónde apoya cada pie.
const urls = import.meta.glob(['./sprites/*.webp', '!./sprites/robot.webp'], { eager: true, query: '?url', import: 'default' });
const PX = 160 / 1.8, W = 216, H = 226, FLOOR = 8; // el personaje mide 160 px, que son 1,8 unidades
export const GRIP = -clips.held.y / PX; // de los pies a la punta de la capucha, de donde lo levantan
export const PUNCH = { tall: -clips.punch.y / PX, side: clips.punch.fist / PX }; // el puño en alto: a qué altura y a qué costado queda
export const FRAME = { w: W / PX, h: H / PX, floor: FLOOR / PX, height: 1.8 };

const ORDER = ['idle', 'hop', 'wave', 'punch', 'glide', 'held', 'walk', 'dance', 'rise', 'laptop', 'sit', 'read', 'lie', 'rest', 'juggle'];
export const DAILY = ['point', 'phone', 'coin', 'dice', 'map']; // solo están en Personal: se bajan recién al abrirla
const RATE = { walk: 22, lie: 28, up: 46, sit: 15, stand: 40 }, ONCE = ['wave', 'dance', 'juggle', 'laptop', 'land', 'lie', 'up', 'sit', 'stand', ...DAILY];
const BACK = { up: 'lie', stand: 'sit' }; // se levanta: la misma toma al revés
const AIR = [11, 37], LAND = 32; // cuadros del salto que van en el aire, y velocidad del aterrizaje
const length = name => name === 'land' ? (clips.hop.n - AIR[1]) / LAND : BACK[name] ? clips[BACK[name]].n / RATE[name] : clips[name].n / (RATE[name] || clips[name].fps);

export async function createCharacter(canvas) {
  const ctx = canvas.getContext('2d'), sheets = {};
  canvas.width = W; canvas.height = H;
  const load = async name => { const img = new Image(); img.src = urls[`./sprites/${name}.webp`]; await img.decode(); sheets[name] = img; };
  await Promise.all(ORDER.slice(0, 4).map(load));
  (async () => { for (const name of ORDER.slice(4)) await load(name).catch(() => {}); })(); // el resto, de a uno y sin apuro

  let asked = false;
  const loadDaily = async () => { if (asked) return; asked = true; for (const name of DAILY) await load(name).catch(() => {}); };

  let name = 'idle', t = 0, jump = 0, left = false, mirror = false, drawn = '';
  function frame(still) {
    if (name === 'hop') return ['hop', jump < 0 ? Math.floor((1 + jump) * AIR[0]) : AIR[0] + Math.floor(Math.min(.999, jump) * (AIR[1] - AIR[0]))];
    if (name === 'punch') return sheets.punch ? ['punch', 0] : ['hop', 24];
    if (name === 'land') return ['hop', Math.min(clips.hop.n - 1, AIR[1] + Math.floor(t * LAND))];
    const back = BACK[name]; if (back) return sheets[back] ? [back, Math.max(0, clips[back].n - 1 - Math.floor(t * RATE[name]))] : ['idle', 0];
    const c = clips[name], i = Math.floor(t * (RATE[name] || c.fps));
    if (still && name === 'read' && sheets.read) return ['read', 0];
    if (!sheets[name] || (still && !ONCE.includes(name))) return ['idle', 0];
    return [name, ONCE.includes(name) ? Math.min(c.n - 1, i) : i % c.n];
  }
  return {
    get mode() { return name; }, loadDaily, ready: n => !!sheets[n],
    // Cuánto de acostado está, de 0 a 1: recién empieza cuando el cuerpo baja al piso y termina cuando apoya la espalda.
    get low() {
      if (name === 'rest') return 1; if (name !== 'lie' && name !== 'up') return 0;
      const i = frame()[1], k = Math.min(1, Math.max(0, (i - 26) / 14)); return k * k * (3 - 2 * k);
    },
    get done() { return ONCE.includes(name) && t >= length(name); },
    play(mode) { if (mode !== name || ONCE.includes(mode)) { const from = BACK[mode] === name ? frame()[1] : -1; name = mode; t = from < 0 ? 0 : (clips[BACK[mode]].n - 1 - from) / RATE[mode]; jump = 0; } },
    face(right) { mirror = right; }, // los videos miran a la izquierda
    hop(k) { jump = k; }, // de -1 a 0 toma impulso, de 0 a 1 está en el aire
    step(dt, heading = 0, still = false) {
      t += dt;
      if (heading) left = heading < 0;
      const [sheet, i] = frame(still), c = clips[sheet], flip = sheet === 'walk' ? left : mirror, air = ['hop', 'punch', 'glide', 'rise', 'held'].includes(name) && !(name === 'hop' && jump < 0);
      const id = `${sheet} ${i} ${flip} ${air}`; if (id === drawn) return; drawn = id;
      ctx.clearRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, H - FLOOR);
      if (flip) ctx.scale(-1, 1);
      // Una sombra debajo de cada pie, más clara cuanto más se levanta.
      if (!air) for (const [fx, half, fy, near] of c.feet[i]) { ctx.fillStyle = `rgb(0 0 0/${.3 * near})`; ctx.beginPath(); ctx.ellipse(fx, fy, half, 3, 0, 0, 7); ctx.fill(); }
      ctx.drawImage(sheets[sheet], i % c.cols * c.w, Math.floor(i / c.cols) * c.h, c.w, c.h, c.x, c.y, c.w, c.h);
      ctx.restore();
    },
  };
}
