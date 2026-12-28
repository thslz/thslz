import '@fontsource-variable/geist/wght.css';
import './style.css';
import { text, links, stack, place } from './content.js';
import { brand, brands, ui } from './icons.js';
import { objects } from './objects.js';
import { sound } from './sound.js';
import { createCharacter } from './character.js';
import { createRoamer } from './roamer.js';

const $ = (s, el = document) => el.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, sysDark = matchMedia('(prefers-color-scheme: dark)');
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : sysDark.matches;
let lang = store.get('lang') === 'en' ? 'en' : 'es', tab = location.hash === '#personal' ? 1 : 0;
let character = null, roamer = null, portraits = [];

const mock = '<span class="mock"><i class="top"><i></i><i></i><i></i><i></i></i><i class="big"></i><span class="low"><i></i><i></i><i></i></span></span>';
// data-ledge: bordes superiores donde se puede parar el personaje, y qué hace ahí.
// data-from: desde qué fracción del ancho está libre de texto.
function view(t) {
  const words = t.role.split(' ').map((w, i) => `<span class="w" style="--i:${i + 4}">${w}</span>`).join(' ');
  const ch = (id, title, body, rows) => `<section class="chapter${rows ? ' rows' : ''}" id="${id}"><h2${rows ? ` data-ledge="${rows}" data-edge="bottom" data-from=".45"` : ''}>${title}</h2>${body}</section>`;
  return `<a class="skip" href="#content">${t.skip}</a>
<div class="bar col"><div class="face" data-face="0"></div>
  <div class="tabs" role="tablist">${t.tabs.map((n, i) => `${i ? '<span aria-hidden="true">/</span>' : ''}<button role="tab" id="tab${i}" aria-controls="${['content', 'daily'][i]}" aria-selected="${tab === i}">${n}</button>`).join('')}</div>
  <button class="btn icon" id="lang" type="button" aria-label="${t.tools.lang}">${lang === 'es' ? 'ES' : 'EN'}</button>
  <button class="btn icon" id="sound" type="button" aria-label="${t.tools.sound}" aria-pressed="${sound.on}">${sound.on ? ui.sound : ui.mute}</button>
  <button class="btn icon" id="theme" type="button" aria-label="${t.tools.theme}" aria-pressed="${isDark()}">${isDark() ? ui.sun : ui.moon}</button>
</div>
<main class="col" id="content" role="tabpanel" aria-labelledby="tab0" ${tab ? 'hidden' : ''}>
  <h1 class="hello"><b>${t.hello}</b> <span class="hand" aria-hidden="true">👋</span> ${words}</h1>
  <p class="bio">${t.bio}</p>
  <div class="cta"><a class="btn main" href="${links.telegram}">${t.cta[0]}</a><a class="btn" href="#work">${t.cta[1]}</a><a class="btn icon" href="${links.telegram}" aria-label="Telegram">${brand('telegram', 17)}</a><a class="btn icon" href="${links.github}" aria-label="GitHub">${brand('github', 17)}</a></div>
  ${ch('work', t.work.title, `<ul class="works">${t.work.items.map((p, i) => `<li><div class="shot" ${['data-ledge="dance" data-from=".35" data-size="1.2"', 'data-ledge="juggle" data-from=".2"', 'data-ledge="juggle" data-from=".2"'][i]}${p.image ? ` style="background-image:url(${p.image})"` : ''}>${p.image ? '' : mock}</div><span class="name">${p.name}</span> <span class="kind">${p.kind}</span></li>`).join('')}</ul>`)}
  ${ch('side', t.side.title, `<div class="desk" data-ledge="laptop" data-from=".5">${t.side.items.map((o, i) => `<button class="obj" type="button" aria-label="${o.name}">${objects[i]}</button>`).join('')}
    <div class="pick">${t.side.hint} <button class="btn" id="shuffle" type="button">${ui.dice}${t.side.shuffle}</button></div>
    <div class="info" aria-live="polite"><h3></h3><p></p><button class="btn" id="back" type="button">${ui.back}${t.side.back}</button></div></div>`)}
  ${ch('jobs', t.jobs.title, `<ul>${t.jobs.items.map(([n, r, w]) => `<li><i aria-hidden="true">${n[0]}</i><div><span class="name">${n}</span><span class="kind">${r}</span></div><span class="when">${w}</span></li>`).join('')}</ul>`, 'wave')}
  ${ch('writing', t.writing.title, `<ul>${t.writing.items.map(([n, w]) => `<li><i aria-hidden="true">✎</i><div class="name">${n}</div><span class="when">${w}</span></li>`).join('')}</ul>`, 'juggle')}
  ${ch('stack', t.stack.title, `<div class="stack" data-ledge="laptop" data-from=".4"><ul>${stack.map(k => `<li style="--c:${['github', 'vercel'].includes(k) ? 'var(--ink)' : '#' + brands[k].hex}">${brand(k)}${brands[k].title}</li>`).join('')}</ul><div class="graph"><p>${t.stack.graph}<span>${t.stack.pending}</span></p><div class="cells" aria-hidden="true">${'<i></i>'.repeat(364)}</div></div></div>`)}
</main>
<main class="col" id="daily" role="tabpanel" aria-labelledby="tab1" ${tab ? '' : 'hidden'}>
  <h1 class="say"><b>${t.daily.intro[0]}</b> ${t.daily.intro[1]}</h1>
  ${t.daily.parts.map((p, i) => `<section class="part"><p class="say"><span class="face" data-face="${i + 1}"></span><b>${p.lead}</b> ${p.body[0]}</p>${p.body.slice(1).map(b => `<p class="say">${b}</p>`).join('')}
  <div class="photos${p.photos > 1 ? ' even' : ''}"><div>${t.daily.photo}</div><div data-ledge="${['dance', 'laptop', 'juggle'][i]}" data-from="0">${t.daily.photo}</div></div></section>`).join('')}
</main>
<footer class="col" data-ledge="dance" data-from=".2"><div><a href="${links.telegram}">Telegram</a><a href="${links.github}">GitHub</a><time></time></div><p>${t.sample}</p></footer>`;
}

