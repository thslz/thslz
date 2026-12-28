import '@fontsource-variable/geist/wght.css';
import '@fontsource/pixelify-sans/latin-500.css';
import './style.css';
import { text, links, place, post, shots } from './content.js';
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
  const ch = (id, title, body, rows) => `<section class="chapter${rows ? ' rows' : ''}" id="${id}"><h2${rows ? ` data-ledge="${rows}" data-edge="bottom"` : ''}>${title}</h2>${body}</section>`;
  const out = (label, id) => `<a class="link line" href="${post(id)}" target="_blank" rel="noopener">${label}${ui.out}</a>`;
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
  ${ch('work', t.work.title, `<ul class="works">${t.work.items.map((p, i) => `<li><div class="case" data-ledge="${['laptop', 'juggle', 'dance'][i]}" data-edge="bottom" data-end><h3 class="name">${p.name}</h3><span class="kind">${p.kind}</span></div><dl>${p.story.map((s, k) => `<div><dt>${t.work.labels[k]}</dt><dd>${s}</dd></div>`).join('')}</dl><div class="tiles">${p.links.map(([n, id, img]) => `<a href="${post(id)}" target="_blank" rel="noopener">${photo(img)}<span>${n.replace(/\S+$/, w => `<span class="keep">${w}${ui.out}</span>`)}</span></a>`).join('')}</div></li>`).join('')}</ul>`)}
  ${ch('best', t.best.title, `<ul class="best">${t.best.items.map(([s, y, id]) => `<li><p>${s}</p>${out(y, id)}</li>`).join('')}</ul>`, 'dance')}
  ${ch('jobs', t.jobs.title, `<ul>${t.jobs.items.map(job).join('')}</ul>`, 'laptop')}
  ${ch('school', t.school.title, `<ul>${t.school.items.map(o => `<li class="job">${head(o)}</li>`).join('')}</ul>`, 'juggle')}
  ${ch('next', t.next.title, `<p class="next">${t.next.body}</p>`, 'dance')}
</main>
<main class="col" id="daily" role="tabpanel" aria-labelledby="tab1" ${tab ? '' : 'hidden'}>
  <h1 class="say"><b>${t.daily.intro[0]}</b> ${t.daily.intro[1]}</h1>
  ${ch('side', t.side.title, `<div class="walk" data-ledge="walk" data-edge="bottom"><div class="wall" data-copies="${COPIES}"><div class="track">${Array.from({ length: COPIES }, (_, c) => shots.map(([id, ratio, k]) => `<button type="button" data-k="${k}" data-id="${id}" style="aspect-ratio:${ratio}" ${c ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${t.side.open} ${t.side.items[k].name}"`}>${photo(id)}</button>`).join('')).join('')}</div></div></div>`)}
  ${t.daily.parts.map((p, i) => `<section class="part"><p class="say"><b>${p.lead}</b> ${p.body[0]}</p>${p.body.slice(1).map(b => `<p class="say">${b}</p>`).join('')}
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
  wall.mount($('.wall'));
  $$('.wall button').forEach(b => b.onclick = () => zoom(b, t.side));
  clock(); roamer?.refresh(false);
}
// Al tocar una imagen de la pared se ve grande, con qué es y el enlace al posteo.
function zoom(from, t) {
  const o = t.items[from.dataset.k], el = document.createElement('div'); sound.play('tap');
  el.className = 'zoom'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', o.name);
  el.innerHTML = `${photo(from.dataset.id)}<div><h3>${o.name}</h3><p>${o.text}</p><p class="see"><a class="link line" href="${post(o.post)}" target="_blank" rel="noopener">${t.see}${ui.out}</a><button class="link line" type="button">${t.close}</button></p></div>`;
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

const wall = createWall({ reduced, paused: () => !!$('.zoom') || roamer?.busy() });
render();
const poke = $('#poke');
createCharacter($('#me canvas')).then(character => {
  roamer = createRoamer({ character, el: $('#me'), reduced, sound, pace: wall.speed, onLedge: a => poke.setAttribute('aria-label', text[lang].acts[a]) });
  poke.onclick = () => { if (roamer.act()) sound.play('tap'); };
}).catch(e => { console.warn('El sitio sigue sin personaje.', e); root.classList.add('no-me'); });
createCursor();
createGrass({ back: $('#grass-back'), front: $('#grass-front'), reduced, where: () => roamer?.where() || { x: -999, y: 0 } });
