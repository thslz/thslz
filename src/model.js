import * as THREE from 'three';

// Personaje low poly con texturas chicas, estilo consola de los 2000.
// Todo está dibujado por código: no hay fotos ni modelos externos.
export const HIP = .9;
export const JOINTS = ['hips', 'chest', 'head', 'armL', 'armR', 'elbowL', 'elbowR', 'legL', 'legR', 'kneeL', 'kneeR', 'footL', 'footR'];
const SKIN = '#d3a087', HAIR = '#1d1512';

let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

function paint(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function grain(g, w, h, amount) {
  for (let i = 0; i < w * h / 3; i++) { g.fillStyle = rnd() > .5 ? `rgba(255,255,255,${amount})` : `rgba(0,0,0,${amount * 1.6})`; g.fillRect(rnd() * w | 0, rnd() * h | 0, 1, 1 + rnd() * 2); }
}

// Une anillos [y, ancho, frente, espalda, corrimientoZ]. El frente queda en u = 0.5.
function loft(rings, seg = 14) {
  const pos = [], uv = [], idx = [], y0 = rings[0][0], y1 = rings.at(-1)[0];
  for (const [y, rx, zf, zb = zf, oz = 0] of rings) for (let i = 0; i <= seg; i++) {
    const a = i / seg * 2 * Math.PI - Math.PI, c = Math.cos(a);
    pos.push(Math.sin(a) * rx, y, c * (c > 0 ? zf : zb) + oz); uv.push(i / seg, (y - y0) / (y1 - y0));
  }
  const n = seg + 1;
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < seg; i++) { const a = r * n + i, b = a + n; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const N = g.attributes.normal; // cierra la costura de atrás
  for (let r = 0; r < rings.length; r++) { const a = r * n, b = a + seg, v = [0, 1, 2].map(k => N.array[a * 3 + k] + N.array[b * 3 + k]), l = Math.hypot(...v) || 1; N.setXYZ(a, ...v.map(x => x / l)); N.setXYZ(b, ...v.map(x => x / l)); }
  return g;
}
// Tubo acolchado: `puffs` gajos inflados entre dos alturas (de abajo hacia arriba).
function quilt(y0, y1, puffs, r0, r1, depth, bulge = .13) {
  const out = [], per = 4;
  for (let i = 0; i <= puffs * per; i++) { const k = i / (puffs * per), b = 1 - bulge + bulge * Math.sqrt(Math.abs(Math.sin(k * puffs * Math.PI))), r = (r0 + (r1 - r0) * k) * b; out.push([y0 + (y1 - y0) * k, r, r * depth]); }
  return out;
}

const faceMap = () => paint(512, 256, (g, w, h) => {
  const Y = y => h - y / .25 * h, cx = w / 2;
  g.fillStyle = SKIN; g.fillRect(0, 0, w, h);
  const glow = (x, y, r, c) => { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, c); s.addColorStop(1, c.replace(/[\d.]+\)$/, '0)')); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); };
  for (const s of [-1, 1]) {
    glow(cx + s * 52, Y(.08), 34, 'rgba(190,95,75,.28)');            // pómulos
    glow(cx + s * 72, Y(.045), 46, 'rgba(95,50,38,.3)');            // mandíbula
    glow(cx + s * 32, Y(.137), 24, 'rgba(95,50,40,.42)');           // cuencas
    const x = cx + s * 32, y = Y(.133);
    g.fillStyle = '#efe6de'; g.beginPath(); g.ellipse(x, y, 13, 5.6, s * .06, 0, 7); g.fill();
    g.fillStyle = '#3a2418'; g.beginPath(); g.arc(x, y - .5, 5.6, 0, 7); g.fill();
    g.fillStyle = '#0c0706'; g.beginPath(); g.arc(x, y - .5, 2.8, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.fillRect(x + 1, y - 4, 2, 2);
    g.strokeStyle = '#1c100c'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 14, y + (s < 0 ? 1 : 0)); g.quadraticCurveTo(x, y - 10, x + 14, y + (s > 0 ? 1 : 0)); g.stroke();
    g.strokeStyle = 'rgba(90,45,35,.45)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 11, y + 8); g.quadraticCurveTo(x, y + 12, x + 11, y + 8); g.stroke();
    g.strokeStyle = HAIR; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + s * 13, Y(.149)); g.quadraticCurveTo(cx + s * 38, Y(.162), cx + s * 54, Y(.15)); g.stroke();
    g.strokeStyle = 'rgba(38,22,16,.72)'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + s * 2, Y(.0655)); g.quadraticCurveTo(cx + s * 14, Y(.068), cx + s * 25, Y(.0595)); g.stroke(); // bigote
  }
  glow(cx, Y(.012), 26, 'rgba(60,35,28,.3)');
  g.fillStyle = '#b2695c'; g.beginPath(); g.ellipse(cx, Y(.047), 20, 5.5, 0, 0, 7); g.fill();
  g.strokeStyle = '#6b332b'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 22, Y(.0505)); g.quadraticCurveTo(cx, Y(.0445), cx + 22, Y(.052)); g.stroke();
  // costados y nuca rapados, en degradé
  for (let x = 0; x < w; x++) {
    const a = Math.abs(x / w * 2 - 1); // 0 = frente, 1 = nuca
    const side = Math.min(1, Math.max(0, (a - .36) / .05)), low = a > .56 ? .055 : .125;
    if (!side) continue;
    const s = g.createLinearGradient(0, Y(low), 0, Y(low + .075)); s.addColorStop(0, 'rgba(29,21,18,0)'); s.addColorStop(1, `rgba(29,21,18,${.95 * side})`);
    g.fillStyle = s; g.fillRect(x, 0, 1, Y(low));
  }
  grain(g, w, h, .025);
});

