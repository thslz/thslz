// Cada acción devuelve la pose del personaje en el segundo `t`.
// Ángulos en radianes. El personaje mira hacia +Z; x negativo lleva un miembro hacia adelante.
// Cuando llegue el modelo final, estas mismas claves van a nombrar sus animaciones.
const { sin, cos, abs, max, min, PI } = Math;
const ease = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

// Jueguitos: cada toque dice con qué parte del cuerpo, y cuántos segundos vuela la pelota hasta ahí.
const SPOT = { R: [-.085, .33, .43], L: [.085, .33, .43], KR: [-.1, 1, .31], KL: [.1, 1, .31], H: [0, 1.95, .1], hands: [0, 1.06, .34] };
let clockT = 0;
const touches = [['hands', .45], ['R', .52], ['L', .66], ['R', .64], ['KL', .78], ['KR', .62], ['R', .6], ['H', .98], ['H', .66], ['L', .86], ['R', .64], ['L', .7], ['hands', .72]]
  .map(([part, fly]) => ({ part, fly, at: clockT += fly, p: SPOT[part] }));
const JUGGLE = clockT + .5;
const bell = (u, before, after) => { const k = u < 0 ? u / before : u / after; return abs(k) >= 1 ? 0 : cos(k * PI / 2) ** 2; };

export const ballAt = t => {
  const i = touches.findIndex(q => q.at > t);
  if (i <= 0) { const p = SPOT.hands; return { x: p[0], y: p[1], z: p[2], spin: i ? touches.at(-1).at * 5 : touches[0].at * 5 }; }
  const a = touches[i - 1], b = touches[i], f = (t - a.at) / b.fly, h = 7.2 * b.fly * b.fly / 8, mix = k => a.p[k] + (b.p[k] - a.p[k]) * f;
  return { x: mix(0), y: mix(1) + 4 * h * f * (1 - f), z: mix(2), spin: t * 5 };
};