function render() {
  const t = text[lang]; root.lang = lang; document.title = t.title;
  $('#app').innerHTML = view(t);
  $('#lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; store.set('lang', lang); render(); $('#lang').focus(); };
  $('#sound').onclick = e => { const b = e.currentTarget, on = sound.toggle(); b.setAttribute('aria-pressed', on); b.innerHTML = on ? ui.sound : ui.mute; };
  $('#theme').onclick = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; store.set('theme', root.dataset.theme); paint(); };
  $$('.tabs button').forEach((b, i) => {
    b.onclick = () => show(i);
    b.onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { show(1 - i); $('#tab' + tab).focus(); } };
  });
  const desk = $('.desk'), objs = $$('.obj');
  const open = i => { desk.classList.add('open'); objs.forEach((o, k) => o.classList.toggle('on', k === i)); $('.info h3').textContent = t.side.items[i].name; $('.info p').textContent = t.side.items[i].text; sound.play('tap'); };
  objs.forEach((o, i) => o.onclick = () => { open(i); $('#back').focus({ preventScroll: true }); });
  $('#shuffle').onclick = () => { open(Math.random() * objs.length | 0); $('#back').focus({ preventScroll: true }); };
  $('#back').onclick = () => { desk.classList.remove('open'); $('#shuffle').focus({ preventScroll: true }); };
  $('#poke span').textContent = t.poke;
  clock(); faces(); roamer?.refresh(false);
}
function show(i) {
  if (i === tab) return; tab = i;
  $('#content').hidden = !!i; $('#daily').hidden = !i;
  $$('.tabs button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  history.replaceState(null, '', i ? '#personal' : location.pathname + location.search);
  scrollTo({ top: 0, behavior: 'instant' }); roamer?.refresh(true);
}
const faces = () => $$('[data-face]').forEach(f => { if (portraits[f.dataset.face]) f.style.backgroundImage = `url(${portraits[f.dataset.face]})`; });
function paint() { const b = $('#theme'); b.setAttribute('aria-pressed', isDark()); b.innerHTML = isDark() ? ui.sun : ui.moon; character?.dark(isDark()); }
function clock() { const el = $('footer time'); if (el) el.textContent = `${new Date().toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', timeZone: place.zone })} / ${place[lang]}`; }
setInterval(clock, 20000); sysDark.addEventListener('change', paint);

render();
const poke = $('#poke');
try {
  character = createCharacter($('#me canvas'));
  portraits = [[.35, 0], [-.45, -.1], [.1, .22], [.5, -.12]].map(p => character.portrait(...p)); faces();
  roamer = createRoamer({ character, el: $('#me'), reduced, sound, onLedge: a => poke.setAttribute('aria-label', `${text[lang].poke}: ${text[lang].acts[a]}`) });
  character.dark(isDark());
  poke.onclick = () => { roamer.act(); sound.play('tap'); poke.classList.add('used'); };
} catch (e) { console.warn('Sin WebGL, el sitio sigue sin personaje.', e); root.classList.add('no3d'); }
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const r = poke.getBoundingClientRect(), clamp = v => Math.max(-1, Math.min(1, v));
  character?.look(clamp((e.clientX - r.left - r.width / 2) / innerWidth * 2), clamp((e.clientY - r.top) / innerHeight * 2));
});
