// Puts the site together: node src/build.mjs
// Writes index.html, the case study pages in projects/, and assets/site/*.js and *.css.
import {readingCopy} from './reading.mjs';
import fs from 'fs';import path from 'path';import crypto from 'crypto';import zlib from 'zlib';import {fileURLToPath} from 'url';
const S=path.dirname(fileURLToPath(import.meta.url)),R=path.dirname(S),A=R+'/assets/site',rd=f=>fs.readFileSync(S+'/'+f,'utf8');
// Share the same URLs between preloads, markup, image selection and the worker.
const assets=new Set(),hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex').slice(0,12);
function version(name,bytes){
 const url='/assets/site/'+name+'?v='+hash(bytes);
 assets.add(url);
 return url;
}
const media=new Map();
for(const dir of ['','img/']){
 for(const file of fs.readdirSync(A+'/'+dir).sort()){
  if(!/\.(webp|woff2)$/.test(file))continue;
  const name=dir+file;
  media.set('/assets/site/'+name,version(name,fs.readFileSync(A+'/'+name)));
 }
}
const stamp=s=>s.replace(/\/assets\/site\/(?:img\/)?[\w-]+\.(?:webp|woff2)\b(?!\?)/g,url=>media.get(url)||url);
// image sizes, read from the files
const size=f=>{const b=fs.readFileSync(f),t=b.toString('latin1',12,16);if(t==='VP8X')return[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(t==='VP8 ')return[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];const v=b.readUInt32LE(21);return[1+(v&16383),1+(v>>14&16383)]};
const Z=Object.fromEntries(fs.readdirSync(A+'/img').filter(f=>f.endsWith('.webp')).sort().map(f=>[f.slice(0,-5),[...size(A+'/img/'+f),media.get('/assets/site/img/'+f).split('?v=')[1]]]));
const data=rd('js/data.js').replace('/*SIZES*/{}',()=>JSON.stringify(Z));
const m={exports:{}};new Function('module',data)(m);const D=m.exports;
// comments and indents go, nothing else changes
const lean=s=>s.replace(/^\/\*[\s\S]*?\*\/\n/gm,'').replace(/^\s*\/\/ .*\n/gm,'').replace(/^ +/gm,'').replace(/\n{2,}/g,'\n').trim();
const css=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n+/g,'').trim();
const put=(name,s)=>{s=stamp(s);fs.writeFileSync(A+'/'+name,s);return version(name,s)};
const V={'site.js':put('site.js',[data,...['q','light','s','things','page'].map(f=>rd('js/'+f+'.js'))].map(lean).join('\n')),'more.js':put('more.js',['study','about'].map(f=>lean(rd('js/'+f+'.js'))).join('\n')),'study.css':put('study.css',css(rd('css/study.css'))),'synth.js':put('synth.js',lean(rd('js/synth.js'))),
 css:css(['tokens','q','s','things','about','page'].map(f=>rd('css/'+f+'.css')).join('\n')),work:D.work(),things:D.things(),count:D.O.length,jobs:D.jobs()};