const pufferMap = () => paint(256, 128, (g, w, h) => {
  g.fillStyle = '#27262a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.strokeStyle = rnd() > .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.3)'; g.lineWidth = 1 + rnd() * 2; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd() * 10 - 5, y + 6 + rnd() * 10); g.stroke(); }
  grain(g, w, h, .02);
});
const torsoMap = () => paint(512, 256, (g, w, h) => {
  g.drawImage(pufferMap().image, 0, 0, w, h);
  const x = w / 2; g.fillStyle = '#131215'; g.fillRect(x - 6, 0, 12, h);
  for (let y = 0; y < h; y += 4) { g.fillStyle = '#b9b8bd'; g.fillRect(x - 2.5, y, 5, 2); }
  g.fillStyle = '#d4d2d0'; g.fillRect(x - 3, 16, 6, 13);
  g.fillStyle = '#d8d3c8'; g.fillRect(x + 52, h - 40, 34, 18); g.fillStyle = '#55504a'; for (let i = 0; i < 3; i++) g.fillRect(x + 56, h - 36 + i * 5, 26 - i * 5, 2); // etiqueta
  g.strokeStyle = '#0d0c0f'; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * 62, h - 92); g.lineTo(x + s * 84, h - 50); g.stroke(); } // bolsillos
});
const denimMap = () => paint(128, 128, (g, w, h) => {
  g.fillStyle = '#343137'; g.fillRect(0, 0, w, h);
  const s = g.createLinearGradient(0, 0, w, 0); for (const [p, c] of [[0, '0,0,0,.3'], [.25, '0,0,0,.35'], [.5, '255,255,255,.1'], [.75, '0,0,0,.35'], [1, '0,0,0,.3']]) s.addColorStop(p, `rgba(${c})`);
  g.fillStyle = s; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { g.strokeStyle = i % 2 ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.35)'; g.lineWidth = 2 + rnd() * 2; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y + 8, x + 26, y + 2); g.stroke(); }
  grain(g, w, h, .035);
});
const shoeMap = () => paint(256, 128, (g, w, h) => {
  // El empeine cae en los bordes del lienzo (u = 0 y 1); arriba está la punta.
  g.fillStyle = '#cfc7bc'; g.fillRect(0, 0, w, h);
  for (const s of [-1, 1]) {
    const top = s < 0 ? 0 : w, at = d => top - s * d;
    g.fillStyle = '#a69e95'; g.fillRect(Math.min(top, at(26)), h * .28, 26, h * .4);           // lengüeta y malla
    g.fillStyle = '#e6dfd4'; g.fillRect(Math.min(at(30), at(62)), 0, 32, h * .26);             // puntera
    g.strokeStyle = '#3a373b'; g.lineWidth = 3; g.beginPath(); g.moveTo(at(34), h * .34); g.quadraticCurveTo(at(66), h * .5, at(38), h * .9); g.stroke();
    g.strokeStyle = '#fbf8f2'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(top, h * (.3 + i * .08)); g.lineTo(at(28), h * (.33 + i * .08)); g.stroke(); }
  }
  grain(g, w, h, .04);
});

