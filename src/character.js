import * as THREE from 'three';
import { actions, durations, ballAt, laptopAt } from './actions.js';
import { buildModel, JOINTS } from './model.js';

// Medidas del cuadro en unidades del modelo (el personaje mide cerca de 1,8).
export const FRAME = { w: 2.6, h: 3.15, floor: .35, height: 1.8 };
const UP = new THREE.Vector3(0, 1, 0);

export function createCharacter(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(20, FRAME.w / FRAME.h, .1, 30);
  const mid = FRAME.h / 2 - FRAME.floor;
  camera.position.set(0, mid, FRAME.h / 2 / Math.tan(camera.fov * Math.PI / 360));
  const sky = new THREE.HemisphereLight('#ffffff', '#9a95a3', 2.6); scene.add(sky);
  const sun = new THREE.DirectionalLight('#fff4e8', 2.4); sun.position.set(-2, 3.5, 4); scene.add(sun);
  const rims = [-1, 1].map(s => { const l = new THREE.DirectionalLight('#dfe6ff', 0); l.position.set(s * 4, 2, -2.5); scene.add(l); return l; });
  const { body, J, ball, laptop, lid, umbrella, balloon } = buildModel();
  const root = new THREE.Group(); root.add(body, ball, laptop); scene.add(root);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(.34, 32), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .28, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .002; root.add(shadow);

  let name = 'idle', t = 0, facing = 0, climb = 0;
  const look = { x: 0, y: 0 }, pos = { x: 0, y: 0, turn: 0 };
  const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

  return {
    get mode() { return name; },
    play(mode) { if (mode !== name || durations[mode]) { name = mode; t = 0; } },
    get done() { return durations[name] !== undefined && t >= durations[name]; },
    look(x, y) { look.x = x; look.y = y; },
    dark(on) { sky.intensity = on ? 3.6 : 2.6; for (const r of rims) r.intensity = on ? 5 : 1.2; },
    climbed(units) { climb += units; },
    // Retrato de la cara para el avatar y los apartados de la pestaña personal.
    portrait(turn, tilt) {
      const cam = new THREE.PerspectiveCamera(20, 1, .1, 10), was = renderer.getPixelRatio();
      J.head.rotation.set(tilt, turn, 0); umbrella.visible = balloon.visible = ball.visible = laptop.visible = shadow.visible = false; body.position.y = 0;
      cam.position.set(0, 1.68, 1.85); cam.lookAt(0, 1.655, 0);
      renderer.setPixelRatio(1); renderer.setSize(120, 120, false); renderer.render(scene, cam);
      const url = canvas.toDataURL(); renderer.setPixelRatio(was); return url;
    },
    resize(w, h) { renderer.setSize(w, h, false); },
    step(dt, heading = 0, still = false) {
      t += dt;
      const time = still && !durations[name] ? 0 : t, pose = actions[name](name === 'climb' ? climb : time), air = name === 'hop' || name === 'glide' || name === 'climb' || name === 'rise';
      facing = damp(facing, heading, 9, dt);
      const base = name === 'land' ? 28 : 13;
      for (const k of JOINTS) {
        // En los jueguitos las piernas van justas con la pelota y el resto acompaña con un poco de retraso.
        const rate = name !== 'juggle' ? base : /leg|knee|foot/.test(k) ? 45 : 12;
        // Sin ángulo propio, el pie compensa la pierna y queda paralelo al piso.
        const level = k.startsWith('foot') && name !== 'laptop' && !air ? [-((pose['leg' + k[4]]?.[0] || 0) + (pose['knee' + k[4]]?.[0] || 0)), 0, 0] : [0, 0, 0];
        const [x, y, z] = pose[k] || level, r = J[k].rotation, free = name === 'idle' && k === 'head';
        r.x = damp(r.x, x + (free ? look.y * .3 : 0), rate, dt); r.y = damp(r.y, y + (free ? look.x * .8 : 0), rate, dt); r.z = damp(r.z, z, rate, dt);
      }
      // El pie de apoyo siempre toca el piso, salvo sentado o en el aire.
      const reach = k => .4 * Math.cos(J['leg' + k].rotation.x) + .4 * Math.cos(J['leg' + k].rotation.x + J['knee' + k].rotation.x);
      const planted = Math.max(reach('L'), reach('R')) - .8;
      pos.x = damp(pos.x, pose.x || 0, base, dt);
      pos.y = damp(pos.y, name === 'laptop' ? pose.y : air ? 0 : planted, 24, dt);
      // Una vuelta completa equivale a no girar: evita que se desenrosque al terminar.
      const turn = pose.turn || 0;
      if (pos.turn > Math.PI && turn < .5) pos.turn -= 2 * Math.PI;
      pos.turn = damp(pos.turn, turn, 16, dt);
      body.position.set(pos.x, pos.y, 0); body.rotation.set(0, pos.turn, 0);
      root.rotation.y = facing; shadow.visible = !air; umbrella.visible = name === 'glide'; umbrella.scale.setScalar(Math.min(1, .2 + t * 3));

      balloon.visible = name === 'rise'; balloon.scale.setScalar(Math.min(1, .15 + t * 2.5));
      ball.visible = name === 'juggle';
      if (ball.visible) { const b = ballAt(t); ball.position.set(b.x, b.y, b.z); ball.rotation.x = -b.spin; }
      laptop.visible = name === 'laptop';
      if (laptop.visible) {
        const l = laptopAt(t); laptop.position.set(l.x, l.y, l.z).applyAxisAngle(UP, pos.turn);
        laptop.rotation.y = pos.turn; laptop.scale.setScalar(Math.max(.001, l.show)); lid.rotation.x = l.open * 1.9;
      }
      renderer.render(scene, camera);
    },
  };
}
