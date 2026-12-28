import '@fontsource-variable/geist/wght.css';
import '@fontsource/pixelify-sans/latin-500.css';
import './style.css';
import { text, links, place, post, walls } from './content.js';
import { ui } from './icons.js';
import { logo } from './logos.js';
import { createWall } from './wall.js';
import { sound } from './sound.js';
import { createCharacter } from './character.js';
import { createRoamer } from './roamer.js';
import { createCursor } from './cursor.js';
import { createGrass } from './grass.js';

const $ = (s, el = document) => el.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const isDark = () => root.dataset.scheme === 'dark'; // abre en claro, sin seguir al sistema
let lang = store.get('site-lang') === 'es' ? 'es' : 'en', tab = location.hash === '#personal' ? 1 : 0;
let roamer = null;

const media = Object.fromEntries(Object.entries(import.meta.glob('./media/*.webp', { eager: true, import: 'default' })).map(([k, v]) => [k.slice(8, -5), v]));
const photo = (id, alt = '') => `<img src="${media[id]}" alt="${alt}" loading="lazy" decoding="async">`;
// data-ledge: bordes superiores donde se puede parar el personaje, y qué hace ahí.
const social = () => ['X', 'LinkedIn', 'Mail'].map(n => `<a class="link" href="${links[n.toLowerCase()]}">${n}</a>`).join('<span aria-hidden="true">/</span>');
const COPIES = 4; // alcanza para pantallas de hasta 6.000 px
function view(t) {
  let n = 0; // cada palabra aparece un poco después de la anterior
  // Lo que va entre ** se destaca.
  const words = s => s.split('**').map((part, i) => part.replace(/\S+/g, w => `<${i % 2 ? 'b' : 'span'} class="w" style="--i:${n++}">${w}</${i % 2 ? 'b' : 'span'}>`)).join('');
  const ch = (id, title, body, act) => `<section class="chapter${act === undefined ? '' : ' rows'}" id="${id}"${act ? ` data-ledge="${act}" data-end` : ''}><h2>${ui.point}${title}</h2>${body}</section>`; // se para donde cambia el fondo, menos al final del carrusel: ahí siempre camina
  const wall = (key, items) => `<div class="walk" data-ledge="walk" data-edge="bottom"><div class="wall" data-wall="${key}" data-copies="${COPIES}"><div class="track">${Array.from({ length: COPIES }, (_, c) => walls[key].map(([id, ratio], k) => `<button type="button" data-k="${k}" ${c ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${t.wall.open} ${items[k][0]}"`}><span>${items[k][0]}</span><img src="${media[id]}" alt="" style="aspect-ratio:${ratio}" loading="lazy" decoding="async"><small>${items[k][1].replace('.', '')}</small></button>`).join('')).join('')}</div></div></div>`;
  const head = o => `${logo(o.id, o.name)}<span class="who-where"><span class="name">${o.name}</span><span class="kind">${o.role}</span></span><span class="when">${o.when}</span>`;
  const job = o => `<li><button class="job" type="button" aria-expanded="false" aria-controls="job-${o.id}">${head(o)}${ui.more}</button><div class="fold" id="job-${o.id}" inert><div>${o.roles.map(([n, w, d]) => `<div class="role"><p class="kind">${n ? `<b>${n}</b>` : ''}<span>${[w, o.where].join(' · ')}</span></p><p>${d}</p></div>`).join('')}</div></div></li>`;
  return `<a class="skip" href="#content">${t.skip}</a>
<div class="bar col">
  <div class="tabs" role="tablist">${t.tabs.map((n, i) => `<button role="tab" id="tab${i}" aria-controls="${['content', 'daily'][i]}" aria-selected="${tab === i}">${n}</button>`).join('<span aria-hidden="true">/</span>')}</div>
  <button class="link" id="lang" type="button" aria-label="${t.tools.lang}">${lang === 'es' ? 'ES' : 'EN'}</button>
  <button class="link" id="sound" type="button" aria-label="${t.tools.sound}" aria-pressed="${sound.on}">${sound.on ? ui.sound : ui.mute}</button>
  <button class="link" id="theme" type="button" aria-label="${t.tools.theme}" aria-pressed="${isDark()}">${isDark() ? ui.sun : ui.moon}</button>
</div>
<main class="col" id="content" role="tabpanel" aria-labelledby="tab0" ${tab ? 'hidden' : ''}>
  <header class="hello"><div class="stage" data-ledge="dance" data-edge="bottom" data-home></div>
    <div class="who"><h1>Tobias</h1><span aria-hidden="true">/</span>${social()}<time></time></div>
    <p>${words(t.about.hello)} <span class="keep">${words(t.about.start)} <span class="swap w" style="--i:${n++}">${t.about.words.map((w, i) => `<i${i ? ' aria-hidden="true"' : ' class="on"'}>${[...w].map((c, k) => `<b style="--k:${k}">${c === ' ' ? '&nbsp;' : c}</b>`).join('')}</i>`).join('')}</span></span></p>
    <ul class="points">${t.about.rest.map(p => `<li><span class="w" style="--i:${n}">${ui.point}</span><p>${words(p)}</p></li>`).join('')}</ul><p class="base">${words(t.base)}</p></header>
  ${ch('work', t.work.title, wall('work', t.work.items))}
  ${ch('jobs', t.jobs.title, `<ul>${t.jobs.items.map(job).join('')}</ul>`, '')}
  ${ch('school', t.school.title, `<ul>${t.school.items.map(o => `<li class="job">${head(o)}</li>`).join('')}</ul>`, 'laptop')}
  ${ch('next', t.next.title, `<p class="next">${t.next.body}</p>`, 'read')}
</main>
<main class="col" id="daily" role="tabpanel" aria-labelledby="tab1" ${tab ? '' : 'hidden'}>
  <h1 class="say"><b>${t.daily.intro[0]}</b> ${t.daily.intro[1]}</h1>
  ${ch('side', t.side.title, wall('daily', t.side.items))}
  ${t.daily.parts.map((p, i) => `<section class="chapter"><h2>${ui.point}${p.lead}</h2><p class="say">${p.body[0]}</p>${p.body.slice(1).map(b => `<p class="say">${b}</p>`).join('')}
  <div class="photos">${p.photos.map(([id, alt], k) => `<div${k ? ` data-ledge="${['dance', 'laptop', 'juggle'][i]}"` : ''}>${photo(id, alt)}</div>`).join('')}</div></section>`).join('')}
</main>
<footer class="col"><span class="name">Tobias</span><div>${social()}</div></footer><div class="hill col" data-ledge="lie"></div>`;
}

function render() {
  const t = text[lang]; root.lang = lang; document.title = t.title;
  $('#app').innerHTML = view(t);
  $('#lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; store.set('site-lang', lang); render(); $('#lang').focus(); };
  $('#sound').onclick = e => { const b = e.currentTarget, on = sound.toggle(); b.setAttribute('aria-pressed', on); b.innerHTML = on ? ui.sound : ui.mute; };
  $('#theme').onclick = () => { root.dataset.scheme = isDark() ? 'light' : 'dark'; store.set('site-scheme', root.dataset.scheme); paint(); };
  $$('.tabs button').forEach((b, i) => {
    b.onclick = () => show(i);
    b.onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { show(1 - i); $('#tab' + tab).focus(); } };
  });
  $$('button.job').forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-expanded') !== 'true', fold = b.nextElementSibling;
    b.setAttribute('aria-expanded', on); fold.inert = !on; sound.play('tap');
  });
  $$('.wall').forEach((w, i) => { rows[i].mount(w); const key = w.dataset.wall, items = t[key === 'work' ? 'work' : 'side'].items; w.onclick = e => { const b = e.target.closest('button'); if (b) zoom(b, t.wall, walls[key][b.dataset.k], items[b.dataset.k]); }; });
  clock(); roamer?.refresh(false);
}
// Al tocar una imagen de la pared se ve grande, con qué es y el enlace al posteo.
function zoom(from, t, [id, , url, site], [name, when, about]) {
  const el = document.createElement('div'), out = (label, href) => `<a class="link line" href="${href}" target="_blank" rel="noopener">${label}${ui.out}</a>`; sound.play('tap');
  el.className = 'zoom'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', name);
  el.innerHTML = `${photo(id)}<div><h3>${name} <span>${when}</span></h3><p>${about}</p><p class="see">${site ? out(t.site, site) : ''}${out(t.see, post(url))}<button class="link line" type="button">${t.close}</button></p></div>`;
  const close = () => { el.remove(); $('#app').inert = false; removeEventListener('keydown', key); from.focus({ preventScroll: true }); }, key = e => { if (e.key === 'Escape') close(); };
  el.onclick = e => { if (!e.target.closest('a')) close(); }; addEventListener('keydown', key);
  document.body.append(el); $('#app').inert = true; el.querySelector('button').focus({ preventScroll: true });
}
function show(i) {
  if (i === tab) return; tab = i;
  $('#content').hidden = !!i; $('#daily').hidden = !i;
  $$('.tabs button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  history.replaceState(null, '', i ? '#personal' : location.pathname + location.search);
  scrollTo({ top: 0, behavior: 'instant' }); roamer?.refresh(true);
}
function paint() { const b = $('#theme'); b.setAttribute('aria-pressed', isDark()); b.innerHTML = isDark() ? ui.sun : ui.moon; }
function clock() { const el = $('.who time'); if (el) el.innerHTML = `${new Date().toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', timeZone: place.zone })}<span> ART</span>`; }
setInterval(clock, 20000);
// La palabra escrita a mano del comienzo va cambiando.
if (!reduced) setInterval(() => { const w = $$('.swap i'), k = w.findIndex(e => e.classList.contains('on')); w.forEach((e, i) => { e.classList.toggle('on', i === (k + 1) % w.length); e.classList.toggle('off', i === k); }); }, 2600);

const rows = [0, 1].map(() => createWall({ reduced, paused: () => !!$('.zoom') }));
render();
const poke = $('#poke'), bubble = $('#bubble');
createCharacter($('#me canvas')).then(character => {
  roamer = createRoamer({ character, el: $('#me'), reduced, sound, pace: () => rows[tab].speed(), onLedge: (a, busy) => { // en el carrusel no hace nada al tocarlo
    poke.setAttribute('aria-label', text[lang].acts[a] || ''); poke.tabIndex = a === 'walk' ? -1 : 0; poke.ariaHidden = a === 'walk'; if (busy || a !== 'dance') bubble.classList.remove('on');
  }, onHello() { bubble.textContent = text[lang].hi; bubble.classList.add('on'); setTimeout(() => bubble.classList.remove('on'), 4200); } });
  // Se lo puede levantar de la campera: con el mouse, arrastrando; con el dedo, dejándolo apretado un momento, así deslizar sigue moviendo la página.
  let press = null, lifted = false;
  const lift = () => { if (press && roamer.lift(press.x, press.y)) { lifted = press.on = true; poke.setPointerCapture?.(press.id); root.classList.add('lifting'); } };
  const end = e => { if (!press || e.pointerId !== press.id) return; clearTimeout(press.timer); if (press.on) { roamer.release(); root.classList.remove('lifting'); } press = null; };
  poke.addEventListener('pointerdown', e => { if (e.button || press) return; lifted = false; press = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, touch: e.pointerType === 'touch', on: false, timer: setTimeout(lift, 240) }; });
  addEventListener('pointermove', e => {
    if (!press || e.pointerId !== press.id) return; press.x = e.clientX; press.y = e.clientY;
    if (press.on) return roamer.carry(e.clientX, e.clientY);
    if (Math.hypot(e.clientX - press.x0, e.clientY - press.y0) > 5) { clearTimeout(press.timer); if (press.touch) press = null; else lift(); }
  });
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  poke.addEventListener('touchmove', e => { if (press?.on && e.cancelable) e.preventDefault(); }, { passive: false });
  poke.addEventListener('contextmenu', e => { if (press?.touch || lifted) e.preventDefault(); });
  poke.onclick = () => { if (lifted) { lifted = false; return; } if (roamer.act()) sound.play('tap'); };
}).catch(e => { console.warn('El sitio sigue sin personaje.', e); root.classList.add('no-me'); });
createCursor();
createGrass({ back: $('#grass-back'), front: $('#grass-front'), reduced, where: () => roamer?.where() || { x: -999, y: 0 } });