export function buildModel() {
  const mat = (color, map = null) => new THREE.MeshLambertMaterial({ color: map ? '#fff' : color, map, side: THREE.DoubleSide });
  const skin = mat(SKIN), hair = mat(HAIR), face = mat(0, faceMap()), puffer = mat(0, pufferMap()), torso = mat(0, torsoMap()), denim = mat(0, denimMap()), hoodie = mat('#322b2a');
  const upper = mat(0, shoeMap()), sole = mat('#f0ebe1'), dark = mat('#1a191c'), metal = mat('#c9ccd2');
  const J = {}, body = new THREE.Group();
  const joint = (name, parent, x, y, z = 0) => { const g = J[name] = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const add = (parent, geo, m, x = 0, y = 0, z = 0, s) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (s) o.scale.set(...s); parent.add(o); return o; };
  const ball8 = r => new THREE.SphereGeometry(r, 12, 8);

  const hips = joint('hips', body, 0, HIP);
  add(hips, loft([[-.13, .06, .06], [-.09, .17, .115, .125], [0, .19, .125, .135], [.1, .18, .12]]), denim);

  const chest = joint('chest', hips, 0, .08);
  const shell = quilt(-.1, .33, 4, .232, .238, .76);
  add(chest, loft([[-.115, .16, .12], [-.105, .205, .155], ...shell.slice(1), [.36, .228, .168], [.4, .2, .152], [.425, .155, .135], [.445, .125, .12], [.45, .118, .12], [.5, .118, .125], [.525, .112, .118], [.525, .1, .105]], 18), torso);
  add(chest, loft([[.42, .1, .1], [.52, .098, .1], [.56, .088, .082], [.545, .072, .066]], 14), hoodie);        // cuello del buzo
  add(chest, loft([[.36, .03, .03, .05, -.13], [.4, .13, .05, .075, -.12], [.47, .155, .07, .08, -.1], [.54, .135, .06, .065, -.08], [.575, .1, .04, .035, -.07], [.55, .06, .02, .02, -.06]], 14), hoodie); // capucha caída
  add(chest, new THREE.CylinderGeometry(.05, .058, .16, 12), skin, 0, .53, -.005);

  const head = joint('head', chest, 0, .555); head.scale.setScalar(1.13);
  add(head, loft([[0, .02, .06, .0], [.002, .038, .088, .02], [.022, .057, .096, .045], [.05, .07, .096, .07], [.08, .078, .096, .088], [.11, .082, .094, .1], [.135, .083, .092, .106], [.165, .083, .095, .108], [.2, .077, .086, .1], [.23, .056, .06, .074], [.25, .004, .004]], 24), face, 0, 0, .008);
  const nose = new THREE.BufferGeometry(); // puente fino, punta marcada
  nose.setAttribute('position', new THREE.Float32BufferAttribute([0, .142, .092, -.017, .076, .094, .017, .076, .094, 0, .084, .13, 0, .073, .1], 3));
  nose.setIndex([0, 1, 3, 0, 3, 2, 1, 4, 3, 4, 2, 3]); nose.computeVertexNormals();
  add(head, nose, skin, 0, 0, .008);
  for (const s of [-1, 1]) add(head, ball8(.026), skin, s * .086, .115, -.004, [.45, 1.15, .8]).rotation.y = s * .4;
  add(head, new THREE.TorusGeometry(.008, .0025, 6, 12), metal, .092, .084, .004).rotation.y = 1.2; // arito
  // pelo: base más mechones cortos que caen hacia la frente
  add(head, loft([[.185, .083, .098, .106], [.215, .09, .1, .108], [.25, .076, .082, .09], [.275, .035, .04, .045], [.278, .002, .002]], 14), hair, 0, 0, .006);
  const tufts = 210, tuft = new THREE.InstancedMesh(new THREE.ConeGeometry(.019, .058, 5), new THREE.MeshLambertMaterial({ color: '#fff' }), tufts), o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < tufts; i++) {
    const front = i >= 160, k = front ? 1 : Math.sqrt((i + .5) / 160), a = i * 2.39996, x = Math.sin(a) * k, z = Math.cos(a) * k, fringe = Math.max(0, z - .55);
    o.position.set(x * .087, .282 - k * k * .072 + rnd() * .012 - fringe * .03, z * .1 + .008 + fringe * .015);
    if (front) { // flequillo desparejo sobre la frente
      const f = (i - 160) / 49 * 2 - 1, w = f * 1.15;
      o.position.set(Math.sin(w) * .09, .186 + rnd() * .022, Math.cos(w) * .098 + .014);
      o.quaternion.setFromUnitVectors(up, new THREE.Vector3(f * .5 + (rnd() - .5) * .9, -1, .45).normalize());
      o.scale.setScalar(.7 + rnd() * .55); o.updateMatrix(); tuft.setMatrixAt(i, o.matrix); tuft.setColorAt(i, new THREE.Color(HAIR).multiplyScalar(.8 + rnd() * 1.2)); continue;
    }
    const out = new THREE.Vector3(x * .9 + (rnd() - .5) * .9, .75 - k * .5 - fringe * 1.5, z * .8 + .25 + (rnd() - .5) * .9).normalize();
    o.quaternion.setFromUnitVectors(up, out); o.scale.setScalar(.8 + rnd() * .5); o.updateMatrix(); tuft.setMatrixAt(i, o.matrix);
    tuft.setColorAt(i, new THREE.Color(HAIR).multiplyScalar(.8 + rnd() * 1.3));
  }
  head.add(tuft);

  for (const [k, s] of [['L', 1], ['R', -1]]) {
    const arm = joint('arm' + k, chest, s * .2, .325);
    add(arm, loft([...quilt(-.3, .02, 3, .083, .094, .98, .13), [.045, .078, .08], [.066, .05, .055], [.076, .015, .015]], 12), puffer);
    const elbow = joint('elbow' + k, arm, 0, -.27);
    add(elbow, loft([[-.25, .036, .036], [-.25, .05, .05], ...quilt(-.235, .02, 2, .072, .088, .98, .16), [.05, .07, .07], [.07, .02, .02]], 12), puffer);
    const hand = new THREE.Group(); hand.position.set(0, -.25, 0); elbow.add(hand);
    add(hand, loft([[-.125, .008, .012], [-.115, .013, .03], [-.06, .017, .04], [-.03, .018, .038], [.02, .022, .026]], 8), skin);
    const thumb = add(hand, new THREE.CapsuleGeometry(.0115, .035, 3, 6), skin, 0, -.05, .042); thumb.rotation.x = -.5;

    const leg = joint('leg' + k, hips, s * .096, -.02);
    add(leg, loft([[-.46, .06, .06], [-.42, .098, .098], [-.3, .104, .106], [-.12, .11, .118], [0, .108, .122], [.07, .07, .09]], 14), denim);
    const knee = joint('knee' + k, leg, 0, -.4);
    add(knee, loft([[-.375, .085, .1], [-.385, .108, .13, .115], [-.345, .117, .13, .122], [-.32, .106, .112], [-.27, .112, .118], [-.15, .104, .106], [0, .1, .102], [.06, .06, .06]], 14), denim);
    const foot = joint('foot' + k, knee, 0, -.4);
    const shoe = new THREE.Group(); shoe.rotation.x = Math.PI / 2; shoe.position.set(0, -.03, 0); foot.add(shoe); // el eje del loft pasa a ser el largo
    add(shoe, loft([[-.105, .02, .02, .02, 0], [-.1, .048, .03, .07], [-.05, .056, .03, .1], [.04, .058, .03, .095], [.1, .062, .03, .068], [.17, .058, .03, .048], [.21, .035, .028, .03], [.22, .004, .01]], 14), upper);
    add(shoe, loft([[-.125, .01, .012], [-.12, .045, .024], [-.06, .062, .026], [.04, .06, .024], [.12, .068, .024], [.19, .058, .02], [.232, .022, .012], [.236, .002, .002]], 12), sole, 0, 0, .026);
  }

  const ball = new THREE.Mesh(new THREE.SphereGeometry(.105, 18, 12), mat(0, paint(256, 128, g => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#17181b';
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(i * 43 + (r % 2) * 21, 16 + r * 32, 9, 0, 7); g.fill(); }
  })));
  const laptop = new THREE.Group(), lid = new THREE.Group();
  add(laptop, new THREE.BoxGeometry(.36, .016, .25), metal);
  add(laptop, new THREE.BoxGeometry(.31, .004, .11), dark, 0, .01, .04);
  lid.position.set(0, .01, .125);
  add(lid, new THREE.BoxGeometry(.36, .012, .24), metal, 0, 0, -.12);
  add(lid, new THREE.PlaneGeometry(.33, .21), new THREE.MeshBasicMaterial({ color: '#cfe0ff' }), 0, -.0075, -.12).rotation.x = Math.PI / 2;
  laptop.add(lid);
  // Paraguas: cuelga de la mano derecha, que en el planeo apunta hacia arriba.
  const umbrella = new THREE.Group(); umbrella.position.set(0, -.3, .02); J.elbowR.add(umbrella);
  add(umbrella, new THREE.CylinderGeometry(.009, .009, .56, 6), dark, 0, -.2, 0);
  const dome = add(umbrella, new THREE.SphereGeometry(.5, 8, 4, 0, Math.PI * 2, 0, 1.15), new THREE.MeshLambertMaterial({ color: '#c8382c', side: THREE.DoubleSide, flatShading: true }), 0, -.06, 0, [1, .9, 1]);
  dome.rotation.x = Math.PI;
  umbrella.visible = false;
  // Globo para subir: también cuelga de la mano derecha.
  const balloon = new THREE.Group(); balloon.position.copy(umbrella.position); J.elbowR.add(balloon);
  add(balloon, new THREE.CylinderGeometry(.004, .004, .42, 4), metal, 0, -.21, 0);
  const red = new THREE.MeshLambertMaterial({ color: '#c8382c', emissive: '#3a0a06' });
  add(balloon, new THREE.SphereGeometry(.2, 14, 10), red, 0, -.63, 0, [1, 1.16, 1]);
  add(balloon, new THREE.ConeGeometry(.03, .045, 6), red, 0, -.4, 0);
  add(balloon, new THREE.SphereGeometry(.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#f4b3a8' }), -.07, -.71, .165, [1, 1.5, .4]);
  balloon.visible = false;
  return { body, J, ball, laptop, lid, umbrella, balloon };
}