export const actions = {
  idle: t => ({
    chest: [.02 + sin(t * 1.8) * .015, 0, 0],
    armL: [.05, 0, .2], armR: [.05, 0, -.2], elbowL: [-.22, 0, 0], elbowR: [-.22, 0, 0],
    legL: [0, 0, .05], legR: [0, 0, -.05],
  }),

  walk: t => {
    const p = t * 5.2, s = sin(p);
    return {
      chest: [.06, s * .1, 0], hips: [0, -s * .08, 0],
      legL: [-s * .55, 0, .02], legR: [s * .55, 0, -.02],
      kneeL: [.12 + max(0, cos(p)) * .85, 0, 0], kneeR: [.12 + max(0, -cos(p)) * .85, 0, 0],
      armL: [s * .5, 0, .17], armR: [-s * .5, 0, -.17], elbowL: [-.4, 0, 0], elbowR: [-.4, 0, 0],
    };
  },

  hop: t => ({
    chest: [.2, 0, 0], armL: [-.9, 0, .9], armR: [-.9, 0, -.9], elbowL: [-.6, 0, 0], elbowR: [-.6, 0, 0],
    legL: [-.95 + t, 0, .08], legR: [-.3 + t * .4, 0, -.08], kneeL: [1.3 - t, 0, 0], kneeR: [1 - t * .8, 0, 0], footL: [.2, 0, 0], footR: [.3, 0, 0],
  }),

  // Agarrado del paraguas, con las piernas balanceándose.
  glide: t => {
    const s = sin(t * 1.9);
    return {
      chest: [.04, 0, -.05 + s * .06], head: [.22, 0, .08], armR: [-.12, 0, -2.95 - s * .06], elbowR: [-.05, 0, 0], armL: [.15, 0, .45 + s * .15], elbowL: [-.5, 0, 0],
      legL: [-.35 + s * .18, 0, .05], legR: [-.02 + s * .22, 0, -.04], kneeL: [.7, 0, 0], kneeR: [.35 - s * .15, 0, 0], footL: [.45, 0, 0], footR: [.45, 0, 0],
    };
  },

  // Sube flotando con un globo: el cuerpo cuelga y se mece.
  rise: t => {
    const s = sin(t * 1.7), c = sin(t * 1.7 - .7);
    return {
      chest: [.03, s * .08, -.04 + s * .05], head: [-.28, 0, .06], armR: [-.1, 0, -2.98 - s * .05], elbowR: [-.04, 0, 0], armL: [.08, 0, .3 + c * .12], elbowL: [-.35, 0, 0],
      legL: [.06 + c * .16, 0, .04], legR: [-.14 + c * .2, 0, -.04], kneeL: [.3 - c * .12, 0, 0], kneeR: [.5 + c * .12, 0, 0], footL: [.55, 0, 0], footR: [.55, 0, 0],
    };
  },

  // `d` es la distancia recorrida: si se frena, queda colgado quieto.
  climb: d => {
    const s = sin(d * 7);
    return {
      chest: [.05, s * .12, 0], head: [-.12, 0, 0],
      armL: [-2.5 + s * .4, 0, .15], armR: [-2.5 - s * .4, 0, -.15], elbowL: [-.45 - s * .4, 0, 0], elbowR: [-.45 + s * .4, 0, 0],
      legL: [-.75 - s * .4, 0, .18], legR: [-.75 + s * .4, 0, -.18], kneeL: [1.15 + s * .4, 0, 0], kneeR: [1.15 - s * .4, 0, 0], footL: [.1, 0, 0], footR: [.1, 0, 0],
    };
  },

  land: t => {
    const k = 1 - ease(t, .1, .5);
    return {
      chest: [.35 * k, 0, 0], head: [-.25 * k, 0, 0], armL: [.5 * k, 0, .2 + .6 * k], armR: [.5 * k, 0, -.2 - .6 * k], elbowL: [-.3, 0, 0], elbowR: [-.3, 0, 0],
      legL: [-.6 * k, 0, .08], legR: [-.6 * k, 0, -.08], kneeL: [1.05 * k, 0, 0], kneeR: [1.05 * k, 0, 0],
    };
  },

  dance: t => {
    const b = t * 2 * PI * .95, s = sin(b), d = abs(s), up = sin(b / 4) > 0;
    const high = [-2.5 + s * .25, 0, .35], low = [-.5, 0, .5 + s * .2];
    const [l, r] = up ? [high, low] : [low, high];
    return {
      x: s * .07, turn: ease(t % 6.3, 4.2, 5) * 2 * PI,
      hips: [0, s * .25, s * .13], chest: [.05, -s * .3, -s * .16], head: [d * .16, 0, s * .12],
      armL: l, armR: [r[0], 0, -r[2]], elbowL: [-.9 - d * .5, 0, 0], elbowR: [-.9 - d * .5, 0, 0],
      legL: [-.28 - max(0, s) * .3, 0, .12], legR: [-.28 - max(0, -s) * .3, 0, -.12],
      kneeL: [.55 + max(0, s) * .5, 0, 0], kneeR: [.55 + max(0, -s) * .5, 0, 0],
    };
  },

  juggle: t => {
    const w = { R: 0, L: 0, KR: 0, KL: 0, H: 0 }, back = { R: 0, L: 0 }; let dip = 0;
    for (const { part, at } of touches) {
      const u = t - at;
      if (part === 'hands') continue;
      w[part] = max(w[part], bell(u, .3, .34)); dip = max(dip, bell(u + .24, .2, .24)); // se agacha un poco antes de cada toque
      if (part in back) back[part] = max(back[part], bell(u + .2, .18, .2)); // el pie va atrás antes de patear
    }
    const hold = max(1 - ease(t, .35, .75), ease(t, JUGGLE - .95, JUGGLE - .5)), free = 1 - hold;
    const right = w.R + w.KR, left = w.L + w.KL, lean = left - right, ball = ballAt(t).y;
    const leg = (foot, knee, b) => [-.1 - foot * .56 - knee * 1.18 + b * .22 - dip * .16, 0, 0];
    const shin = (foot, knee, b) => .2 + foot * .24 + knee * 1.25 + b * .55 + dip * .32;
    const lL = leg(w.L, w.KL, back.L), lR = leg(w.R, w.KR, back.R), kL = shin(w.L, w.KL, back.L), kR = shin(w.R, w.KR, back.R);
    const foot = (l, k, knee) => [-(l[0] + k) * (1 - knee) + .45 * knee, 0, 0], sway = sin(t * 2.3) * .06;
    return {
      x: -lean * .035, hips: [0, -lean * .16, lean * .05], chest: [.1 + (right + left) * .1 - w.H * .22 + dip * .06, lean * .22 + sway, -lean * .07],
      head: [.44 - (ball - .33) * .42 - w.H * .1, lean * .06, 0],
      armL: [-.12 - right * .5 + left * .28 - hold * .5, 0, (.5 + right * .3 + w.H * .35 + sway) * free + .04],
      armR: [-.12 - left * .5 + right * .28 - hold * .5, 0, -(.5 + left * .3 + w.H * .35 - sway) * free - .04],
      elbowL: [-.45 - right * .4 - hold * .55, -hold * .35, 0], elbowR: [-.45 - left * .4 - hold * .55, hold * .35, 0],
      legL: [lL[0], 0, .06], legR: [lR[0], 0, -.06], kneeL: [kL, 0, 0], kneeR: [kR, 0, 0], footL: foot(lL, kL, w.KL), footR: foot(lR, kR, w.KR),
    };
  },

  laptop: t => {
    const sit = ease(t, .7, 1.5), reach = ease(t, 0, .35) * (1 - ease(t, .6, 1)), type = ease(t, 1.5, 1.9);
    const tap = i => sin(t * 17 + i * 2) * .07 * type;
    return {
      y: -.73 * sit, turn: .55 * sit, chest: [.16 * sit, reach * .4, 0], head: [.26 * sit, reach * .4 + sin(t * 1.3) * .05 * sit, 0],
      legL: [-1.42 * sit, .55 * sit, .1], legR: [-1.42 * sit, -.55 * sit, -.1],
      kneeL: [.5 * sit, 0, -1.9 * sit], kneeR: [.35 * sit, 0, 1.9 * sit],
      armL: [-.62 * sit, 0, .13], armR: [-.62 * sit + reach * .9, 0, -.13],
      elbowL: [-.2 - .85 * sit + tap(0), -.3 * sit, 0], elbowR: [-.2 - .85 * sit - reach * .8 + tap(1), .3 * sit, 0],
    };
  },

  wave: t => ({
    chest: [0, 0, .06], head: [0, 0, -.12],
    armL: [.05, 0, .2], armR: [0, 0, -2.55], elbowL: [-.22, 0, 0], elbowR: [0, 0, -.1 + sin(t * 11) * .42],
    legL: [0, 0, .05], legR: [0, 0, -.05],
  }),
};

export const durations = { land: .55, dance: 6.3, juggle: JUGGLE, laptop: 8, wave: 2.8 };

// La notebook sale de atrás de la espalda y termina abierta sobre las piernas.
export const laptopAt = t => {
  const k = ease(t, .4, 1.4), side = sin(k * PI);
  return { x: -.42 * side, y: 1.05 - .7 * k, z: -.26 + .76 * k, open: ease(t, 1.3, 1.8), show: ease(t, .2, .4) };
};
