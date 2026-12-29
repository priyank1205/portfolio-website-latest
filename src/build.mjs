// Puts the site together: node src/build.mjs
// Writes index.html, the case study pages in projects/, and assets/site/*.js and *.css.
import {readingCopy} from './reading.mjs';import {resume,made} from './pages.mjs';
import fs from 'fs';import path from 'path';import crypto from 'crypto';import zlib from 'zlib';import {fileURLToPath} from 'url';
const S=path.dirname(fileURLToPath(import.meta.url)),R=path.dirname(S),A=R+'/assets/site',rd=f=>fs.readFileSync(S+'/'+f,'utf8');
// Share the same URLs between preloads, markup, image selection and the worker.
const assets=new Set(),hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex').slice(0,12);
function version(name,bytes){
 const url='/assets/site/'+name+'?v='+hash(bytes);
 assets.add(url);
 return url;
}
// The metal edge drawn over every phone, with corners that ease in like the real thing.
const sq=(x,y,w,h,r)=>{const n=2.7,P=[],c=(cx,cy,sx,sy,rev)=>{for(let i=0;i<=16;i++){const t=(rev?16-i:i)/16*Math.PI/2;P.push(+(cx+sx*Math.pow(Math.cos(t),2/n)*r).toFixed(1)+' '+ +(cy+sy*Math.pow(Math.sin(t),2/n)*r).toFixed(1))}};c(x+r,y+r,-1,-1,0);c(x+w-r,y+r,1,-1,1);c(x+w-r,y+h-r,1,1,0);c(x+r,y+h-r,-1,1,1);return'M'+P.join('L')+'Z'};
{const hole=sq(14,14,512,1137,80);fs.writeFileSync(A+'/rim.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 0 552 1165" preserveAspectRatio="none"><linearGradient id="m" x2="0" y2="1"><stop stop-color="#e2e2e6"/><stop offset=".05" stop-color="#8a8a90"/><stop offset=".4" stop-color="#6b6b70"/><stop offset="1" stop-color="#8a8a90"/></linearGradient><linearGradient id="g" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".13"/><stop offset=".32" stop-color="#fff" stop-opacity=".02"/><stop offset=".33" stop-color="#fff" stop-opacity="0"/></linearGradient><path fill="#6d6e73" d="M-5 217a3 3 0 0 1 3-3h4v44h-4a3 3 0 0 1-3-3zM-5 295a3 3 0 0 1 3-3h4v82h-4a3 3 0 0 1-3-3z"/><path fill="#8a8b90" d="M545 321a3 3 0 0 0-3-3h-4v122h4a3 3 0 0 0 3-3z"/><path fill="url(#m)" fill-rule="evenodd" d="'+sq(0,0,540,1165,92)+sq(4,4,532,1157,89)+'"/><path fill="#131315" fill-rule="evenodd" d="'+sq(3.5,3.5,533,1158,89)+hole+'"/><path fill="url(#g)" d="'+hole+'"/></svg>')}
// Tab icons: a phone standing in the light of whatever is on the page.
{const pal=[...rd('js/light.js').matchAll(/(\w+):\[((?:'#\w{6}',?){6})\]/g)].reduce((o,m)=>(o[m[1]]=m[2].replace(/'/g,'').split(','),o),{});
 const own={home:['#ffe0c4','#f58a52','#8f7bf2'],kp:['#ffd9b8','#f0673a','#e2445a'],sedp:['#ffd3c4','#d81e55','#a9205c'],mp:['#d3f2e4','#25a58f','#0f6f68'],gm:['#cdd6ff','#5a5ff0','#ff9a4a']};
 const icon=c=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><clipPath id="c"><rect width="64" height="64" rx="15"/></clipPath><radialGradient id="a"><stop stop-color="'+c[1]+'"/><stop offset=".45" stop-color="'+c[1]+'" stop-opacity=".82"/><stop offset="1" stop-color="'+c[1]+'" stop-opacity="0"/></radialGradient><radialGradient id="b"><stop stop-color="'+c[2]+'"/><stop offset="1" stop-color="'+c[2]+'" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#c)"><path fill="'+c[0]+'" d="M0 0h64v64H0z"/><ellipse cx="14" cy="42" rx="34" ry="27" fill="url(#a)"/><ellipse cx="54" cy="24" rx="30" ry="26" fill="url(#b)"/></g><rect x="20" y="10" width="24" height="44" rx="7" fill="#151517"/></svg>\n';
 fs.mkdirSync(R+'/assets/icon',{recursive:true});
 for(const id of ['home','kp','sedp','mp','gm','ag','yt','atlas','chords','piano','port','wiz','tank','body','etymo'])fs.writeFileSync(R+'/assets/icon/'+id+'.svg',icon(own[id]||[pal[id][5],pal[id][1],pal[id][2]]));
 fs.writeFileSync(R+'/assets/favicon.svg',icon(own.home))}
const media=new Map();
for(const dir of ['','img/']){
 for(const file of fs.readdirSync(A+'/'+dir).sort()){
  if(!/\.(webp|woff2|svg)$/.test(file))continue;
  const name=dir+file;
  media.set('/assets/site/'+name,version(name,fs.readFileSync(A+'/'+name)));
 }
}
const stamp=s=>s.replace(/\/assets\/site\/(?:img\/)?[\w-]+\.(?:webp|woff2|svg)\b(?!\?)/g,url=>media.get(url)||url);
// image sizes, read from the files
const size=f=>{const b=fs.readFileSync(f),t=b.toString('latin1',12,16);if(t==='VP8X')return[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(t==='VP8 ')return[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];const v=b.readUInt32LE(21);return[1+(v&16383),1+(v>>14&16383)]};
const Z=Object.fromEntries(fs.readdirSync(A+'/img').filter(f=>f.endsWith('.webp')).sort().map(f=>[f.slice(0,-5),[...size(A+'/img/'+f),media.get('/assets/site/img/'+f).split('?v=')[1]]]));
const tiny=JSON.parse(rd('tiny.json'));
const data=rd('js/data.js').replace('/*SIZES*/{}',()=>JSON.stringify(Z)).replace('/*TINY*/{}',()=>JSON.stringify(tiny.films)).replace('/*ENDS*/{}',()=>JSON.stringify(JSON.parse(rd('ends.json'))));
const m={exports:{}};new Function('module',data)(m);const D=m.exports;
// comments and indents go, nothing else changes
const lean=s=>s.replace(/^\/\*[\s\S]*?\*\/\n/gm,'').replace(/^\s*\/\/ .*\n/gm,'').replace(/^ +/gm,'').replace(/\n{2,}/g,'\n').trim();
const css=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n+/g,'').trim();
/* An own thing's styles only ever apply inside its own page, so any number of them can be loaded at once.
   :where() adds no weight, so which rule wins never changes. */
const only=(s,ids)=>{
 const at=':where('+ids.map(i=>'[data-in='+i+'],[data-in='+i+'] *').join(',')+')';
 const list=q=>{const o=[];let d=0,l='';for(const c of q){if('([ '.includes(c)&&c!==' ')d++;else if(')]'.includes(c))d--;if(c===','&&!d){o.push(l);l=''}else l+=c}return[...o,l]};
 const mark=q=>list(q).map(x=>{x=x.trim();const m=/^(.*?)(::[\w-]+(?:\(.*\))?|:(?:before|after))$/.exec(x);return m?m[1]+at+m[2]:x+at}).join(',');
 const walk=s=>{let o='',i=0;while(i<s.length){
  const b=s.indexOf('{',i);if(b<0)return o+s.slice(i);
  let d=1,j=b+1;for(;d&&j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}')d--}
  const h=s.slice(i,b).trim(),inner=s.slice(b+1,j-1);
  o+=/^@(media|container|supports)/.test(h)?h+'{'+walk(inner)+'}':h[0]==='@'?h+'{'+inner+'}':mark(h)+'{'+inner+'}';i=j}
  return o};
 return walk(s);
};
const put=(name,s)=>{s=stamp(s);fs.writeFileSync(A+'/'+name,s);return version(name,s)};
// Each of my own things brings its own script and styles. The home page fetches them when a card is about to open.
const APP={};for(const w of D.apps){const key=['port','wiz'].includes(w.id)?'utility':w.id;if(!APP[key]){
 // The playable keyboard needs synchronous note buffers. Other pages use only the worker.
 let script=(key==='piano'?lean(rd('js/synth.js'))+'\n':'')+rd('apps/'+key+'.js'),panel='';
 if(key==='yt'){
  // Load the extension's iframe source separately from the page and lunar scene.
  script=script.replace(/^const EXT=(.+);$/m,(_,raw)=>{const {css,js,frame,...rest}=JSON.parse(raw);panel=put('yt-frame.json',JSON.stringify({css,js,frame}));return 'const EXT='+JSON.stringify({...rest,panel})+';'});
  if(!panel)throw Error('Missing extension panel source');
 }
 script=script.replace(/^const AppStudy=/m,()=>'(window.AppStudies||={}).'+key+'=');
 if(key==='utility')script+='\nAppStudies.port=AppStudies.wiz=AppStudies.utility;\n';
 const style=only(css(rd('apps/'+key+'.css')),key==='utility'?['port','wiz']:[key]);
 APP[key]={js:put(key+'.js',script),css:put(key+'.css',style),style,panel}}
 APP[w.id]=APP[key]}
const V={'site.js':put('site.js',[data,...['q','light','s','things','page'].map(f=>rd('js/'+f+'.js'))].map(lean).join('\n')),'more.js':put('more.js',['study','about'].map(f=>lean(rd('js/'+f+'.js').replace('/*TINY*/{}',()=>JSON.stringify(tiny.study)))).join('\n')),'study.css':put('study.css',css(rd('css/study.css'))),'synth.js':put('synth.js',lean(rd('js/synth.js'))),
 css:css(['tokens','q','s','things','about','page'].map(f=>rd('css/'+f+'.css')).join('\n')),work:D.work(),things:D.things(),count:D.O.length,jobs:D.jobs(),apps:JSON.stringify(Object.fromEntries(D.apps.map(a=>[a.id,[APP[a.id].js,APP[a.id].css]])))};
const fill=(s,v)=>s.replace(/\{\{h1:(.*?)\}\}/g,(_,h)=>D.words(h)).replace(/\{\{([\w.]+)\}\}/g,(_,k)=>{if(!(k in v))throw Error('missing '+k);return v[k]});
const body=rd('body.html').trim(),esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const italic='<link rel="preload" as="font" type="font/woff2" href="/assets/site/newsreader-italic.woff2" crossorigin>';
const page=(file,v,content=body)=>fs.writeFileSync(R+'/'+file,stamp(fill(rd('shell.html').replace('{{body}}',()=>content),{...V,priority:italic,alias:'',...v})).trim()+'\n');
const covers={kp:['kp-next'],port:['fit-pw-overview'],wiz:['fit-wiz-colour-dark'],etymo:['fit-app-etymo','fit-etymo-coffee','fit-etymo-avatar'],chords:['ac-cover']};
const meta=w=>{const m=D.metadata(w);return {...m,title:esc(m.title),desc:esc(m.desc)}};
page('index.html',{attrs:" data-apps='"+V.apps+"'",...meta(),preload:''});
// Keep the home transition available without embedding a second document in the project markup.
const home=fill(body.slice('<body>'.length),V);
const homeTemplate='<script type="application/json" id="home-template">'+JSON.stringify(home).replaceAll('<','\\u003c')+'</script>';
const publicPages=[undefined,...D.W,...D.apps,D.pages.resume,D.pages.made];
const urls=publicPages.map(w=>'  <url><loc>'+D.metadata(w).url+'</loc></url>');
fs.writeFileSync(R+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n');
for(const w of [...D.W,...D.apps]){
 const key=D.apps.includes(w)?(['port','wiz'].includes(w.id)?'utility':w.id):null;
 const app=key&&APP[key].js,panel=key&&APP[key].panel;
 const panelLink=panel?'<link rel="preload" as="fetch" crossorigin fetchpriority="low" href="'+panel+'">':'';
 const extra=app?' data-app="'+app+'" data-in="'+w.id+'"':'';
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
 const style=key?APP[key].style:w.id==='sedp'?css(rd('css/sedp.css')):'';
 const vars={priority:filmFirst?images:italic,attrs:' class="deep" data-open="'+w.id+'"'+(key?'':" data-apps='"+V.apps+"'")+extra,...meta(w),preload:early+'<link rel="preload" as="script" href="'+V['more.js']+'">'+panelLink+'<style>'+css(rd('css/study.css'))+style+'</style>'+'\n'};
 page('projects/'+w.u+'.html',vars,content);
 if(w.id==='mp'){
  // Old bookmarks get the current study in one request, with the same
  // canonical metadata and a single history entry. Keep query and fragment.
  const alias='<script>history.replaceState(history.state,"","'+D.L+w.u+'.html"+location.search+location.hash)</script>';
  page('projects/mega-poker-full.html',{...vars,alias},content);
 }
}
fs.writeFileSync(R+'/sw.js',rd('cache-worker.js').replace('/*ASSETS*/[]',JSON.stringify([...assets].sort(),null,1)));
// The resume, and How this site is made: every token and every light, drawn from the same files as the rest
{const tokens=[];for(const l of rd('css/tokens.css').split('\n')){let m=/^ \/\* (.+) \*\/$/.exec(l);if(m){tokens.push([m[1],[]]);continue}m=/^ --([\w-]+):(.*?);(?: \/\* (.*) \*\/)?$/.exec(l);if(m)tokens.at(-1)[1].push(m.slice(1))}
 const light=[...rd('js/light.js').matchAll(/(\w+):\[((?:'#\w{6}',?){6})\]/g)].map(m=>[m[1],m[2].replace(/'/g,'').split(',')]).filter(x=>[...D.W,...D.apps].some(w=>w.id===x[0]));
 const style=['tokens','q','s','page','pages'].map(f=>rd('css/'+f+'.css')).join('\n'),sc=rd('css/study.css').match(/^\.sc\{.*$/m)[0];
 fs.writeFileSync(R+'/resume.html',stamp(resume(D,css(style))));
 fs.writeFileSync(R+'/made.html',stamp(made(D,css(style.replace('/* how it is made */',sc)),put('made.js',['light','made'].map(f=>lean(rd('js/'+f+'.js'))).join('\n')),tokens,light).replace('<body class="md">','<body class="md" data-synth="'+V['synth.js']+'">')))}
const used=new Set([data.replace(/const Z=.*\n/,''),rd('js/study.js'),rd('js/about.js'),body].join('\n').match(/[a-z]+(?:-[a-z0-9]+)?/g));for(const n in Z)if(!used.has(n)&&!/^(o|ac|at|app|pw|wiz|yt|tank|body|etymo|lp|fit|compact|thumb|legacy|edge)-/.test(n))console.log('unused image',n);
for(const f of['index.html','assets/site/site.js','assets/site/more.js','assets/site/study.css','assets/site/synth.js']){const b=fs.readFileSync(R+'/'+f);console.log(f,(b.length/1024).toFixed(1)+' KB,',(zlib.gzipSync(b).length/1024).toFixed(1)+' KB sent')}
