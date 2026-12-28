// Genera la imagen de la vista previa del link (public/og-hi.png). Uso: node og/make.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url), b64 = p => readFileSync(new URL(p, root)).toString('base64');
const CUADRO = [5, 1], W = 110, H = 178, K = 6, ALTO = 94; // columna y fila del saludo en la hoja, tamaño del cuadro, aumento y hasta qué fila se ve (la campera)
const html = `<!doctype html><style>
@font-face{font-family:G;font-weight:100 900;src:url(data:font/woff2;base64,${b64('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')})}
@font-face{font-family:P;src:url(data:font/woff2;base64,${b64('node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-500-normal.woff2')})}
body{margin:0;width:1200px;height:630px;background:#fff;color:#161616;font:400 32px/46px G;letter-spacing:-.03em;-webkit-font-smoothing:antialiased;display:flex;align-items:center;gap:44px;box-sizing:border-box;padding:0 40px 0 0}
.yo{position:relative;margin-left:-68px;flex:none;width:${W * K}px;height:${ALTO * K}px;align-self:flex-end}
.yo i{position:absolute;inset:0;background:url(data:image/webp;base64,${b64('src/sprites/wave.webp')}) -${CUADRO[0] * W * K}px -${CUADRO[1] * H * K}px/${990 * K}px auto;image-rendering:pixelated}
h1{margin:0 0 30px;font-size:100px;line-height:97px;font-weight:500;white-space:nowrap}p{margin:0;color:#555;text-wrap:pretty}b{font-weight:500;color:#161616}
.p{font-family:P;letter-spacing:0;font-weight:500}.r{color:#e00000;font-size:37px;white-space:nowrap}</style>
<div class="yo"><i></i></div><div><h1>Hello,<br>I’m T<span class="p">obias!</span></h1><p>I’m a <b>Brand Lead</b> currently working at Lemon, a fintech with <b>over 5&nbsp;million users.</b><br>I build <span class="p r">with AI.</span></p></div>`;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: new URL('public/og-hi.png', root).pathname }); await b.close();
