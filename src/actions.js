// Cada acción devuelve la pose del personaje en el segundo `t`.
// Ángulos en radianes. El personaje mira hacia +Z; x negativo lleva un miembro hacia adelante.
// Cuando llegue el modelo final, estas mismas claves van a nombrar sus animaciones.
const { sin, cos, abs, max, min, PI } = Math;
const ease = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

export const BEAT = 0.62; // segundos entre toques de la pelota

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
    const n = Math.floor(t / BEAT + .5), k = max(0, 1 - abs(t / BEAT - n) * 2.4), left = n % 2 === 0;
    const kick = k * k * (3 - 2 * k), L = left ? kick : 0, R = left ? 0 : kick;
    return {
      x: left ? -.03 : .03, chest: [.14, 0, 0], head: [.3, 0, 0],
      armL: [.1, 0, .6 + R * .2], armR: [.1, 0, -.6 - L * .2], elbowL: [-.5, 0, 0], elbowR: [-.5, 0, 0],
      legL: [-.12 - L * .75, 0, .05], legR: [-.12 - R * .75, 0, -.05],
      kneeL: [.24 + L * .3, 0, 0], kneeR: [.24 + R * .3, 0, 0], footL: [-L * .15, 0, 0], footR: [-R * .15, 0, 0],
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

export const durations = { land: .55, dance: 6.3, juggle: BEAT * 11, laptop: 8, wave: 2.8 };

// Altura de la pelota: parábola entre un pie y el otro.
export const ballAt = t => {
  const n = Math.floor(t / BEAT), f = t / BEAT - n, side = n % 2 === 0 ? 1 : -1;
  return { x: side * .1 * (1 - 2 * f), y: .37 + 3.4 * f * (1 - f), z: .5, spin: t * 6 };
};
// La notebook sale de atrás de la espalda y termina abierta sobre las piernas.
export const laptopAt = t => {
  const k = ease(t, .4, 1.4), side = sin(k * PI);
  return { x: -.42 * side, y: 1.05 - .7 * k, z: -.26 + .76 * k, open: ease(t, 1.3, 1.8), show: ease(t, .2, .4) };
};
