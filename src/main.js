import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/caveat/wght.css';
import './style.css';
import { text, links, place } from './content.js';
import { ui } from './icons.js';
import { objects } from './objects.js';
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

const mock = '<span class="mock"><i class="top"><i></i><i></i><i></i><i></i></i><i class="big"></i><span class="low"><i></i><i></i><i></i></span></span>';
// data-ledge: bordes superiores donde se puede parar el personaje, y qué hace ahí.
const social = () => ['X', 'LinkedIn', 'Mail'].map(n => `<a class="link" href="${links[n.toLowerCase()]}">${n}</a>`).join('<span aria-hidden="true">/</span>');
function view(t) {
  let n = 0; // cada palabra aparece un poco después de la anterior
  const words = s => s.split(' ').map(w => `<span class="w" style="--i:${n++}">${w}</span>`).join(' ');
  const ch = (id, title, body, rows) => `<section class="chapter${rows ? ' rows' : ''}" id="${id}"><h2${rows ? ` data-ledge="${rows}" data-edge="bottom"` : ''}>${title}</h2>${body}</section>`;
  const rows = g => `<ul>${g.items.map(([n, r, w]) => `<li><div><span class="name">${n}</span><span class="kind">${r}</span></div><span class="when">${w}</span></li>`).join('')}</ul>`;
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
    <p>${words(t.about.start)} <span class="swap w" style="--i:${n++}">${t.about.words.map((w, i) => `<i${i ? ' aria-hidden="true"' : ' class="on"'}>${[...w].map((c, k) => `<b style="--k:${k}">${c === ' ' ? '&nbsp;' : c}</b>`).join('')}</i>`).join('')}</span></p>
    ${t.about.rest.map(p => `<p>${words(p)}</p>`).join('')}<p class="base">${words(t.base)}</p></header>
  ${ch('work', t.work.title, `<ul class="works">${t.work.items.map((p, i) => `<li><div class="shot" data-ledge="${['laptop', 'dance', 'juggle'][i]}"${p.image ? ` style="background-image:url(${p.image})"` : ''}>${p.image ? '' : mock}</div><h3 class="name">${p.name}</h3><span class="kind">${p.kind}</span><dl>${p.story.map((s, k) => `<div><dt>${t.work.labels[k]}</dt><dd>${s}</dd></div>`).join('')}</dl></li>`).join('')}</ul>`)}
  ${ch('best', t.best.title, `<ul class="best">${t.best.items.map(s => `<li>${s}</li>`).join('')}</ul>`, 'dance')}
  ${ch('jobs', t.jobs.title, rows(t.jobs), 'laptop')}
  ${ch('school', t.school.title, rows(t.school), 'juggle')}
  ${ch('next', t.next.title, `<p class="next">${t.next.body}</p>`, 'dance')}
</main>
<main class="col" id="daily" role="tabpanel" aria-labelledby="tab1" ${tab ? '' : 'hidden'}>
  <h1 class="say"><b>${t.daily.intro[0]}</b> ${t.daily.intro[1]}</h1>
  ${t.daily.parts.map((p, i) => `<section class="part"><p class="say"><b>${p.lead}</b> ${p.body[0]}</p>${p.body.slice(1).map(b => `<p class="say">${b}</p>`).join('')}
  <div class="photos${p.photos > 1 ? ' even' : ''}"><div>${t.daily.photo}</div><div data-ledge="${['dance', 'laptop', 'juggle'][i]}">${t.daily.photo}</div></div></section>`).join('')}
  ${ch('side', t.side.title, `<div class="desk" data-ledge="laptop">${t.side.items.map((o, i) => `<button class="obj" type="button" aria-label="${o.name}">${objects[i]}</button>`).join('')}
    <div class="pick">${t.side.hint} <button class="link line" id="shuffle" type="button">${t.side.shuffle}</button></div>
    <div class="info" aria-live="polite"><h3></h3><p></p><button class="link line" id="back" type="button">${t.side.back}</button></div></div>`)}
</main>
<footer class="col"><div>${social()}</div><p>${t.base}</p></footer><div class="hill col" data-ledge="lie"></div>`;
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
  const desk = $('.desk'), objs = $$('.obj');
  const open = i => { desk.classList.add('open'); objs.forEach((o, k) => o.classList.toggle('on', k === i)); $('.info h3').textContent = t.side.items[i].name; $('.info p').textContent = t.side.items[i].text; sound.play('tap'); };
  objs.forEach((o, i) => o.onclick = () => { open(i); $('#back').focus({ preventScroll: true }); });
  $('#shuffle').onclick = () => { open(Math.random() * objs.length | 0); $('#back').focus({ preventScroll: true }); };
  $('#back').onclick = () => { desk.classList.remove('open'); $('#shuffle').focus({ preventScroll: true }); };
  clock(); roamer?.refresh(false);
}
function show(i) {
  if (i === tab) return; tab = i;
  $('#content').hidden = !!i; $('#daily').hidden = !i;
  $$('.tabs button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  history.replaceState(null, '', i ? '#personal' : location.pathname + location.search);
  scrollTo({ top: 0, behavior: 'instant' }); roamer?.refresh(true);
}
function paint() { const b = $('#theme'); b.setAttribute('aria-pressed', isDark()); b.innerHTML = isDark() ? ui.sun : ui.moon; }
function clock() { const el = $('.who time'); if (el) el.textContent = `${new Date().toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', timeZone: place.zone })} ART`; }
setInterval(clock, 20000);
// La palabra escrita a mano del comienzo va cambiando.
if (!reduced) setInterval(() => { const w = $$('.swap i'), k = w.findIndex(e => e.classList.contains('on')); w.forEach((e, i) => { e.classList.toggle('on', i === (k + 1) % w.length); e.classList.toggle('off', i === k); }); }, 2600);


render();
const poke = $('#poke');
createCharacter($('#me canvas')).then(character => {
  roamer = createRoamer({ character, el: $('#me'), reduced, sound, onLedge: a => poke.setAttribute('aria-label', text[lang].acts[a]) });
  poke.onclick = () => { if (roamer.act()) sound.play('tap'); };
}).catch(e => { console.warn('El sitio sigue sin personaje.', e); root.classList.add('no-me'); });
createCursor();
createGrass({ back: $('#grass-back'), front: $('#grass-front'), reduced, where: () => roamer?.where() || { x: -999, y: 0 } });
