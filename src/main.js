import '@fontsource-variable/archivo/wdth.css';
import './style.css';
import { jobs, projects, facts } from './content.js';
import { createCharacter } from './character.js';
import { createRoamer } from './roamer.js';

const $ = s => document.querySelector(s);
const root = document.documentElement;

$('#jobs').innerHTML = jobs.map(j => `<li><span class="soft">${j.when}</span><div><strong>${j.role}</strong><span class="soft">${j.place}</span><p>${j.text}</p></div></li>`).join('');
$('#projects').innerHTML = projects.map(p => `<article><div class="shelf" data-ledge="${p.scene}"><div class="cap"><strong>${p.name}</strong><p>${p.text}</p></div></div><div class="shot" style="--c:${p.color}${p.image ? `;background-image:url(${p.image})` : ''}">${p.image ? '' : 'Captura o video'}</div></article>`).join('');
$('#facts').innerHTML = facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');

// Tema: sigue al sistema hasta que la persona elige.
const themeBtn = $('#theme'), sysDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : sysDark.matches;
let character = null;
const paint = () => { themeBtn.setAttribute('aria-pressed', isDark()); character?.dark(isDark()); };
themeBtn.onclick = () => {
  root.dataset.theme = isDark() ? 'light' : 'dark'; paint();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
};
sysDark.addEventListener('change', paint); paint();

const labels = { dance: 'Hacer que baile', juggle: 'Hacer que haga jueguitos con la pelota', laptop: 'Hacer que use la notebook', wave: 'Hacer que salude' };
const poke = $('#poke'), reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
try {
  character = createCharacter($('#me canvas')); paint();
  const roamer = createRoamer({ character, el: $('#me'), reduced, onLedge: scene => poke.setAttribute('aria-label', `Tocame: ${labels[scene]}`) });
  poke.onclick = () => { roamer.act(); poke.classList.add('used'); };
} catch (e) { console.warn('Sin WebGL, el sitio sigue sin personaje.', e); root.classList.add('no3d'); }
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const r = poke.getBoundingClientRect(), clamp = v => Math.max(-1, Math.min(1, v));
  character?.look(clamp((e.clientX - r.left - r.width / 2) / innerWidth * 2), clamp((e.clientY - r.top) / innerHeight * 2));
});

const sections = [...document.querySelectorAll('section')], links = [...document.querySelectorAll('nav a')];
const mark = () => {
  const now = sections.findLast(s => s.getBoundingClientRect().top <= innerHeight * .4) || sections[0];
  for (const a of links) a.hash === '#' + now.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
};
addEventListener('scroll', mark, { passive: true }); mark();
