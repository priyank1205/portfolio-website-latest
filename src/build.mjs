// Puts the site together: node src/build.mjs
// Writes index.html, the five case study pages in projects/, and assets/site/*.js and *.css.
import fs from 'fs';import path from 'path';import crypto from 'crypto';import zlib from 'zlib';import {fileURLToPath} from 'url';
const S=path.dirname(fileURLToPath(import.meta.url)),R=path.dirname(S),A=R+'/assets/site',rd=f=>fs.readFileSync(S+'/'+f,'utf8');
// image sizes, read from the files
const size=f=>{const b=fs.readFileSync(f),t=b.toString('latin1',12,16);if(t==='VP8X')return[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(t==='VP8 ')return[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];const v=b.readUInt32LE(21);return[1+(v&16383),1+(v>>14&16383)]};
const Z=Object.fromEntries(fs.readdirSync(A+'/img').filter(f=>f.endsWith('.webp')).sort().map(f=>[f.slice(0,-5),size(A+'/img/'+f)]));
const data=rd('js/data.js').replace('/*SIZES*/{}',()=>JSON.stringify(Z));
const m={exports:{}};new Function('module',data)(m);const D=m.exports;
// comments and indents go, nothing else changes
const lean=s=>s.replace(/^\/\*[\s\S]*?\*\/\n/gm,'').replace(/^\s*\/\/ .*\n/gm,'').replace(/^ +/gm,'').replace(/\n{2,}/g,'\n').trim();
const css=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n+/g,'').trim();
const put=(name,s)=>{fs.writeFileSync(A+'/'+name,s);return'/assets/site/'+name+'?v='+crypto.createHash('md5').update(s).digest('hex').slice(0,8)};
const V={'site.js':put('site.js',[data,...['q','light','s','things','page'].map(f=>rd('js/'+f+'.js'))].map(lean).join('\n')),'more.js':put('more.js',['study','about'].map(f=>lean(rd('js/'+f+'.js'))).join('\n')),'study.css':put('study.css',css(rd('css/study.css'))),'synth.js':put('synth.js',lean(rd('js/synth.js'))),
 css:css(['q','s','things','about','page'].map(f=>rd('css/'+f+'.css')).join('\n')),work:D.work(),things:D.things(),jobs:D.jobs()};
const fill=(s,v)=>s.replace(/\{\{h1:(.*?)\}\}/g,(_,h)=>D.words(h)).replace(/\{\{([\w.]+)\}\}/g,(_,k)=>{if(!(k in v))throw Error('missing '+k);return v[k]});
const body=rd('body.html').trim(),esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const page=(file,v)=>fs.writeFileSync(R+'/'+file,fill(rd('shell.html').replace('{{body}}',()=>body),{...V,...v}).trim()+'\n');
page('index.html',{attrs:'',title:'Priyank Agarwal, product designer',desc:'Senior product designer in Bengaluru. I design digital products and build AI tools of my own. Work for Khiladipro, Ashoka University, Mega Poker and Getmega.',path:'/',og:'home',preload:''});
for(const w of D.W)page('projects/'+w.u+'.html',{attrs:' class="deep" data-open="'+w.id+'"',title:esc(w.title+' | '+w.name+' | Priyank Agarwal'),desc:esc(w.dek),path:'/projects/'+w.u+'.html',og:w.id,preload:'<link rel="stylesheet" href="'+V['study.css']+'"><link rel="preload" as="script" href="'+V['more.js']+'">\n'});
const used=new Set([data.replace(/const Z=.*\n/,''),rd('js/study.js'),rd('js/about.js'),body].join('\n').match(/[a-z]+(?:-[a-z0-9]+)?/g));for(const n in Z)if(!used.has(n)&&!n.startsWith('o-'))console.log('unused image',n);
for(const f of['index.html','assets/site/site.js','assets/site/more.js','assets/site/study.css','assets/site/synth.js']){const b=fs.readFileSync(R+'/'+f);console.log(f,(b.length/1024).toFixed(1)+' KB,',(zlib.gzipSync(b).length/1024).toFixed(1)+' KB sent')}
