import '@fontsource-variable/geist/wght.css';
import '@fontsource/pixelify-sans/latin-500.css';
import './style.css';
import { text, links, resume, place, post, walls, wins, clips, frame } from './content.js';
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

const media = Object.fromEntries(Object.entries(import.meta.glob(['./media/*.webp', '!./media/out-*.webp', '!./media/{talk,van}.webp'], { eager: true, import: 'default' })).map(([k, v]) => [k.slice(8, -5), v]));
const photo = (id, alt = '') => `<img src="${media[id]}" alt="${alt}" loading="lazy" decoding="async">`;
// data-ledge: bordes superiores donde se puede parar el personaje, y qué hace ahí.
const contact = n => n === 'Resume' ? `<a class="link" href="${resume}" target="_blank" rel="noopener" aria-label="${lang === 'es' ? 'CV en PDF, en inglés' : 'Resume PDF'}">${lang === 'es' ? 'CV' : 'Resume'}</a>` : n === 'Mail' ? `<button class="link" type="button" data-mail aria-label="Mail: ${text[lang].copy}">Mail</button>` : `<a class="link" href="${links[n.toLowerCase()]}">${n}</a>`;
const social = () => ['X', 'LinkedIn', ...(resume ? ['Resume'] : []), 'Mail'].map(contact).join('<span aria-hidden="true">/</span>');
const dots = Array.from({ length: 25 }, (_, i) => Math.hypot(i % 5 - 2, Math.floor(i / 5) - 2)).map(d => `<i${d > 2.5 ? ' class="no"' : ` style="--d:${d.toFixed(2)}"`}></i>`).join('');
const hour = `<span class="clock"><span class="pulse" aria-hidden="true">${dots}</span><time></time></span>`;
const COPIES = 4; // alcanza para pantallas de hasta 6.000 px
function view(t) {
  let n = 0; // cada palabra aparece un poco después de la anterior
  // Lo que va entre ** se destaca.
  const words = s => s.replace(/\*\*([.,;:!?]+)(?=\s|$)/g, '$1**').split('**').map((part, i) => part.replace(/\S+/g, w => `<${i % 2 ? 'b' : 'span'} class="w" style="--i:${n++}">${w}</${i % 2 ? 'b' : 'span'}>`)).join('');
  const ch = (id, title, body, act, edge = 'top') => `<section class="chapter${act === undefined ? '' : ' rows'}" id="${id}"${act ? ` data-ledge="${act}" data-edge="${edge}" data-end` : ''}><h2>${ui.point}${title}</h2>${body}</section>`; // se para donde cambia el fondo, menos al final del carrusel: ahí siempre camina
  const wall = (key, items) => `<div class="walk" data-ledge="walk" data-edge="bottom"><div class="wall" data-wall="${key}" data-copies="${COPIES}"><div class="track">${Array.from({ length: COPIES }, (_, c) => walls[key].map(([id, ratio], k) => `<button type="button" data-k="${k}" ${c ? 'tabindex="-1" aria-hidden="true"' : `aria-label="${t.wall.open} ${items[k][0]}"`}><span>${items[k][0]}</span><img src="${media[id]}" alt="" style="--r:${ratio}${!frame[id] ? '' : frame[id] === 'fit' ? ';object-fit:contain;background:#ebecf1' : `;object-position:${frame[id]} 50%`}" loading="lazy" decoding="async"><small>${items[k][1].replace('.', '')}${items[k][3] ? ` · <em>${items[k][3]}</em>` : ''}</small></button>`).join('')).join('')}</div></div></div>`;
  const head = o => `${logo(o.id, o.name)}<span class="who-where"><span class="name">${o.name}</span><span class="kind">${o.role}</span></span><span class="when">${o.when}</span>`;
  const job = o => `<li><button class="job" type="button" aria-expanded="false" aria-controls="job-${o.id}">${head(o)}${ui.more}</button><div class="fold" id="job-${o.id}" inert><div>${o.roles.map(([n, w, d, list]) => `<div class="role"><p class="kind">${n ? `<b>${n}</b>` : ''}<span>${[w, o.where].join(' · ')}</span></p><p>${d}</p>${list ? `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div></div></li>`;
  return `<a class="skip" href="#content">${t.skip}</a>
<div class="bar col">
  <div class="tabs" role="tablist">${t.tabs.map((n, i) => `<button role="tab" id="tab${i}" aria-controls="${['content', 'daily'][i]}" aria-selected="${tab === i}">${n}</button>`).join('<span aria-hidden="true">/</span>')}</div>
  <button class="link" id="lang" type="button" aria-label="${t.tools.lang}">${lang === 'es' ? 'ES' : 'EN'}</button>
  <button class="link" id="sound" type="button" aria-label="${t.tools.sound}" aria-pressed="${sound.on}">${sound.on ? ui.sound : ui.mute}</button>
  <button class="link" id="theme" type="button" aria-label="${t.tools.theme}" aria-pressed="${isDark()}">${isDark() ? ui.sun : ui.moon}</button>
</div>
<main class="col" id="content" role="tabpanel" aria-labelledby="tab0" ${tab ? 'hidden' : ''}>
  <header class="hello"><div class="stage" data-ledge="dance" data-edge="bottom" data-home><div class="id"><h1>${t.about.name}</h1>
    <div class="who">${social()}${hour}</div></div></div>
    <p>${words(t.about.hello)} <span class="keep">${words(t.about.start)} <span class="swap w" style="--i:${n++}">${t.about.words.map((w, i) => `<i${i ? ' aria-hidden="true"' : ' class="on"'}>${[...w].map((c, k) => `<b style="--k:${k}">${c === ' ' ? '&nbsp;' : c}</b>`).join('')}</i>`).join('')}</span></span></p>
    <ul class="points">${t.about.rest.map(p => `<li><span class="w" style="--i:${n}">${ui.point}</span><p>${words(p)}</p></li>`).join('')}</ul><div class="place"><p class="base">${words(t.base)}</p>${hour}</div></header>
  ${ch('wins', t.wins.title, `<div class="cards">${t.wins.items.map(([, , line], i) => `<button type="button" aria-haspopup="dialog"><span class="icon">${ui.wins[i]}</span><span class="line">${line.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</span><span class="plus">${ui.plus}</span></button>`).join('')}</div>`, 'trophy', 'bottom')}
  ${ch('work', `${t.work.title}<span class="turn">${[-3, 3].map(n => `<button type="button" data-turn="${n}" aria-label="${n < 0 ? t.wall.prev : t.wall.next}">${n < 0 ? ui.prev : ui.next}</button>`).join('')}</span>`, wall('work', t.work.items))}
  ${ch('jobs', t.jobs.title, `<ul>${t.jobs.items.map(job).join('')}</ul>`, '')}
  ${ch('school', t.school.title, `<ul>${t.school.items.map(o => `<li class="job">${head(o)}</li>`).join('')}</ul><h2>${ui.point}${t.school.langs.title}</h2><ul>${t.school.langs.items.map(([id, a, b]) => `<li class="job">${logo(id, a)}<span class="who-where name">${a}</span><span class="when">${b}</span></li>`).join('')}</ul>`, 'laptop')}
  ${ch('next', t.next.title, `<p class="next">${t.next.body}</p>`, 'read')}
</main>
<main class="col" id="daily" role="tabpanel" aria-labelledby="tab1" ${tab ? '' : 'hidden'}>
  <header class="open" data-ledge="point" data-edge="bottom" data-end data-intro><picture class="real"><source media="(max-width:619px)" srcset="${media['tobias-alta']}"><img src="${media.tobias}" width="648" height="800" alt="${t.daily.photo}"></picture><h1>${t.daily.title}</h1>${t.daily.intro.map(b => `<p class="say">${b}</p>`).join('')}</header>
  ${/* se para al final de cada tema y hace algo de ese tema: celular, moneda, los bots que lo corren, pelota, dados; el mapa lo mira en la colina */ t.daily.parts.map((p, i) => ch(`part${i}`, p.lead, p.body.map(b => `<p class="say">${b}</p>`).join(''), ['phone', 'coin', 'bots', 'juggle', 'dice', ''][i], 'bottom')).join('')}
</main>
<footer class="col"><span class="name">Tobias</span><div>${social()}</div></footer><div class="hill col" data-ledge="lie"></div>`;
}

// Mail no abre ninguna app: copia la dirección y avisa. Si el navegador no deja, la muestra para copiarla a mano.
const note = document.createElement('div'); note.id = 'note'; note.setAttribute('role', 'status'); document.body.append(note); let hush = 0;
async function copy(value) {
  try { await navigator.clipboard.writeText(value); return true; } catch {}
  const back = document.activeElement, box = document.createElement('textarea'); box.value = value; box.readOnly = true; box.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
  document.body.append(box); box.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} box.remove(); back?.focus({ preventScroll: true }); return ok;
}
async function mail() {
  const ok = await copy(links.mail), t = text[lang]; sound.play('tap');
  note.innerHTML = `${ok ? t.copied : t.manual}<b>${links.mail}</b>`; note.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => note.classList.remove('on'), ok ? 2600 : 9000);
}
function render() {
  const t = text[lang]; root.lang = lang; document.title = t.title;
  $('#app').innerHTML = view(t);
  $('#lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; store.set('site-lang', lang); render(); bubble.textContent = text[lang].me; $('#lang').focus(); };
  $('#sound').onclick = e => { const b = e.currentTarget, on = sound.toggle(); store.set('sound', on ? 'on' : 'off'); b.setAttribute('aria-pressed', on); b.innerHTML = on ? ui.sound : ui.mute; };
  $$('[data-mail]').forEach(b => { b.onclick = mail; });
  $('#theme').onclick = () => { root.dataset.scheme = isDark() ? 'light' : 'dark'; store.set('site-scheme', root.dataset.scheme); paint(); };
  $$('.tabs button').forEach((b, i) => {
    b.onclick = () => show(i);
    b.onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { show(1 - i); $('#tab' + tab).focus(); } };
  });
  $$('button.job').forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-expanded') !== 'true', fold = b.nextElementSibling;
    b.setAttribute('aria-expanded', on); fold.inert = !on; sound.play('tap');
  });
  $$('.cards button').forEach((b, i) => { b.onclick = () => card(b, t.wall, wins[i], t.wins.items[i]); });
  const w = $('.wall'); row.mount(w); w.onclick = e => { const b = e.target.closest('button'); if (b) zoom(b, t.wall, walls.work[b.dataset.k], t.work.items[b.dataset.k]); };
  $$('[data-turn]').forEach(b => { b.onclick = () => row.turn(+b.dataset.turn); });
  clock(); roamer?.refresh(false);
}
// Si se cierra mientras todavía se abre, vuelve desde donde está: guarda esa posición y recién ahí mide.
function halt(el) {
  const on = el.getAnimations(); if (!on.length) return {};
  const { transform, clipPath, opacity } = getComputedStyle(el), now = { transform, opacity, ...(clipPath !== 'none' && { clipPath }) }; on.forEach(a => a.cancel()); return now;
}
// Al tocar una imagen de la pared se ve grande, con qué es y el enlace al posteo.
function zoom(from, t, [id, , url, site], [name, when, about]) {
  const el = document.createElement('div'), out = (label, href) => `<a class="link line" href="${href}" target="_blank" rel="noopener">${label}${ui.out}</a>`; sound.play('tap');
  el.className = 'zoom'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', name);
  el.innerHTML = `${photo(id)}<div><h3>${name} <span>${when}</span></h3><p>${about}</p><p class="see">${site ? out(t.site, site) : ''}${url ? out(t.see, post(url)) : ''}<button class="link line" type="button">${t.close}</button></p></div>`;
  // La foto crece desde su lugar en la pared y al cerrar vuelve ahí.
  const thumb = from.querySelector('img'), big = el.querySelector('img'); big.loading = 'eager'; big.style.transformOrigin = '0 0';
  const move = (back, done) => {
    const now = halt(big), a = thumb.getBoundingClientRect(), b = big.getBoundingClientRect(); if (reduced || !b.width) { done?.(); return; }
    // La miniatura es un recorte redondeado de la foto: misma escala a lo ancho y a lo alto, y el resto se tapa de a poco.
    const css = getComputedStyle(thumb), k = Math[css.objectFit === 'contain' ? 'min' : 'max'](a.width / b.width, a.height / b.height), px = parseFloat(css.objectPosition) / 100;
    const ox = (b.width * k - a.width) * px, oy = (b.height * k - a.height) / 2, cut = n => `${n / k}px`;
    const small = { transform: `translate(${a.left - b.left - ox}px,${a.top - b.top - oy}px) scale(${k})`, clipPath: `inset(${cut(oy)} ${cut(b.width * k - a.width - ox)} ${cut(oy)} ${cut(ox)} round ${cut(parseFloat(css.borderRadius))})`, filter: back ? 'saturate(1) contrast(1)' : css.filter }, full = { transform: 'none', clipPath: `inset(0px 0px 0px 0px round ${getComputedStyle(big).borderRadius})`, filter: 'saturate(1) contrast(1)' };
    const go = big.animate(back ? [{ ...full, ...now }, small] : [small, full], { duration: back ? 300 : 420, easing: 'cubic-bezier(.2,.8,.2,1)', fill: back ? 'forwards' : 'none' }); if (done) go.onfinish = done;
  };
  let closed = false;
  const close = () => {
    if (closed) return; closed = true; $('#app').inert = false; removeEventListener('keydown', key); from.focus({ preventScroll: true }); el.classList.add('out'); thumb.style.filter = 'saturate(1) contrast(1)';
    move(true, () => { el.remove(); thumb.style.visibility = ''; requestAnimationFrame(() => { thumb.style.filter = ''; }); });
  }, key = e => { if (e.key === 'Escape') close(); };
  el.onclick = e => { if (!e.target.closest('a')) close(); }; addEventListener('keydown', key);
  big.style.visibility = 'hidden'; document.body.append(el); $('#app').inert = true;
  new ResizeObserver(() => { el.lastElementChild.style.width = `${Math.max(big.offsetWidth, Math.min(440, innerWidth - 48))}px`; }).observe(big); // el texto arranca en el borde de la foto
  big.decode().catch(() => {}).then(() => { big.style.visibility = ''; if (closed) return; move(false); if (!reduced) thumb.style.visibility = 'hidden'; }); el.querySelector('button').focus({ preventScroll: true });
}
// Al tocar un hito, la tarjeta crece desde su lugar con la foto y el texto completo.
function card(from, t, id, [name, about]) {
  const el = document.createElement('div'); sound.play('tap'); el.className = 'sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', name);
  const clip = clips[id], shut = `<button class="plus" type="button" aria-label="${t.close}">${ui.plus}</button>`, photo = `<img src="${media[id]}" alt=""${id === 'win-crowd' ? ' style="object-position:50% 80%"' : ''}>`;
  el.innerHTML = clip
    ? `<div class="film"><a href="https://www.youtube.com/watch?v=${clip}" target="_blank" rel="noopener" aria-label="${t.play}: ${name}">${photo}<i>${ui.play}</i></a><div><h3>${name}</h3><p>${about}</p>${shut}</div></div>`
    : `<div>${photo}<div><h3>${name}</h3><p>${about}</p></div>${shut}</div>`;
  // YouTube se carga recién al darle play. En la versión de un solo archivo no se puede incrustar: abre el link.
  if (clip && import.meta.env.MODE !== 'single') el.querySelector('a').onclick = e => { e.preventDefault(); e.currentTarget.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${clip}?autoplay=1&playsinline=1&rel=0" title="${name}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; };
  const box = el.firstChild, move = (back, done) => {
    if (reduced) { done?.(); return; }
    const now = halt(box), a = from.getBoundingClientRect(), b = box.getBoundingClientRect(), small = { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, borderRadius: `${20 * b.width / a.width}px / ${20 * b.height / a.height}px`, opacity: 0 }, full = { transform: 'none', borderRadius: '24px', opacity: 1 };
    const go = box.animate(back ? [{ ...full, ...now }, small] : [small, { opacity: 1, offset: .35 }, full], { duration: back ? 240 : 380, easing: 'cubic-bezier(.2,.8,.2,1)', fill: back ? 'forwards' : 'none' }); if (done) go.onfinish = done;
  };
  let closed = false;
  const close = () => { if (closed) return; closed = true; $('#app').inert = false; removeEventListener('keydown', key); from.focus({ preventScroll: true }); el.classList.add('out'); move(true, () => el.remove()); }, key = e => { if (e.key === 'Escape') close(); };
  el.onclick = e => { if (e.target === el || e.target.closest('button')) close(); }; addEventListener('keydown', key);
  document.body.append(el); $('#app').inert = true; move(false); el.querySelector('button').focus({ preventScroll: true });
}
// Trabajo y personal son las dos caras de la misma hoja: al cambiar, la página gira como una moneda y de canto cambia el contenido.
// La marca de foco aparece recién con Tab y se va al tocar o hacer clic.
addEventListener('keydown', e => { if (e.key === 'Tab') document.documentElement.classList.add('tabbing'); }, true);
addEventListener('pointerdown', () => document.documentElement.classList.remove('tabbing'), true);
let angle = tab * 180, turning = 0, hero = null;
function side(i) { const a = $('#content'), b = $('#daily'); if (b.hidden === !i) return; a.hidden = !!i; b.hidden = !i; scrollTo({ top: 0, behavior: 'instant' }); }
function show(i) {
  if (i === tab) return; tab = i; if (i) hero?.loadDaily();
  $$('.tabs button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  history.replaceState(null, '', i ? '#personal' : location.pathname + location.search);
  if (reduced) { side(i); roamer?.refresh(true); return; }
  cancelAnimationFrame(turning); root.classList.add('turning');
  const from = angle, to = i * 180, start = performance.now(), time = 850 * Math.max(.4, Math.abs(to - from) / 180);
  const frame = now => {
    const k = Math.min(1, Math.max(0, (now - start) / time)); angle = from + (to - from) * (k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
    const back = angle > 90, lean = back ? angle - 180 : angle, open = Math.cos(lean * Math.PI / 180); side(back ? 1 : 0);
    const page = $(back ? '#daily' : '#content'), foot = $('footer'); $(back ? '#content' : '#daily').style.cssText = '';
    if (k < 1) {
      page.style.transformOrigin = `50% ${scrollY + innerHeight / 2 - page.offsetTop}px`; page.style.transform = `perspective(1700px) rotateY(${lean}deg)`;
      page.style.opacity = Math.min(1, open * 1.6); foot.style.opacity = open; turning = requestAnimationFrame(frame);
    } else { page.style.cssText = foot.style.cssText = ''; root.classList.remove('turning'); roamer?.refresh(true); }
  };
  turning = requestAnimationFrame(frame);
}
function paint() { const b = $('#theme'); b.setAttribute('aria-pressed', isDark()); b.innerHTML = isDark() ? ui.sun : ui.moon; }
function clock() { const now = new Date().toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', timeZone: place.zone }); $$('.clock time').forEach(el => { el.innerHTML = `${now}<span> ART</span>`; }); }
setInterval(clock, 20000);
// La palabra escrita a mano del comienzo va cambiando.
if (!reduced) setInterval(() => { const w = $$('.swap i'), k = w.findIndex(e => e.classList.contains('on')); w.forEach((e, i) => { e.classList.toggle('on', i === (k + 1) % w.length); e.classList.toggle('off', i === k); }); }, 2600);

sound.on = store.get('sound') !== 'off'; // quien lo apaga lo encuentra apagado al volver
const row = createWall({ reduced });
render();
const poke = $('#poke'), bubble = $('#bubble'); let stood = '', quiet = 0; // stood: dónde está parado
createCharacter($('#me canvas')).then(character => {
  hero = character; if (tab) hero.loadDaily();
  roamer = createRoamer({ character, el: $('#me'), reduced, sound, pace: () => row.speed(), block: x => row.block(x), onLedge: (a, busy) => {
    poke.setAttribute('aria-label', text[lang].acts[a] || ''); if (busy || a !== stood) bubble.classList.remove('on'); stood = a;
  }, onPoint() { bubble.textContent = text[lang].me; bubble.classList.add('on'); clearTimeout(quiet); quiet = setTimeout(() => bubble.classList.remove('on'), 4200); } });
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