const fill=(s,v)=>s.replace(/\{\{h1:(.*?)\}\}/g,(_,h)=>D.words(h)).replace(/\{\{([\w.]+)\}\}/g,(_,k)=>{if(!(k in v))throw Error('missing '+k);return v[k]});
const body=rd('body.html').trim(),esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const italic='<link rel="preload" as="font" type="font/woff2" href="/assets/site/newsreader-italic.woff2" crossorigin>';
const page=(file,v,content=body)=>fs.writeFileSync(R+'/'+file,stamp(fill(rd('shell.html').replace('{{body}}',()=>content),{...V,priority:italic,alias:'',...v})).trim()+'\n');
const covers={kp:['kp-next'],port:['fit-pw-overview'],wiz:['fit-wiz-colour-dark'],etymo:['fit-app-etymo','fit-etymo-coffee','fit-etymo-avatar'],chords:['ac-cover']};
const meta=w=>{const m=D.metadata(w);return {...m,title:esc(m.title),desc:esc(m.desc)}};
page('index.html',{attrs:'',...meta(),preload:''});
// Keep the home transition available without embedding a second document in the project markup.
const home=fill(body.slice('<body>'.length),V);
const homeTemplate='<script type="application/json" id="home-template">'+JSON.stringify(home).replaceAll('<','\\u003c')+'</script>';
const publicPages=[undefined,...D.W,...D.apps];
const urls=publicPages.map(w=>'  <url><loc>'+D.metadata(w).url+'</loc></url>');
fs.writeFileSync(R+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n');
for(const w of [...D.W,...D.apps]){
 const key=D.apps.includes(w)?(['port','wiz'].includes(w.id)?'utility':w.id):null;
 // The playable keyboard needs synchronous note buffers. Other pages use only the worker.
 const instrument=key==='piano'?lean(rd('js/synth.js'))+'\n':'';
 let script=key&&rd('apps/'+key+'.js');
 let panel='';
 if(key==='yt'){
  // Load the extension's iframe source separately from the page and lunar scene.
  script=script.replace(/^const EXT=(.+);$/m,(_,raw)=>{
   const {css,js,frame,...rest}=JSON.parse(raw);
   panel=put('yt-frame.json',JSON.stringify({css,js,frame}));
   return 'const EXT='+JSON.stringify({...rest,panel})+';';
  });
  if(!panel)throw Error('Missing extension panel source');
 }
 const app=key&&put(key+'.js',instrument+script);
 const panelLink=panel?'<link rel="preload" as="fetch" crossorigin fetchpriority="low" href="'+panel+'">':'';
 const extra=app?' data-app="'+app+'"':'';
 // Match each responsive preload to the source that the browser will display.
 const responsive={piano:['lp-nocturne'],body:['body-cutlayers','body-cutbones'],yt:['yt-moon']}[key]||[];
 const variants=responsive.map(n=>['compact-'+n,(key==='body'?'fit-':'')+n]);
 if(key==='tank')variants.push(['tank-m-ask','tank-d-ask']);
 // The shelf uses a 304px cover on standard displays and 456px on dense displays.
 const book=key==='atlas'?'<link rel="preload" as="image" fetchpriority="high" imagesrcset="/assets/site/atlas-mind.webp 1x, '+D.url('fit-at-b5')+' 1.5x">':'';
 // Start the full-resolution film before inline CSS and scripts. Neither of
 // these studies uses the italic face on its first screen.
 const filmFirst=w.id==='sedp'||w.id==='mp';
 const images=(covers[w.id]||(!key?[D.F[w.id].s[0][0]]:[])).map(name=>'<link rel="preload" as="image" fetchpriority="high" href="'+D.url(name)+'">').join('');
 const early=book+'<link rel="preload" as="script" href="'+V['site.js']+'">'+
  (app?'<link rel="preload" as="script" href="'+app+'">':'')+
  variants.map(pair=>pair.map((name,i)=>'<link rel="preload" as="image" fetchpriority="high" media="'+(i?'(min-width:761px)':'(max-width:760px)')+'" href="'+D.url(name)+'">').join('')).join('')+
  (filmFirst?'':images);
 const content='<body>'+readingCopy(D,w,key,rd(key?'apps/'+key+'.js':'js/study.js'))+(key?'':homeTemplate);
 const style=key?css(rd('apps/'+key+'.css')):w.id==='sedp'?css(rd('css/sedp.css')):'';
 if(key)put(key+'.css',style);
 const vars={priority:filmFirst?images:italic,attrs:' class="deep" data-open="'+w.id+'"'+extra,...meta(w),preload:early+'<link rel="preload" as="script" href="'+V['more.js']+'">'+panelLink+'<style>'+css(rd('css/study.css'))+style+'</style>'+'\n'};
 page('projects/'+w.u+'.html',vars,content);
 if(w.id==='mp'){
  // Old bookmarks get the current study in one request, with the same
  // canonical metadata and a single history entry. Keep query and fragment.
  const alias='<script>history.replaceState(history.state,"","'+D.L+w.u+'.html"+location.search+location.hash)</script>';
  page('projects/mega-poker-full.html',{...vars,alias},content);
 }
}
fs.writeFileSync(R+'/sw.js',rd('cache-worker.js').replace('/*ASSETS*/[]',JSON.stringify([...assets].sort(),null,1)));
// src/styles.html: every token, drawn from tokens.css
{const tk=rd('css/tokens.css'),G=[];for(const l of tk.split('\n')){let m=/^ \/\* (.+) \*\/$/.exec(l);if(m){G.push([m[1],[]]);continue}m=/^ --([\w-]+):(.*?);(?: \/\* (.*) \*\/)?$/.exec(l);if(m)G.at(-1)[1].push(m.slice(1))}
 const show={Colour:n=>'<i class="sw" style="background:var(--'+n+')"></i>','Type size':n=>'<span class="ty" style="font-size:var(--'+n+')">A workout, scored from across the room</span>',Space:n=>'<i class="sp" style="width:min(100%,var(--'+n+'))"></i>',Corners:n=>'<i class="'+(n==='r-phone'?'ph':'bx')+'" style="border-radius:'+(n==='r-sheet'?'0 0 var(--r-sheet) var(--r-sheet)':'var(--'+n+')')+'"></i>',Shadow:n=>'<i class="bx w" style="box-shadow:var(--'+n+')"></i>',Motion:(n,v)=>'<i class="mv" style="'+(/^d-/.test(n)?'transition-duration:var(--'+n+')':'transition-duration:.9s;transition-timing-function:var(--'+n+')')+'"></i>'};
 const light=[...rd('js/light.js').matchAll(/(\w+):\[((?:'#\w{6}',?){6})\]/g)].map(m=>'<li><span>'+([...D.W,...D.apps].find(w=>w.id===m[1])?.name||m[1])+'</span><span class="lt">'+m[2].split(',').map(c=>'<i style="background:'+c.replace(/'/g,'')+'"></i>').join('')+'</span></li>').join('');
 fs.writeFileSync(S+'/styles.html','<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Design tokens | Priyank Agarwal</title><style>'+css(tk)+"@font-face{font-family:F;src:url(../assets/site/inter-tight.woff2) format('woff2');font-weight:400 700}*{box-sizing:border-box}body{margin:0;background:var(--under);color:var(--ink);font:480 var(--t-ui)/1.45 F,system-ui,sans-serif;-webkit-font-smoothing:antialiased}main{background:var(--bg);border-radius:0 0 var(--r-sheet) var(--r-sheet);box-shadow:var(--sh-sheet);padding:64px var(--pad) 96px;margin-bottom:96px}main>*{max-width:var(--w);margin-inline:auto}h1,h2{margin:0 auto;font-weight:500;letter-spacing:-.024em;line-height:1.17}h1{font-size:var(--t-title)}h2{font-size:22px;margin-top:80px;padding-bottom:14px}p{margin:12px auto 0;color:var(--soft)}ul{list-style:none;margin:0 auto;padding:0}li{display:grid;grid-template-columns:7em minmax(0,1fr) minmax(0,1.3fr);gap:var(--s-5);align-items:center;padding:16px 0;border-top:1px solid var(--line)}li .s{color:var(--soft)}li .s b{display:block;font-weight:480;color:var(--ink);overflow-wrap:anywhere}i{display:block}.sw{width:88px;height:44px;border-radius:var(--r-l);box-shadow:inset 0 0 0 1px var(--hair)}.ty{line-height:1.17;letter-spacing:-.02em}.sp{height:14px;border-radius:4px;background:var(--ink)}.bx{width:120px;height:72px;background:var(--line)}.bx.w{background:var(--bg);border-radius:var(--r-l);margin:14px 14px 34px}.ph{width:56px;aspect-ratio:540/1165;background:var(--ink)}.mv{width:28px;height:28px;border-radius:50%;background:var(--ink);transition-property:translate}li:hover .mv{translate:140px 0}.lt{display:flex;gap:6px}.lt i{width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--hair)}@media(max-width:760px){li{grid-template-columns:5.6em minmax(0,1fr)}li .s:last-child{grid-column:2}}</style></head><body><main><h1>Design tokens</h1><p>Drawn from src/css/tokens.css. When to use which is in src/DESIGN.md. Hover a row under Motion to play it.</p>"+G.map(([g,l])=>'<h2>'+g+'</h2><ul>'+l.map(([n,v,d])=>'<li><span>'+n+'</span><span>'+show[g](n,v)+'</span><span class="s">'+(d?'<b>'+d+'</b>':'')+(v.startsWith('linear')?'a spring curve':v)+'</span></li>').join('')+'</ul>').join('')+'<h2>Light</h2><ul class="lg">'+light+'</ul></main></body></html>\n')}
const used=new Set([data.replace(/const Z=.*\n/,''),rd('js/study.js'),rd('js/about.js'),body].join('\n').match(/[a-z]+(?:-[a-z0-9]+)?/g));for(const n in Z)if(!used.has(n)&&!/^(o|ac|at|app|pw|wiz|yt|tank|body|etymo|lp|fit|compact|thumb|legacy|edge)-/.test(n))console.log('unused image',n);
for(const f of['index.html','assets/site/site.js','assets/site/more.js','assets/site/study.css','assets/site/synth.js']){const b=fs.readFileSync(R+'/'+f);console.log(f,(b.length/1024).toFixed(1)+' KB,',(zlib.gzipSync(b).length/1024).toFixed(1)+' KB sent')}
