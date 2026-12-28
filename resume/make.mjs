// Arma el CV en PDF: node resume/make.mjs (necesita Playwright).
import {text,links} from '../src/content.js';import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire(import.meta.url)('playwright');const t=text.en,R=new URL('../',import.meta.url).pathname,D=R+'resume/',mail='alvarez.toba@gmail.com',N=R+'node_modules/';
const data=(f,m)=>`data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
// mismos logos que el sitio
const src=fs.readFileSync(R+'src/logos.js','utf8').replace(/^import uade.*$/m,`const uade='${data(R+'src/media/seal-uade.webp','image/webp')}';`).replace('export const logo','globalThis.logo');
(0,eval)(`(()=>{${src}})()`);
const point='<svg viewBox="0 0 7 9" width="6" height="8"><path fill="#e00000" d="M0 0h2v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-2v-2h1v-1h1v-1h1v-1h-1v-1h-1v-1h-1z"/></svg>';
const jobs=[
['lemon','Lemon','Buenos Aires',[
 ['Brand Lead','May 2025 – Present','Brand, social media and product communications for Argentina, Peru and Colombia.',[
  'Responsible for AI in Marketing: I build AI agents and internal tools for the team.',
  'Lead go-to-market communications for key product launches.',
  'Define the social media strategy and calendar for the three countries.',
  'Write copy and scripts for brand campaigns and work with creators and influencers.']],
 ['Community','Feb 2022 – May 2025','Built and scaled the world’s most active Spanish-speaking crypto community, with over 40,000 members across Argentina, Peru and Colombia.',[
  'Ran the Telegram and Discord channels and worked with the ambassador program.',
  'Designed and ran tours, meetups and booths, and represented Lemon in talks.']]]],
['gate','Gate.io','Remote, Beijing',[['Marketing Analyst','Feb – Nov 2021','Managed the Telegram community for Spain and Latin America, and supported the exchange’s regional growth.']]],
['binfinity','Binfinity','Remote, Tokyo',[['Social Media & Marketing, LatAm','Feb – Sep 2020','First team member in Argentina. Launched and ran the local social channels and the Spanish blog from scratch.']]],
['tgv','TGV','Argentina',[['Marketing Analyst','Jul 2019 – Jan 2022','Managed internal and external communications, email marketing, events and webinars for an IT consulting company.']]]];
const work=[['A world-class community','40K+','members','The most active Spanish-speaking crypto community in the world: 100K+ messages a month.'],['Product launches at scale','5M+','users','Launches in four countries, including Argentina’s first Bitcoin-backed credit card.'],['AI agents in production','3+','countries','A team of bots for reporting, content and social listening that now work as Lemon’s social media team.']];
for(const [n] of work)if(!t.wins.items.some(i=>i[0]===n))throw n;
const job=([id,name,where,roles])=>`<div class="job">${logo(id,name)}<div>${roles.map(([r,w,d,l],i)=>`<div class="role"><h3>${i?'':`<b>${name}</b>`}<span${i?' class="solo"':''}>${r}</span><time>${w} · ${where}</time></h3><p>${d}</p>${l?`<ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`).join('')}</div></div>`;
const sec=(n,b)=>`<section><h2>${point}${n}</h2><div>${b}</div></section>`;
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><title>Tobias Alvarez, Brand Lead, Resume</title><style>
@font-face{font-family:G;font-weight:100 900;src:url(${data(N+'@fontsource-variable/geist/files/geist-latin-wght-normal.woff2','font/woff2')})}
@font-face{font-family:P;src:url(${data(N+'@fontsource/pixelify-sans/files/pixelify-sans-latin-500-normal.woff2','font/woff2')})}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0;min-width:0}
body{width:210mm;height:297mm;padding:15mm 17mm 12mm;font:9.4pt/14pt G;color:#525252;letter-spacing:-.015em}
header{display:flex;align-items:center;gap:17pt;padding-bottom:17pt}header img{width:76pt;height:76pt;border-radius:12pt}
h1{font:500 31pt/32pt P;color:#171717;letter-spacing:0;margin-bottom:4pt}
h1 u{display:inline-block;width:.478em;height:.652em;margin-right:.03em;line-height:.652em;overflow:hidden;color:transparent;text-decoration:none;background:linear-gradient(#171717,#171717) top/100% .111em no-repeat,linear-gradient(#171717,#171717) center/.111em 100% no-repeat}
header p{font-size:10.5pt;line-height:15.5pt}header .c{color:#6f6f6f;font-size:9.4pt}a{color:inherit;text-decoration:none}b{color:#171717;font-weight:600}
section{display:grid;grid-template-columns:92pt 1fr;border-top:.75pt solid #e5e5e5;padding:14pt 0}
h2{display:flex;align-items:center;gap:6pt;font:500 11.5pt/16pt G;color:#171717;letter-spacing:-.03em;align-self:start}
.job{display:grid;grid-template-columns:18pt 1fr;gap:0 11pt}.job+.job{margin-top:11pt;padding-top:11pt;border-top:.75pt solid #efefef}
.logo{width:18pt;height:18pt;display:grid;place-items:center;color:#171717;margin-top:-1pt}.logo svg{display:block;width:18pt;height:18pt}.logo svg.wide{height:auto}
.seal{display:block;width:18pt;height:18pt;background:#171717;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
.role+.role{margin-top:9pt}h3{display:flex;gap:6pt;font:400 10pt/16pt G;align-items:baseline}h3 .solo{color:#171717}h3 time{margin-left:auto;color:#6f6f6f;font-size:8.7pt}
ul{list-style:none;margin-top:3pt}li{position:relative;padding-left:10pt}li+li{margin-top:1.5pt}li::before{content:'';position:absolute;left:1pt;top:6pt;width:2.4pt;height:2.4pt;background:#e00000}
.nums{display:grid;grid-template-columns:repeat(3,1fr)}.nums div{padding-right:8pt}.nums b{white-space:nowrap;font-size:9.2pt}.nums small{font-size:11pt;letter-spacing:-.03em}.nums div+div{border-left:.75pt solid #e5e5e5;padding-left:13pt}.nums strong{display:block;font:500 19pt/23pt G;letter-spacing:-.04em;color:#e00000}.nums b,.nums span{display:block}.nums span{font-size:8.7pt;line-height:12pt;color:#6f6f6f}
.line{display:flex;align-items:center;gap:11pt}.line .logo{margin:0;flex:none}.line time{margin-left:auto;color:#6f6f6f;font-size:8.7pt}
.langs{display:flex;gap:34pt}.langs .line{gap:11pt}
</style><header><img src="${data(D+'foto.png','image/png')}" alt="Tobias Alvarez"><div><h1><u>T</u>obias Alvarez</h1><p><b>Brand Lead</b> · ${t.base.replace('Based in ','')}</p><p class="c"><a href="mailto:${mail}">${mail}</a> · <a href="${links.linkedin}">linkedin.com/in/tobias-alvarez</a> · <a href="${links.x}">x.com/toalvarez</a></p></div></header>
${sec('About','<p>I build brands, communities and products with AI. Now at Lemon, a fintech with <b>over 5 million users</b>.</p>')}
${sec('Experience',jobs.map(job).join(''))}
${sec('Highlights',`<div class="nums">${work.map(([n,k,u,d])=>`<div><strong>${k} <small>${u}</small></strong><b>${n}</b><span>${d}</span></div>`).join('')}</div>`)}
${sec('Education',`<div class="line">${logo('uade','UADE')}<span><b>UADE</b>&ensp;${t.school.items[0].role}</span><time>${t.school.items[0].when}</time></div>`)}
${sec('Languages',`<div class="langs">${t.school.langs.items.map(([id,a,b])=>`<div class="line">${logo(id,a)}<span><b>${a}</b>&ensp;${b}</span></div>`).join('')}</div>`)}</html>`;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
console.log('fin',await p.evaluate(()=>document.body.lastElementChild.getBoundingClientRect().bottom),'de 1123');
await p.pdf({path:R+'public/Tobias-Alvarez-Resume.pdf',preferCSSPageSize:true,printBackground:true});await b.close();
