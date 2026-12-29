/* Shared behaviour: product films, sound wiring, opening a case study, little helpers. */
const Q=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,wait=t=>new Promise(r=>setTimeout(r,t));
const{MAIL,L,LINKS,F,film,W,im,src,url}=Data;

/* ---------- sound ---------- */
const snd=(()=>{
  const SR=48000;let ctx,out,wet,wk,on=true,cache={},ask={},last={},lit=0;try{on=localStorage.getItem('q-sound')!=='off'}catch{}
  // made off the main thread, kept once made
  const get=(k,fn,...a)=>cache[k]||(cache[k]=new Promise(r=>{ask[k]=r;try{if(!wk){wk=new Worker(document.documentElement.dataset.synth);wk.onmessage=e=>{const{k,o}=e.data,b=new AudioBuffer({length:o.length,sampleRate:SR,numberOfChannels:1});b.copyToChannel(o,0);cache[k]=b;ask[k]&&ask[k](b);delete ask[k]}}wk.postMessage({k,fn,a:[SR,...a]})}catch{}}));
  const play=(k,a,o)=>{const b=get(k,...a);if(b instanceof AudioBuffer)return fire(b,o);const t=performance.now();b.then(b=>{const d=(performance.now()-t)/1000;if(d<.4&&ok())fire(b,{...o,at:Math.max(0,(o.at||0)-d)})})};
  function boot(){if(ctx)return ctx.state==='suspended'&&ctx.resume();const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A({latencyHint:'interactive',sampleRate:SR});
    out=ctx.createGain();out.gain.value=.9;const c=ctx.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=6;c.attack.value=.002;c.release.value=.12;out.connect(c);c.connect(ctx.destination);
    wet=ctx.createConvolver();wet.normalize=true;const w=ctx.createGain();w.gain.value=.55;wet.connect(w);w.connect(out);ready();const r=get('room','room');r instanceof AudioBuffer?wet.buffer=r:r.then(b=>wet.buffer=b)}
  const VS=[-2,-1,0,1,2].map(i=>1+i*.018),ready=()=>{get('room','room');['press','release','hover','detent'].forEach(n=>VS.forEach(v=>get(n+v,'UI.'+n,v)));['open','close','on','off'].forEach(n=>get(n,'UI.'+n,1))};
  function fire(b,{g=1,pan=0,rate=1,send=0,at=0}={}){const s=ctx.createBufferSource();s.buffer=b;s.playbackRate.value=rate;const v=ctx.createGain();v.gain.value=g;s.connect(v);let e=v;if(ctx.createStereoPanner&&pan){e=ctx.createStereoPanner();e.pan.value=Math.max(-.6,Math.min(.6,pan));v.connect(e)}e.connect(out);if(send){const w=ctx.createGain();w.gain.value=send;e.connect(w);w.connect(wet)}s.start(ctx.currentTime+at);return v}
  const ok=()=>on&&ctx&&ctx.state==='running';
  const GAP={hover:55,detent:26,press:30};
  return{
    ui(n,x,g=1){if(!ok())return;const t=performance.now();if(t-(last[n]||0)<(GAP[n]||60))return;last[n]=t;if(n==='hover'&&t-lit<120)return;const v=n in{hover:1,press:1,release:1,detent:1}?VS[Math.random()*5|0]:0;play(n+(v||''),['UI.'+n,v||1],{g,pan:x==null?0:(x/innerWidth-.5)*.5})},
    hush(){lit=performance.now()},
    uke(f,{g=.62,pan=0,at=0}={}){if(!ok())return;play('u'+f,['uke',f],{g:g*(.94+Math.random()*.1),pan,send:.2,at,rate:1+(Math.random()-.5)*.0016})},
    key(f,{g=.6,pan=0,at=0}={}){if(!ok())return;play('p'+f,['piano',f],{g:g*(.95+Math.random()*.08),pan,send:.28,at})},
    warm(list,kind){list.forEach(f=>get((kind==='uke'?'u':'p')+f,kind,f))},ready,
    boot,get on(){return on},toggle(){boot();if(on){this.ui('off');on=false}else{on=true;this.ui('on')}try{localStorage.setItem('q-sound',on?'on':'off')}catch{}$$('[data-sound]').forEach(b=>{b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Turn sound off':'Turn sound on')})}}
})();
const NOTE=n=>+(440*Math.pow(2,(n-69)/12)).toFixed(2);
// wiring: pointer over, down and up on anything you can act on
let cur=null;const HIT='a,button,[data-h]';
if(fine)document.addEventListener('pointerover',e=>{const h=e.target.closest&&e.target.closest(HIT);if(h!==cur){cur=h;if(h&&!h.hasAttribute('data-mute'))snd.ui('hover',e.clientX)}});
document.addEventListener('pointerdown',e=>{snd.boot();const h=e.target.closest&&e.target.closest(HIT);if(h&&!h.hasAttribute('data-mute')&&!h.hasAttribute('data-sound'))snd.ui('press',e.clientX)},true);
document.addEventListener('pointerup',e=>{snd.boot();const h=e.target.closest&&e.target.closest(HIT);if(h&&!h.hasAttribute('data-mute')&&!h.hasAttribute('data-sound'))setTimeout(()=>snd.ui('release',e.clientX),18)},true);
document.addEventListener('keydown',e=>{snd.boot();if((e.key==='Enter'||e.key===' ')&&!e.repeat&&e.target.closest&&e.target.closest(HIT))snd.ui('press')},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-sound]');if(b){snd.toggle();toast(snd.on?'Sound on':'Sound off')}});

/* ---------- toast, copy ---------- */
let tt;function toast(t){let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.append(el)}el.textContent=t;requestAnimationFrame(()=>el.classList.add('on'));clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),1900)}
async function copy(say='Email copied'){let ok=true;try{await navigator.clipboard.writeText(MAIL)}catch{const t=document.createElement('textarea');t.value=MAIL;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{ok=false}t.remove()}
  toast(ok?say:MAIL);if(ok){snd.key(NOTE(76),{g:.2});snd.key(NOTE(81),{g:.22,at:.085})}$$('[data-mail]').forEach(m=>{if(!m.dataset.o)m.dataset.o=m.textContent;if(m.textContent!=='Copied')swapWord(m,'Copied');clearTimeout(m._t);m._t=setTimeout(()=>swapWord(m,m.dataset.o),1700)})}
// one word turning into another
const swapWord=(m,t)=>{const w=m.offsetWidth;m.textContent=t;if(m.parentElement.matches('nav'))m.style.marginLeft=t==='Copied'?w-m.offsetWidth+'px':'';calm||m.animate([{opacity:0,filter:'blur(3px)'},{opacity:1,filter:'blur(0)'}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'})};
document.addEventListener('click',e=>{const m=e.target.closest('[data-mail]');if(m){e.preventDefault();copy()}});
let typed='';document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName||''))return;typed=(typed+e.key.toLowerCase()).slice(-4);if(typed==='hire'){typed='';[392,261.63,329.63,440].forEach((f,i)=>snd.uke(f,{at:i*.045,g:.4}));copy('Good call. Email copied');return}if(e.key.toLowerCase()==='c'&&!e.repeat&&!document.body.dataset.keys)copy()});

/* Focus is always handed back for keyboards and screen readers, but the ring is only for people using the keyboard.
   Safari draws it after a tap too, so it is held off until someone presses Tab. Other keys don't count: Esc, the arrows,
   and Cmd in a screenshot shortcut all follow a click. */
let keys=false;addEventListener('keydown',e=>{if(e.key==='Tab')keys=true},true);addEventListener('pointerdown',()=>keys=false,true);
// iPhones only show a pressed state on a page that listens for touches
document.addEventListener('touchstart',()=>{},{passive:true});
const refocusOn=el=>{if(!el?.focus||el===document.body)return;el.classList.toggle('hush',!keys);el.focus({preventScroll:true});if(!keys){const f=()=>{el.classList.remove('hush');el.removeEventListener('blur',f);removeEventListener('keydown',k,true)},k=e=>e.key==='Tab'&&f();el.addEventListener('blur',f);addEventListener('keydown',k,true)}};

/* ---------- films ---------- */
// Decode the actual element, so <picture> picks the right file and each URL is fetched once.
const thrifty=!!navigator.connection?.saveData;
const fill=(i,priority='auto')=>{
 if(i._f)return i._f;
 if(priority!=='auto')i.fetchPriority=priority;
 i.decoding='async';
 const waiting=!!i.dataset.src;
 if(waiting){i.src=i.dataset.src;delete i.dataset.src}
 i.loading='eager';
 const soft=waiting&&!calm&&!fl;
 return i._f=i.decode().then(()=>{
  // the blurred copy was on screen, so let it come into focus
  if(!soft)return;const r=i.getBoundingClientRect();
  if(r.bottom>0&&r.top<innerHeight&&r.width)i.animate([{filter:'blur('+Math.max(3,r.width/24).toFixed(0)+'px)'},{filter:'blur(0)'}],{duration:420,easing:'ease-out'});
 }).catch(()=>{i._f=null});
};
const page=new Promise(r=>document.readyState==='complete'?r():addEventListener('load',()=>r()));

// Fetch upcoming screens first. Hidden gallery slides wait behind the default views.
function prepare(root){
 const home=root.id==='page',current=()=>home?!open:root.firstElementChild===sheet&&root.isConnected&&!!open;
 const sheet=root.firstElementChild,images=$$('img',root).filter(i=>i.hasAttribute('src'));
 const primary=[],other=[];
 for(const img of images){
  if(img.fetchPriority==='low'||img.closest('[hidden]')||img.matches('.film img:not(.on)'))other.push(img);
  else primary.push(img);
 }
 const warm=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting||!current())continue;
   warm.unobserve(target);
   if(target.tagName==='VIDEO')target.preload='auto';
   else fill(target);
  }
 },{root:home?null:root,rootMargin:(thrifty?600:home?1650:2450)+'px 0px'});
 for(const i of primary)warm.observe(i);
 $$('video',root).forEach(v=>warm.observe(v));
 const lead=primary.filter(i=>i.closest(home?'#work .it:nth-child(-n+2)':'.lead,.hd'));
 // Limit speculative work so fast jumps can overtake the queue.
 async function ahead(){
  await Promise.all(lead.map(i=>fill(i,'high')));
  // The home grid and landing page have no hidden slides to prime.
  // Their observer follows the viewport, and films load their own frames on entry.
  if(thrifty||home||root.id==='land')return;
  for(const group of [primary,other]){
   const queue=group.filter(i=>!i._f);
   const worker=async()=>{while(queue.length&&current()){
    const i=queue.shift();
    if(!i._f)await fill(i,'low');
   }};
   await Promise.all([worker(),worker()]);
   if(!current())return;
   await Promise.allSettled(group.map(i=>i._f));
  }
 }
 ahead();
 return warm;
}
const far=el=>document.hidden||open&&!el.closest('.st');
const SPR=()=>CSS.supports('transition-timing-function','linear(0,1)')?getComputedStyle(document.documentElement).getPropertyValue('--sp').trim():'cubic-bezier(.22,1,.36,1)';
// a number turns over one digit at a time
function roll(e,s){
 const old=e._s;if(old===s)return;e._s=s;
 if(old===undefined||old.length!==s.length||calm||document.hidden){e.innerHTML=[...s].map(c=>'<span class="dgt"><span>'+c+'</span></span>').join('');return}
 const o={duration:560,easing:roll.sp||(roll.sp=SPR())};
 [...s].forEach((c,i)=>{
  if(c===old[i])return;
  const b=e.children[i],a=b.lastElementChild,n=document.createElement('span');
  for(const x of [...b.children])if(x!==a)x.remove();
  n.textContent=c;b.append(n);
  const out=a.animate([{transform:'none',opacity:1},{transform:'translateY(-90%)',opacity:0}],o);
  out.onfinish=out.oncancel=()=>a.remove();
  n.animate([{transform:'translateY(90%)',opacity:0},{transform:'none',opacity:1}],o);
 });
}
/* A film is a row of moments, counted by _i. pose() puts it at one of them at once,
   so a second copy can carry on from where the first one was. */
const shots=el=>$$('.fr>img:not(.stt)',el),how=(f,i)=>f.s?.[i]?.[3];
function pose(el,i){
 const f=F[el.dataset.film],I=shots(el);el._i=i;
 if(f.jack){
  // next, found, then up and down six times, then done
  const up=i>1&&i<14&&!(i%2),n=i<2?0:i>13?6:(i-1)>>1,jk=$('.jk',el);
  I.forEach((x,k)=>x.classList.toggle('on',k===(!i?0:i>13?3:1)||k===2&&up));
  jk.classList.toggle('on',i>0&&i<14);$$('i',jk).forEach((s,k)=>s.classList.toggle('f',k<n));roll($('b',jk),n+'/6');return;
 }
 const up=how(f,i)==='sheet';
 I.forEach((x,k)=>{x.classList.toggle('on',k===i||up&&k===i-1);x.classList.toggle('sh',up&&k===i);x.classList.remove('in')});
 el.classList.toggle('dim',up);$('.tk',el)?.classList.toggle('on',!i);
}
// the way the app itself moves: a sheet comes up from below, the next screen comes in from the right
function slide(el,b){
 const f=F[el.dataset.film],I=shots(el),h=how(f,b),[d1,d2]=$$('.dm',el),ck=$('.tk',el);
 const an=(e,fr,ms=560)=>e.animate(fr,{duration:ms,easing:'cubic-bezier(.32,.72,0,1)'}),t=x=>({transform:x});
 const old=[...I.filter(x=>x.classList.contains('on')),...(ck?.classList.contains('on')?[ck]:[])];
 if(h==='sheet'){pose(el,b);an(I[b],[t('translateY(64.4%)'),t('none')]);an(d1,[{opacity:0},{opacity:.74}],420);return}
 el._i=b;
 const back=!b,top=back?old:[I[b]],under=back?[I[b],...(ck?[ck]:[])]:old;
 under.forEach(x=>x.classList.add('on'));top.forEach(x=>x.classList.add('on','in'));
 top.forEach(x=>an(x,back?[t('none'),t('translateX(100%)')]:[t('translateX(100%)'),t('none')]));
 under.forEach(x=>an(x,back?[t('translateX(-28%)'),t('none')]:[t('none'),t('translateX(-28%)')]));
 const last=an(d2,back?[{opacity:.5},{opacity:0}]:[{opacity:0},{opacity:.5}]);
 last.onfinish=()=>{if(el._i===b)pose(el,b)};
}
async function run(el){if(el._hold)return;const f=F[el.dataset.film],me=el._run=(el._run||0)+1,live=()=>el._run===me&&el.isConnected,I=shots(el),ck=$('.tk',el);
  if(!live())return;await Promise.all(I.map(i=>fill(i)));if(!live())return;
  if(ck){let n=ck._n||129;roll(ck,'0'+(n/60|0)+':'+String(n%60).padStart(2,'0'));const iv=setInterval(()=>{if(!live()){clearInterval(iv);return}if(far(el))return;ck._n=n=n>1?n-1:129;roll(ck,'0'+(n/60|0)+':'+String(n%60).padStart(2,'0'))},1000)}
  const pause=async t=>{let left=t;while(left>0){await wait(Math.min(left,120));if(!live())return false;if(!far(el))left-=120}return true};
  if(f.v){const v=$('video',el);v.play&&v.play().catch(()=>{});return}
  let i=el._i||0;pose(el,i);
  if(f.jack){const one=el.dataset.one;while(live()){if(!await pause(!i?1100:i<2?620:i>13?2600:!(i%2)?300:i<13?330:one?2330:690))return;i=i===14||one&&i===13?0:i+1;pose(el,i)}return}
  if(f.s.length<2)return;const cu=$('.cu',el),tp=$('.tp',el),ar=f.c.includes('wn')?862/1500:f.c.includes('p9')?960/540:1165/540;
  while(live()){const[,ms,p]=f.s[i],lead=p?Math.min(1000,ms*.6):0;if(!await pause(ms-lead))return;
    if(p&&cu){cu.style.setProperty('--cx',p[0]+'cqw');cu.style.setProperty('--cy',p[1]*ar+'cqw');if(!await pause(lead))return;if(i<f.s.length-1||el.dataset.film==='ag'){cu.classList.add('dn');if(!await pause(130))return;cu.classList.remove('dn')}}
    else if(p&&tp){tp.style.left=p[0]+'%';tp.style.top=p[1]+'%';if(!await pause(lead-260))return;tp.classList.add('dn');if(!await pause(240))return;tp.classList.remove('dn')}
    i=(i+1)%f.s.length;el.classList.contains('mv')?slide(el,i):pose(el,i)}}
const io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(e.isIntersecting&&!calm){if(el.dataset.one&&!el.classList.contains('on'))return;if(!el._live){el._live=1;run(el)}}else{el._live=0;el._run=(el._run||0)+1;const v=$('video',el);v&&v.pause()}}),{threshold:.3});
// a clip that is one step of a list: always from its first frame
const replay=el=>{if(calm)return;el.classList.add('still');pose(el,0);el.offsetWidth;el.classList.remove('still');el._live=1;run(el)};
const films=(r=document)=>$$('.film[data-film]',r).forEach(f=>{if(calm&&f.dataset.film==='kp')pose(f,f.dataset.one?13:14);io.observe(f)});

/* ---------- case study sheet ---------- */
let st,open=null,back=null,opts={},nio;
// the case studies arrive after the page has settled, or at once if someone is quick
let kit;const ready=new Set(),mine=id=>Data.apps.some(a=>a.id===id);
const need=id=>{kit=kit||(opts.kit?opts.kit():Promise.resolve());return id&&mine(id)&&opts.app&&!document.documentElement.dataset.app?Promise.all([kit,opts.app(id)]).then(()=>ready.add(id)):kit};
function updateHead(w){
 const m=Data.metadata(w);
 document.title=m.title;
 $('link[rel="icon"]').href='/assets/icon/'+m.icon+'.svg';
 $('link[rel="canonical"]').href=m.url;
 $('meta[name="description"]').content=m.desc;
 for(const [k,v] of Object.entries({title:m.title,description:m.desc,url:m.url,image:m.image}))$('meta[property="og:'+k+'"]').content=v;
 $('script[type="application/ld+json"]').textContent=m.json;
}
const path=id=>L+[...W,...Data.apps].find(w=>w.id===id).u+'.html';
const seen=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.bottom>40&&r.top<innerHeight-40&&r.width?e:null};
const links=(r=document)=>$$('[data-link]',r).forEach(a=>{a.href=LINKS[a.dataset.link];if(!/mail|resume/.test(a.dataset.link)){a.target='_blank';a.rel='noopener'}});
// always start at the top, and let the last flick of a trackpad run out instead of carrying into the new page
let lastWheel=-Infinity;addEventListener('wheel',()=>lastWheel=performance.now(),{passive:true});
let free=()=>{};const settle=()=>{free();st.scrollTop=0;if(performance.now()-lastWheel>120)return;st.style.overflowY='hidden';let d=1e9,tm=setTimeout(()=>free(),500);const f=e=>{const k=Math.abs(e.deltaY);if(e.type!=='wheel'||k>d*1.6+8){free();return}d=k;clearTimeout(tm);tm=setTimeout(()=>free(),260)},E=['wheel','touchstart','keydown'];E.forEach(n=>addEventListener(n,f,{passive:true}));free=()=>{E.forEach(n=>removeEventListener(n,f));clearTimeout(tm);st.style.overflowY='';free=()=>{}}};
function releaseStudy(s=st,w=nio){
 w?.disconnect();
 $$('.film',s).forEach(el=>io.unobserve(el));
 $$('[data-r]',s).forEach(el=>ro.unobserve(el));
}
// Keep the already painted title and opening artwork attached during startup.
function renderStudy(w,n){
 const html=opts.layout(w,n);
 if(st.id!=='reading-copy'){st.innerHTML=html;settle();return}
 const fragment=document.createElement('template');
 fragment.innerHTML=html;
 const view=fragment.content,article=$('.cs',st),body=$('.cs',view);
 const lead=article.querySelector('.lead')?.closest('figure')||$('.lead',article);
 st.removeAttribute('id');
 if(!lead||lead.parentElement!==article||article.children[1]!==lead){
  st.innerHTML=html;settle();return;
 }
 $('.top',st).replaceWith($('.top',view));
 while(lead.nextSibling)lead.nextSibling.remove();
 body.firstElementChild.remove();
 body.firstElementChild.remove();
 article.append(...body.childNodes);
 $('.pg0',view).remove();
 st.append(view);
}
const pair=id=>{const list=Data.apps.some(a=>a.id===id)?Data.apps:W,i=list.findIndex(w=>w.id===id);return[list[i],list[(i+1)%list.length]]};
const wire=id=>{nio=prepare(st);films(st);reveal(st);document.dispatchEvent(new CustomEvent('q-paint',{detail:id}));warmNext(id)};
// as the way into another study comes near, its opening pictures are fetched and unpacked, so they're there when it opens
let nxo;function warmNext(id){
 nxo?.disconnect();const nx=$('.nxt',st),pv=$('.related [data-preview]',st);if(!nx||thrifty||document.documentElement.dataset.app||!window.IntersectionObserver)return;
 const near=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;const el=e.target;near.unobserve(el);const n=el===nx?pair(id)[1].id:el.dataset.preview;
  try{if(mine(n))await need(n);const t=document.createElement('template');t.innerHTML=opts.layout(...pair(n));const l=$('.lead',t.content);
   el._warm=l?$$('img',l).slice(0,6).map(i=>{const c=document.importNode(i.closest('picture')||i,true),g=c.matches('img')?c:$('img',c);g.loading='eager';if(g.dataset.src)g.src=g.dataset.src;g.decode().catch(()=>{});return c}):[]}catch{}
 }),{root:st,rootMargin:'0px 0px 700px'});nxo=near;[nx,pv].forEach(e=>e&&near.observe(e))}
function paint(id){later=ahead=null;st.classList.remove('await');st.removeAttribute('aria-hidden');releaseStudy();st.dataset.in=id;const[w,n]=pair(id);open=id;renderStudy(w,n);st.setAttribute('aria-label',w.title);$('#reading-copy')?.remove();updateHead(w);wire(id)}
/* When a card opens, only the first screen is built on the click. The rest waits here until the card has landed,
   or until someone scrolls, so nothing heavy happens while things are moving. */
let later=null;const finish=()=>{const f=later;later=null;f?.()};
function build(id,again){
 const[w,n]=pair(id),t=document.createElement('template');t.innerHTML=opts.layout(w,n);
 const v=t.content,cs=$('.cs',v),k=[...cs.children],i=k.findIndex(e=>e.matches('.lead')||$('.lead',e)),tail=k.slice(i+3),nx=$('.nxt',v);
 tail.forEach(e=>e.remove());nx.remove();$$('[data-r]',v).forEach(e=>e.removeAttribute('data-r'));
 if(!again){releaseStudy();st.innerHTML='';st.dataset.in=id;st.append(v)}
 return()=>{
  const now=$('.cs',st);
  if(again){[...now.children].slice(i+3).forEach(e=>e.remove());$('.nxt',st)?.remove();const l=$('.lead',now);if(!$('.film',l)){[...l.children].forEach(e=>e.matches('.sf,.art')||e.remove());$('.sf',l)?.after(...$('.lead',cs).children)}}
  now.append(...tail);$('.melt',st).before(nx);wire(id);
 };
}
/* Laying a page out for the first time is the slow part. So it happens before the click, out of sight:
   when the pointer rests on a card, a finger lands on one, or scrolling stops with one in the middle of a phone. */
let ahead=null;
function stage(id){
 if(open||fl||calm||ahead?.id===id||!opts.layout||mine(id)&&!ready.has(id)||document.documentElement.dataset.app||$('#reading-copy'))return;
 if(!st)mount();
 ahead={id,rest:build(id)};st.classList.add('await');st.setAttribute('aria-hidden','true');st.offsetWidth;
 $$('.lead img',st).forEach(i=>i.decode?.().catch(()=>{}));
}
// it waits just off the screen. Tab and Find must never land in there, so they throw it away
addEventListener('keydown',e=>{if(ahead&&(e.key==='Tab'||e.key==='f'&&(e.metaKey||e.ctrlKey))){ahead=null;st.classList.remove('await');st.innerHTML=''}},true);
function begin(id,again){
 const got=!again&&ahead?.id===id&&ahead;ahead=null;
 st.classList.remove('await');st.removeAttribute('aria-hidden');
 const go=got?got.rest:build(id,again);
 open=id;st.setAttribute('aria-label',pair(id)[0].title);updateHead(pair(id)[0]);
 if(!again)settle();later=go;
}
// my own things bring their own script. If it can't be fetched, the link still works the ordinary way
const at=async(id,f)=>{if(mine(id)&&!document.documentElement.dataset.app&&!ready.has(id)){try{await need(id)}catch{location.href=path(id);return}if(!open)return}f()};
/* Next. From the card at the end of a study, everything in it travels: the title becomes the headline, the product takes
   its place at the top and the ground closes in behind it, while the finished study slides away like a sheet of paper.
   From the top line or the arrow keys there is nothing to carry, and people press them quickly, so the page just changes. */
const turn=(id,f)=>at(id,()=>next(id,f));
function next(id,nx){
 fl?.end();snd.hush();snd.ui('open');free();
 const old=st;releaseStudy();forget();
 mount(old);st.classList.add('open');old.classList.add('gone');old.inert=true;
 begin(id);history.replaceState({...history.state,q:id,sub:undefined},'',path(id));st.focus({preventScroll:true});
 if(nx&&!calm&&seen($('.lead',st))){fly(id,nx,1,null,old);return}
 const done=()=>{if(old.isConnected){old.remove();if(st.isConnected&&open===id)finish()}},E=['wheel','touchstart','keydown'];
 old.animate([{opacity:1},{opacity:0}],{duration:160,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'}).onfinish=done;
 E.forEach(e=>st.addEventListener(e,done,{passive:true,once:true}));
}
/* One card becomes the page. The case study is laid out at its real size, then shrunk until its opening picture
   lies exactly over the card, and cut to the card's edges. Opening lets it grow back; closing is the same thing in reverse.
   It is 0 in the card and 1 in the page. Changing your mind only changes where the spring is heading,
   so it carries on from the same spot at the same speed. */
let fl=null;
const px=n=>n.toFixed(2)+'px',mix=(a,b,k)=>a+(b-a)*k,cl=x=>Math.max(0,Math.min(1,x)),box=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}},between=(a,b,k)=>({x:mix(a.x,b.x,k),y:mix(a.y,b.y,k),w:mix(a.w,b.w,k),h:mix(a.h,b.h,k)});
// a copy of a light that is already on screen, so nothing has to fade in
const still=c=>{const n=document.createElement('canvas');n.className='gl lit';if(c?.width){n.width=c.width;n.height=c.height;n.getContext('2d').drawImage(c,0,0)}return n};
// a spring that never overshoots: where it is and how fast, t seconds after leaving x at speed v
const glide=(x,v,to,w,t)=>{const a=x-to,b=v+w*a,e=Math.exp(-w*t);return[to+(a+b*t)*e,(b-w*(a+b*t))*e]};
/* Where the same object sits in a card's picture and in the study's opening. The picture can hold more than the object,
   so [x, y, width] say where in it the object is, from 0 to 1. A last 1 means y is its middle, not its top. */
const TWIN={yt:['.pw',.473,.519,.402,1],atlas:['.at-s>.sh|.at-s>[data-i="5"]',.31,.183,.377],chords:['.ac'],piano:['.lp'],port:['img'],wiz:['img'],tank:['.tt-instrument'],body:['.lb-view'],etymo:['.ey-card']};
const twin=(id,lead,tile)=>{
 const[s,x=0,y=0,w=1,mid]=TWIN[id]||['.film'],art=$('.film',tile)||$('.ob',tile)||$('.o img',tile),r=box(art);let b=null;if(lead)for(const q of s.split('|'))b=b||$(q,lead);
 return{art,a:{x:r.x+x*r.w,y:r.y+y*r.h,w:r.w*w},b,mid,part:w<1};
};
function carry(old,nx,{A,L,full,wide,lead,sf,l0}){
 const sheet=$('.pg0',old),edge=$('.edge',old),away=Math.max(0,sheet.getBoundingClientRect().bottom)+60,name=$('.nx1',nx),h1=$('h1',st),a=box(name),b=box(h1),ar=$('.ar',nx),o0=+getComputedStyle($('.gl',nx)||nx).opacity,text=e=>e.textContent.replace(/\s+/g,' ').trim(),say=text(name)===text(h1);
 old.style.background='none';$$('.nxt>.gl,.nxt>.gn,.nxt>.t',old).forEach(e=>e.style.visibility='hidden');if(say)name.style.visibility='hidden';ar.style.visibility='visible';$('.melt',old).style.opacity=0;
 // the light keeps to the product: its middle starts where Next had it and ends in the middle of the panel
 const g=innerWidth<761?[.5,.78]:[.7,.66],G={w:L.w*1.72,h:L.h*(innerWidth<761?1.6:1.55)};G.x=L.x+L.w/2-g[0]*G.w;G.y=L.y+L.h/2-g[1]*G.h;
 const rgb=q=>'rgb('+[[236,245],[235,245],[233,245]].map(c=>mix(c[0],c[1],cl(q)).toFixed(1)).join(',')+')',hd=$('.hd',st),under=e=>!e.contains(h1)&&box(e).x<b.x+b.w&&box(e).y>b.y+b.h-1,lift=(e,f)=>[e,(v,q)=>({translate:'0 '+px(10*(1-cl(q))),opacity:cl((q-f)/.45)})];
 return[
  ...[sheet,edge].map(e=>[e,(v,q)=>({transform:'translateY('+px(-away*q)+')'})]),
  [lead,v=>({clipPath:'inset('+px(v.c.y-L.y)+' '+px(L.x+L.w-v.c.x-v.c.w)+' '+px(L.y+L.h-v.c.y-v.c.h)+' '+px(v.c.x-L.x)+' round '+px(v.rc)+')'})],
  [sf,v=>({transform:'translate('+px(v.c.x-L.x)+','+px(v.c.y-L.y)+')',backgroundColor:rgb(v.q)})],
  [l0,(v,q)=>{const k=between(A,G,q);return{transformOrigin:'0 0',transform:'translate('+px(k.x-v.c.x)+','+px(k.y-v.c.y)+') scale('+(k.w/wide).toFixed(5)+','+(k.h/full).toFixed(5)+')',opacity:mix(o0,.84,cl(q))}}],
  ...[...$$('.nx0>*',nx)].filter(e=>e!==name||!say).map(e=>[e,(v,q)=>({opacity:cl(1-q*4)})]),
  ...(say?[[ar,(v,q)=>({translate:px(6+q*90)+' 0',opacity:cl(1-q*5)})],...[...h1.parentElement.children,...[...hd.children].filter(under)].map(e=>[e,(v,q)=>({transform:'translate('+px((a.x-b.x)*(1-q))+','+px((a.y-b.y)*(1-q))+')',opacity:e===h1?1:cl((q-.5)/.4)})]),...[...hd.children].filter(e=>!e.contains(h1)&&!under(e)).map(e=>lift(e,.35))]:[lift(hd,.3)])
 ];
}
// going on to the next study is the same move, except that the page stays put and the card is the whole Next area
let owed=null;
function fly(id,tile,to,held,old){
 // closed again before the last move had handed over: finish that first, and keep its picture up
 const early=!!owed;owed?.();
 st.style.transform=st.style.clipPath='none';
 const lead=seen($('.lead',st)),kin=twin(id,lead,tile),film=lead&&$('.film',lead),VW=innerWidth,VH=innerHeight,rad=e=>parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;
 // both ends show the same moment of the film
 const pair=[$('.film',tile),film].filter(Boolean),i=(to?pair[0]:pair[1]||pair[0])?._i||0;
 {const n=$('.tk',to?tile:lead||tile),m=$('.tk',to?lead||tile:tile);if(n&&m)m._n=n._n}
 pair.forEach(f=>{f._run=(f._run||0)+1;f._hold=1});
 if(pair[1]){const f=to?pair[1]:pair[0];f.classList.add('still');pose(f,i);f.offsetWidth;f.classList.remove('still')}
 // A: the card. L: the opening picture, or the whole screen if it has been scrolled away. F: the object inside it
 const A=box(tile),L=lead?box(lead):{x:0,y:0,w:VW,h:VH},r0=rad(tile),r1=lead?rad(lead):0,top=st.scrollTop,a=kin.a,F=kin.b?box(kin.b):{x:0,y:0,w:0};
 if(kin.b&&kin.mid)F.y+=F.h/2;
 if(!kin.b){F.w=Math.min(VW*a.w/A.w,VH*.8*a.w/(box(kin.art).h));F.x=(VW-F.w)/2;F.y=(VH-box(kin.art).h*F.w/a.w)/2}
 const s0=old?1:A.w/L.w,T0=old?{x:0,y:0,s:1}:{x:A.x-L.x*s0,y:A.y-L.y*s0,s:s0},T1=held?{x:held.x,y:held.y,s:held.s}:{x:0,y:0,s:1},
  W1=held?{x:held.x,y:held.y,w:VW*held.s,h:VH*held.s}:{x:0,y:0,w:VW,h:VH},rw=held?held.r:0,
  L1={x:L.x*T1.s+T1.x,y:L.y*T1.s+T1.y,w:L.w*T1.s,h:L.h*T1.s},F1={x:F.x*T1.s+T1.x,y:F.y*T1.s+T1.y,w:F.w*T1.s};
 // the card's surface, its light and its picture, laid inside the page so everything travels as one
 const host=lead||st,full=Math.max(L.h,A.h/s0),sf=document.createElement('div'),art=document.createElement('div'),ar=box(kin.art);
 const same=!!film,h0=kin.art.offsetHeight;sf.className='sf';sf.setAttribute('aria-hidden','true');
 const wide=old?Math.max(A.w,L.w):L.w;sf.style.cssText='height:'+full+'px;'+(old?'width:'+wide+'px':lead?'':'z-index:30;width:'+VW+'px;top:'+top+'px');
 const l0=still($('.gl',tile)),l1=lead&&!to?still($('.gl',lead)):null;sf.append(l0);if(l1)sf.append(l1);sf.insertAdjacentHTML('beforeend','<i class="gn"></i>');
 art.className='art th';art.setAttribute('aria-hidden','true');art.style.cssText='width:'+kin.art.offsetWidth+'px;height:'+kin.art.offsetHeight+'px;'+(lead?'':'z-index:31;top:'+top+'px');{const c=kin.art.cloneNode(true),ob=kin.art.matches('img')&&$('.ob',opts.tile?.(id));if(ob){const o=ob.cloneNode();o.append(c);c.removeAttribute('sizes');art.append(o)}else art.append(c)}
 $$('img',art).forEach(x=>{x.decoding='sync';x.loading='eager'});
 const own=lead?[...lead.children].filter(e=>!e.matches('.gl,.gn')):[],at0=own.map(box),zoom=ar.w/kin.art.offsetWidth;
 host.prepend(sf);host.append(art);
 // these four are drawn by their own script, so their picture stays on top until that has run.
 // YouTube's moon is ready at once; only its panel, a real web page, has to wait
 const late=/^(yt|atlas|chords|tank)$/.test(id),dark=late&&to&&id!=='yt';let panel;if(id==='yt'&&lead){panel=art.firstChild.cloneNode(true);panel.classList.add('keep');art.append(panel)}
 const veil=document.createElement('div');veil.className='veil';if(!old){document.body.append(veil);tile.style.visibility='hidden'}st.classList.add('fly-on');st.classList.toggle('fly-next',!!old);
 // the card's picture stands in until the sharp one is ready; for my own things it covers the live one until it is running
 const view=q=>{
  const T={x:mix(T0.x,T1.x,q),y:mix(T0.y,T1.y,q),s:mix(T0.s,T1.s,q)},w=old?W1:between(A,W1,q),c=between(A,L1,q),f={x:mix(a.x,F1.x,q),y:mix(a.y,F1.y,q),w:mix(a.w,F1.w,q)};
  return{q,T,w,c,f,rw:mix(r0,rw,cl(q)),rc:mix(r0,r1*T1.s,cl(q))};
 };
 // Safari needs a moment to draw a copied picture, even one it already has. So the real one travels, and the copy waits in the hidden card
 const lent=[],gone=()=>{art.remove();lent.splice(0).forEach(([o,c])=>c.isConnected&&c.replaceWith(o))};
 if(!same){const all=n=>[...(n.matches('img')?[n]:[]),...$$('img',n)].map(i=>i.parentElement?.matches('picture')?i.parentElement:i),A0=all(kin.art),B0=all(panel||art);
  A0.forEach((o,k)=>{const c=B0[k],i=o.matches('img')?o:$('img',o);if(!c||!i.complete||!i.naturalWidth)return;const hole=document.createComment('');i.decoding='sync';o.replaceWith(hole);c.replaceWith(o);hole.replaceWith(c);lent.push([o,c])})}
 let H=VH;for(let q=0;q<=1;q+=.05){const v=view(q);H=Math.max(H,(v.w.y+v.w.h-v.T.y)/v.T.s)}
 st.style.height=Math.ceil(H)+'px';st.style.bottom='auto';
 // the live product, and its picture from the card, both follow the same path. A picture that is taller loses its extra height on the way
 const h1=kin.b&&!same&&!kin.mid&&!kin.part&&art.querySelector('.cd0')?Math.min(h0,h0*(F.h/F.w)/(ar.h/ar.w)):h0;
 const stuck=k=>v=>{const s=v.f.w/v.T.s/F.w,x=(v.f.x-v.T.x)/v.T.s,y=(v.f.y-v.T.y)/v.T.s,o=at0[k];return{transform:'translate('+px(x+(o.x-F.x)*s-o.x)+','+px(y+(o.y-F.y)*s-o.y)+') scale('+s.toFixed(5)+')',opacity:same||panel?1:dark?0:cl((v.q-.3)/.3)}};
 const ride=(v,q)=>{const s=v.f.w/a.w*zoom/v.T.s,x=(v.f.x-(a.x-ar.x)*v.f.w/a.w-v.T.x)/v.T.s,y=(v.f.y-(a.y-ar.y)*v.f.w/a.w-v.T.y)/v.T.s;return{transform:'translate('+px(x-(lead?L.x:0))+','+px(y-(lead?L.y:0))+') scale('+s.toFixed(5)+')',opacity:lead?1:cl((1-q)/.45),height:px(mix(h0,h1,cl(q*1.6)))}};
 const parts=old?carry(old,tile,{A,L,full,wide,lead,sf,l0}):[
  [st,v=>{const{T,w}=v;return{transform:'translate('+px(T.x)+','+px(T.y)+') scale('+T.s.toFixed(5)+')',clipPath:'inset('+px((w.y-T.y)/T.s)+' '+px(VW-(w.x+w.w-T.x)/T.s)+' '+px(H-(w.y+w.h-T.y)/T.s)+' '+px((w.x-T.x)/T.s)+' round '+px(v.rw/T.s)+')'}}],
  [sf,(v,q)=>({opacity:lead?1:cl((1-q)/.45)})],
  ...(lead?[[lead,v=>({clipPath:'inset(0 0 '+px(L.h-v.c.h/v.T.s)+' 0 round '+px(v.rc/v.T.s)+')'})]]:[[sf,v=>({clipPath:'inset(0 0 '+px(full-v.c.h/v.T.s)+' 0 round '+px(v.rc/v.T.s)+')'})]]),
  ...[l0,l1].filter(Boolean).map(l=>[l,(v,q)=>({transform:'scaleY('+(v.c.h/v.T.s/full).toFixed(5)+')',opacity:l===l1?cl(q):1})]),
  ...own.map((e,k)=>[e,stuck(k)]),
  [art,ride],
  [veil,(v,q)=>({opacity:cl(q*1.5)})],
  ...$$('.hd,.top',st).map(e=>[e,(v,q)=>({opacity:lead?cl((q-.2)/.5):1})])
 ];
 if(old)parts.push(...own.map((e,k)=>[e,stuck(k)]),[art,ride]);
 /* YouTube Summary holds two objects, and the live moon is a different size from the one in the picture. So both moons
    are laid over each other the whole way, changing size together. The numbers are the moon's middle and width in the picture */
 let moon=null;
 if(panel){
  // where something in the picture would be on the finished page, and the move from there to the live one
  const u=F.w/a.w,z=1/(u*zoom),from=(n,x,y,w)=>{const b=box(n);return{dx:b.x+b.w/2-F.x-(ar.x+x*ar.w-a.x)*u,dy:b.y+b.h/2-F.y-(ar.y+y*ar.h-a.y)*u,k:b.w/(w*ar.w*u)}},
   go=o=>q=>'translate('+px(o.dx*(cl(q)-1))+','+px(o.dy*(cl(q)-1))+') scale('+mix(1/o.k,1,cl(q)).toFixed(5)+')',
   m=$('.yto .moon',lead),bar=$('.yto .bar',lead),o=from(m,.3813,.4996,.576),om=go(o),ob=go(from(bar,.286,.7737,.32));
  moon=q=>({transformOrigin:'38.13% 49.96%',clipPath:'inset(0 54% 0 0)',transform:'translate('+px(o.dx*z*q)+','+px(o.dy*z*q)+') scale('+mix(1,o.k,q).toFixed(5)+')'});
  parts.push([m,(v,q)=>({transform:om(q)})],[bar,(v,q)=>({transform:ob(q),opacity:cl((q-.35)/.3)})],[art.firstChild,(v,q)=>moon(cl(q))]);
 }
 // one clock moves every part, so nothing can drift apart. A frame that comes late slows the move down instead of making it jump
 const was=parts.map(([n])=>[n,n.style.cssText]);let x=to?0:1,v=held?.v||0,raf=0,last=0;
 const show=()=>{const k=view(x);for(const[n,f]of parts)Object.assign(n.style,f(k,x))};
 const step=t=>{
  const d=last?Math.min(.034,Math.max(0,(t-last)/1000)):.016;last=t;[x,v]=glide(x,v,me.to,me.rush?42:old?13:me.to?15:17,d);
  if(Math.abs(x-me.to)<.002&&Math.abs(v)<.05){me.to?land():home();return}
  show();raf=requestAnimationFrame(step);
 };
 const intent=()=>me.to&&finish();
 const E=['wheel','touchstart','keydown'];E.forEach(e=>st.addEventListener(e,intent,{passive:true}));
 const off=()=>{
  fl=null;cancelAnimationFrame(raf);E.forEach(e=>st.removeEventListener(e,intent));
  was.forEach(([n,c])=>n.style.cssText=c);veil.remove();tile.style.visibility='';st.classList.remove('fly-on','fly-off','fly-next');st.style.cssText='';old?.remove();
 };
 const melt=(e,ms=260)=>{e.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease-out',fill:'forwards'}).onfinish=()=>e.remove()};
 const play=f=>{if(!f)return;f._hold=0;if(f._live)run(f)};
 const sharp=()=>Promise.all([...(kin.b.matches?.('img')?[kin.b]:[]),...$$('img',kin.b).slice(0,4)].map(x=>Promise.resolve(fill(x,'high')).then(()=>x.decode()).catch(()=>{})));
 // my own things: the card's picture and the live thing are different, so one fades into the other while they move
 // and never before the live one is solid, or both would be half there at once
 const solid=()=>new Promise(r=>{const f=()=>fl!==me||x>.62?r():requestAnimationFrame(f);f()});
 const cover=on=>{if(same||!lead)return;if(on||late&&!panel){art.classList.remove('off');return}Promise.all([panel?Promise.all($$('.moon img',lead).map(i=>i.decode().catch(()=>{}))):sharp(),solid()]).then(()=>{if(fl===me&&me.to)art.classList.add('off')})};
 // arrived: hand over to the real thing underneath, which has been in place all along
 const land=()=>{
  if(!me.rush)finish();off();sf.style.cssText='height:'+L.h+'px';
  // the card's surface lies under the live thing until it has melted away
  const flat=own.filter(e=>getComputedStyle(e).position==='static');flat.forEach(e=>e.style.position='relative');wait(1300).then(()=>flat.forEach(e=>e.style.position=''));
  const lit=t=>{const g=$('.gl:not(.sf .gl)',host);if(g?._lit||t>40||!sf.isConnected)melt(sf,500);else requestAnimationFrame(()=>lit(t+1))};lit(0);
  const owe=owed=()=>{if(owed===owe)owed=null;sf.remove();gone()},paid=()=>{if(owed===owe)owed=null;gone()};
  if(same){play(film);Promise.all($$('.fr img.on',film).map(x=>fill(x,'high'))).then(paid,paid)}
  else(async()=>{
   if(dark)own.forEach(e=>e.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'}));
   const n=performance.now(),up=()=>id!=='yt'||$('.ytp.in',lead);
   await(late?new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))):Promise.race([sharp(),wait(5000)]));
   // the live one is solid underneath before the picture on top lets go, so nothing shows through
   if(dark)await wait(180);art.classList.add('off');
   while(!up()&&performance.now()-n<2500&&art.isConnected)await wait(60);
   if(panel){await wait(360);melt(panel,220)}await wait(320);paid();
  })();
  art.style.transform='translate('+px(F1.x-(a.x-ar.x)*F.w/a.w-L.x)+','+px(F1.y-(a.y-ar.y)*F.w/a.w-L.y)+') scale('+(F.w/a.w*zoom).toFixed(5)+')';art.style.height=px(h1);if(moon)Object.assign(art.firstChild.style,moon(1));
  pair[0]&&(pair[0]._hold=0);me.rush?.();
 };
 const home=()=>{off();sf.remove();gone();const s=still(l0),g=$('.gl',tile);if(g){g.after(s);melt(s,500)}play(pair[0]);clear();refocus()};
 const me=fl={id,to,old,go(t,f){if(old){me.rush=f;return}me.to=t;st.classList.toggle('fly-off',!t);veil.classList.toggle('stop',!!t);cover(!t)},end(){me.rush=null;me.to?land():home()}};
 // the sharp picture, as soon as it is in
 if(same&&to)Promise.all($$('.fr img.on',film).map(x=>fill(x,'high'))).then(()=>{if(fl===me)art.style.visibility='hidden'},()=>{});
 else if(same)art.style.visibility=lead?'hidden':'';
 if(!same&&lead){if(!to&&!early){art.classList.add('off');art.firstChild.offsetWidth}cover(!to)}
 st.classList.toggle('fly-off',!to);veil.classList.toggle('stop',!!to);show();raf=requestAnimationFrame(step);
}
/* The picture at the end of some studies is a photo of another page, and pressing it turns it into that page. The real page is
   laid out full size behind the photo, with every piece placed exactly where the photo shows it. Then both grow to fill the
   screen while the photo melts away. Going back is the same thing in reverse, so you land where you left off. */
function grow({from,page,marks=[],to,held,land,home,kid,a}){
 const im=$('img',from),pane=from?.closest('.pl');if(calm||!im?.naturalWidth||!seen(from))return null;fl?.end();
 page.style.transform=page.style.clipPath='none';
 const W0=page.clientWidth,VW=innerWidth,VH=innerHeight,top=page.scrollTop,tall=im.naturalHeight/im.naturalWidth,round=parseFloat(getComputedStyle(from).borderTopLeftRadius)||0,
  T1=held?{x:held.x,y:held.y,s:held.s}:{x:0,y:0,s:1},W1={x:T1.x,y:T1.y,w:VW*T1.s,h:VH*T1.s},r1=held?held.r:0;
 // the photo, and the part of it that its panel lets through. Read on every frame, since the panel may still be springing back from the press
 const ends=()=>{const p=box(from),c=box(pane),y=Math.max(p.y,c.y);return{p,c:{x:p.x,y,w:p.w,h:Math.min(p.y+p.w*tall,c.y+c.h)-y}}};
 // each piece of the page: where it sits when the page is at rest, and where the photo has it. Scrolled down, there's nothing to match
 const kids=top>40?[]:marks.map(([s,how,x,y,k,i,whole])=>{let e=$(s,page),at=how==='c'?'50% 0':'0 0';const b=e&&box(e);if(!b?.w)return null;
  // a live thing drawn over the piece moves with it, about the same point
  if(whole){e=$(whole,page);const c=box(e);at=px(b.x-c.x)+' '+px(b.y-c.y)}
  return{e,x,y,k,i,at,ax:how==='c'?b.x+b.w/2:b.x,ay:b.y,z:how==='b'?b.w:parseFloat(getComputedStyle(e).fontSize),css:e.style.cssText}});
 const pin=marks.findIndex(m=>m[5]!=null),hold=kids[pin],slim=W0<761&&kids.length,bars=$$('.top,.lt,.plr',page),
  // the further this window is from the one in the photo, the sooner the photo lets go
  quick=kids.some(m=>m&&Math.max(Math.abs(m.ax/W0-m.x),Math.abs(m.ay/W0-m.y))>.015);
 const pic=document.createElement('div'),copy=im.cloneNode();pic.className='pv';pic.setAttribute('aria-hidden','true');pic.style.cssText='top:'+top+'px;width:'+W0+'px';
 // the real photo travels, because Safari needs a moment to draw a copy
 copy.width=im.naturalWidth;copy.height=im.naturalHeight;im.decoding='sync';im.replaceWith(copy);pic.append(im);page.append(pic);
 const veil=document.createElement('div');veil.className='veil up';document.body.append(veil);page.classList.add('grow-on');
 const view=q=>{const{p,c}=ends();return{p,T:{x:mix(p.x,T1.x,q),y:mix(p.y,T1.y,q),s:mix(p.w/W0,T1.s,q)},w:between(c,W1,q)}};
 let H=VH;for(let q=0;q<=1;q+=.05){const v=view(q);H=Math.max(H,(v.w.y+v.w.h-v.T.y)/v.T.s)}
 page.style.height=Math.ceil(H)+'px';page.style.bottom='auto';
 let x=to?0:1,v=held?.v||0,raf=0,last=0;
 const show=()=>{
  const q=x,{p,T,w}=view(q),k=n=>px(n/T.s),r=k(mix(round,r1,cl(q))),b=k(mix(0,r1,cl(q))),G=[];
  page.style.transform='translate('+px(T.x)+','+px(T.y)+') scale('+T.s.toFixed(5)+')';
  page.style.clipPath='inset('+k(w.y-T.y)+' '+px(VW-(w.x+w.w-T.x)/T.s)+' '+px(H-(w.y+w.h-T.y)/T.s)+' '+k(w.x-T.x)+' round '+r+' '+r+' '+b+' '+b+')';
  kids.forEach((m,j)=>{if(!m)return;
   const g=G[j]={x:(mix(p.x+m.x*p.w,T1.x+m.ax*T1.s,q)-T.x)/T.s,y:(mix(p.y+m.y*p.w,T1.y+m.ay*T1.s,q)-T.y)/T.s,k:mix(m.k*p.w/m.z,T1.s,q)/T.s},o=kids[m.i],h=G[m.i];
   const dx=o?(g.x-h.x)/h.k-(m.ax-o.ax):g.x-m.ax,dy=o?(g.y-h.y)/h.k-(m.ay-o.ay):g.y-m.ay;
   m.e.style.transformOrigin=m.at;m.e.style.transform='translate('+px(dx)+','+px(dy)+') scale('+(o?g.k/h.k:g.k).toFixed(5)+')';
   // on a phone the details move from beside the title to under it, so they wait until it has gone past
   if(slim&&m.x>.55)m.e.style.opacity=cl((q-.45)/.35)});
  // the photo keeps its product exactly over the real one
  if(hold){const g=G[pin],z=g.k*hold.z/(hold.k*W0);pic.style.transform='translate('+px(g.x-hold.x*W0*z)+','+px(g.y-hold.y*W0*z)+') scale('+z.toFixed(5)+')'}
  pic.style.opacity=!kids.length?cl((.85-q)/.5):quick?cl((.2-q)/.14):cl((.42-q)/.3);veil.style.opacity=cl(q*1.5);if(slim)bars.forEach(e=>e.style.opacity=e.matches('.plr')?cl((q-.8)/.18):cl((q-.3)/.4));
 };
 const step=t=>{
  const d=last?Math.min(.034,Math.max(0,(t-last)/1000)):.016;last=t;[x,v]=glide(x,v,me.to,me.to?15:17,d);
  if(Math.abs(x-me.to)<.002&&Math.abs(v)<.05){me.end();return}
  show();raf=requestAnimationFrame(step);
 };
 const me=fl={pic:1,a,kid,to,go(t){me.to=t;page.classList.toggle('fly-off',!t);veil.classList.toggle('stop',!!t)},end(){
  fl=null;me.done=1;cancelAnimationFrame(raf);kids.forEach(m=>m&&(m.e.style.cssText=m.css));bars.forEach(e=>e.style.opacity='');page.style.cssText='';page.classList.remove('grow-on','fly-off');
  copy.replaceWith(im);pic.remove();veil.remove();me.to?land():home()}};
 me.go(to);show();raf=requestAnimationFrame(step);return me;
}
/* A study opened from the end of another sits on top of it. The one underneath keeps its place, its listeners and its lights,
   just out of sight, so Back returns to the very same spot. */
let under=[],level=1;
const layer=d=>document.dispatchEvent(new CustomEvent('q-layer',{detail:d}));
const forget=()=>{if(lid){lid.el?.remove();lid.near?.disconnect();lid=null;st.classList.remove('behind');st.inert=false}st?.classList.remove('over');if(!under.length)return;under.splice(0).forEach(p=>{releaseStudy(p.st,p.nio);p.nxo?.disconnect();p.st.remove()});layer('drop')};
// what happens at either end, whichever way it was heading when it started
const both=(p,k)=>({a:p.a,kid:k,from:$('.lpv',p.a),page:k.st,marks:Data.ENDS[k.id],
 land(){if(under.at(-1)?.st!==p.st)return;finish();p.st.classList.add('behind');p.st.inert=true},
 home(){releaseStudy(k.st,k.nio);k.nxo?.disconnect();k.st.remove();layer('over');if(st===p.st)refocusOn(p.a)}});
function into(id,a,pop){
 const turned=fl?.pic&&fl.a===a&&!fl.to&&fl;if(!turned)fl?.end();
 finish();free();snd.hush();snd.ui('open');
 const s=history.state,p={st,id:open,nio,nxo,a,level};under.push(p);level++;
 if(turned){({st,nio,nxo,later}=turned.kid);open=id;updateHead(pair(id)[0]);turned.go(1)}
 else{
  layer('under');nio=nxo=null;mount(p.st);p.st.classList.remove('over');st.classList.add('open','over');begin(id);
  const k={st,id},b=both(p,k);
  if(!grow({...b,to:1}))st.animate([{opacity:0},{opacity:1}],{duration:180,easing:'ease-out'}).onfinish=b.land;
 }
 if(!pop)history.pushState({q:id,up:level,sub:1,deep:s?.deep},'',path(id));
 st.focus({preventScroll:true});
}
function outof(){
 const held=pulled,p=under.pop(),me=fl?.pic&&fl.a===p.a&&fl;pulled=null;if(!me)fl?.end();
 free();snd.ui('close');
 const k=Object.assign(me?me.kid:{},{st,id:open,nio,nxo,later});
 ({st,nio,nxo}=p);later=null;open=p.id;level=p.level;updateHead(pair(open)[0]);
 st.inert=false;st.classList.remove('behind');
 if(me){me.go(0);return}
 const b=both(p,k),g=grow({...b,to:0,held});held?.veil();
 if(!g)k.st.animate([{opacity:1},{opacity:0}],{duration:160,easing:'ease-out',fill:'forwards'}).onfinish=b.home;
}
/* The landing page of YouTube Summary lies over its study the same way, but it isn't a study: it has a # address of its own.
   hash: that address, fill: writes the page, start: brings it to life once it is still, a: the picture it grows from,
   load: shows the study underneath, for someone who came straight to the landing page. */
let lid=null;
const lidUrl=()=>history.pushState({...history.state,landing:true},'',lid.hash);
function lidPage(){
 if(lid.el)return lid.el;
 const copy=$('#reading-copy'),el=lid.el=copy||document.createElement('div');
 el.id='land';el.className='st await';el.inert=true;el.tabIndex=-1;el.dataset.in=open;
 el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',lid.name);
 copy?el.before(st):document.body.append(el);lid.fill(el);
 $$('.stg img',el).forEach(i=>i.decode().catch(()=>{}));
 pull(el,{can:()=>!lid?.load,below:()=>st});el.addEventListener('click',e=>{if(e.target.closest('[data-go=study]'))leave()});
 return el;
}
function lift(on,now){
 const L=lid;if(!L||L.on===on)return;L.on=on;
 const el=lidPage(),held=pulled;pulled=null;free();if(!now){snd.hush();snd.ui(on?'open':'close')}
 if(on){el.classList.remove('await');el.inert=false;el.classList.add('open')}
 else{if(L.load){const f=L.load;L.load=null;f()}st.inert=false;st.classList.remove('behind')}
 const there=()=>{finish();st.classList.add('behind');st.inert=true;if(!L.live){L.live=1;L.start(el)}},home=()=>{el.scrollTop=0;el.classList.remove('open');refocusOn($('[data-go=land]',st)||st)};
 if(on)el.focus({preventScroll:true});
 if(now){there();return}
 if(L.mv&&!L.mv.done){L.mv.go(on);return}
 L.mv=grow({from:$('.lpv',L.a()||el),page:el,marks:Data.ENDS.land,to:on,held,land:there,home});held?.veil();
 if(!L.mv)el.animate([{opacity:on?0:1},{opacity:on?1:0}],{duration:on?180:160,easing:'ease-out',fill:on?'none':'forwards'}).onfinish=e=>{if(L.on!==on)return;(on?there:home)();e.target.cancel()};
}
function setLid(o){
 if(lid)return;lid={on:0,...o};const a=o.a(),L=lid;
 if(o.load||location.hash===o.hash){lift(1,1);return}
 // its first screen is laid out as the picture comes near, so it's there when it's pressed
 if(!a||thrifty||calm||!window.IntersectionObserver)return;
 L.near=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;L.near.disconnect();(window.requestIdleCallback||setTimeout)(()=>{if(lid===L)lidPage()})},{root:st,rootMargin:'0px 0px 900px'});L.near.observe(a);
}
addEventListener('hashchange',()=>{if(lid&&!backing)lift(location.hash===lid.hash?1:0)});
// focus goes back to the card once it has landed
const refocus=()=>refocusOn(back);
const clear=()=>{st.scrollTop=0;st.innerHTML='';st.classList.remove('open')};
// the page behind stays exactly where it was, even where a scrollbar takes up room
// Making it unreachable restyles all of it, so that waits until the card has landed. Until then the shade over it catches clicks
let shield;const hold=on=>{const b=document.body,p=$('#page');if(on&&!b.classList.contains('lock'))b.style.paddingRight=innerWidth-document.documentElement.clientWidth+'px';if(!on)b.style.paddingRight='';b.classList.toggle('lock',!!on);clearTimeout(shield);if(!on){if(p?.inert)p.inert=false}else shield=setTimeout(()=>{if(open&&p)p.inert=true},900)};
const fade=(a,b,ms=200)=>st.animate([a,b],{duration:ms,easing:'cubic-bezier(.23,1,.32,1)'});
// the case study's own layer. Next puts a new one behind the old
function mount(before,initial){
 st=initial||document.createElement('div');if(!initial)st.className='st';
 st.tabIndex=-1;st.setAttribute('role','dialog');st.setAttribute('aria-modal','true');if(!initial)before?before.before(st):document.body.append(st);
 pull(st,{can:()=>!document.documentElement.dataset.app&&(under.length||$('#v')),below:()=>under.at(-1)?.st});st.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return;
  if(e.target.closest('[data-x]')){e.preventDefault();leave()}
  const n=e.target.closest('[data-n]');if(n&&!document.documentElement.dataset.app){e.preventDefault();turn(n.dataset.n,n.matches('.nxt')?n:null)}
  const a=e.target.closest('.related');if(a){e.preventDefault();into($('[data-preview]',a).dataset.preview,a)}
  if(lid&&e.target.closest('[data-go=land]')&&!lid.on){lift(1);if(!backing)lidUrl()}
  const g=e.target.closest('.pl img')||e.target.closest('.utility-study .pl button,button[data-zoom]')?.querySelector('img');if(g&&getComputedStyle(g).cursor==='zoom-in')zoom(g)
 });
}
async function study(id,el,how){
 if(open===id)return;const go0=el||document.activeElement;
 if(!opts.layout||mine(id)&&!document.documentElement.dataset.app&&!ready.has(id)){try{await need(id)}catch{if(how!=='load')location.href=path(id);return}if(open===id)return}
 back=go0;
 if(!st){
  const initial=$('#reading-copy');
  const reuse=initial&&$('.cs',initial)&&document.documentElement.dataset.open===id&&location.hash!=='#landing-page';
  mount(null,reuse?initial:0);
 }
 const load=how==='load',again=!load&&fl&&fl.id===id&&fl;if(fl&&!again)fl.end();
 if(!load){snd.hush();snd.ui('open')}
 const t=load?null:seen(opts.tile&&opts.tile(id));
 st.classList.add('open');
 // lock the page behind, build, then focus, so the browser only has to lay everything out once
 hold(1);const focus=()=>st.focus({preventScroll:true});
 if(load){if(id==='yt'&&location.hash==='#landing-page'){open=id;AppStudies.yt.lid(()=>paint(id))}else paint(id)}
 else if(again){begin(id,1);again.go(1)}
 else if(t&&!calm){begin(id);focus();fly(id,t,1)}
 else{paint(id);fade({opacity:0},{opacity:1})}
 if(document.activeElement!==st&&!st.contains(document.activeElement))focus();
 const s=history.state;if(load)history.replaceState({...s,q:id,sub:undefined,deep:!(s&&s.q&&!s.deep)},'');else if(how!=='pop'&&!backing)history.pushState({q:id},'',path(id));level=history.state?.up||1;
}
function shut(){
 if(!open)return;if(fl?.pic)fl.end();free();forget();
 const id=open,held=pulled;pulled=null;open=null;later=null;document.dispatchEvent(new Event('q-home'));updateHead();releaseStudy();snd.ui('close');
 hold(0);
 let t=opts.tile&&opts.tile(id);
 // after Next, the card may be further down the page: bring it into view behind the case study
 if(t&&!fl&&!seen(t)){t.closest('[data-r]')?.classList.add('in');t.scrollIntoView({block:'center',behavior:'instant'})}
 t=seen(t);
 if(fl?.old){fl.go(0,()=>{if(open)return;const t=seen(opts.tile(id));if(t)fly(id,t,0);else fade({opacity:1},{opacity:0},160).onfinish=()=>{if(!open)clear()}});document.dispatchEvent(new Event('q-shut'));return}
 if(fl)fl.go(0);
 else if(!calm&&t){fly(id,t,0,held);held?.veil()}
 else{held?.veil();fade({opacity:1},{opacity:0},160).onfinish=()=>{if(!open)clear()}}
 if(!fl)refocus();document.dispatchEvent(new Event('q-shut'));
}
/* On a touch screen, pulling a case study down from its top shrinks it, and letting go puts it back in its card. */
let pulled=null;
function pull(el,{can,below}){
 let on=0,sx,sy,x=0,y=0,log=[],veil=null,G=null;
 const W=()=>el.clientWidth,H=()=>el.clientHeight,s=()=>1-Math.min(.3,y/900),rd=()=>12+Math.min(26,y/6);
 const at=()=>({x:x*.6+W()*(1-s())/2,y,s:s()});
 const put=()=>{const p=at();el.style.transform='translate('+p.x+'px,'+p.y+'px) scale('+p.s+')';el.style.clipPath='inset(0 round '+rd()/p.s+'px)';veil.style.opacity=1};
 const drop=()=>{veil?.remove();veil=null};
 const back=spring(k=>{if(on||pulled||!veil)return;x=k*G[0];y=k*G[1];if(k<.002&&!back.to){drop();below()?.classList.add('behind');el.style.cssText='';x=y=0;return}put()},240,26);
 const rest=()=>{G=[x,y];back.set(1,1);back.set(0)};
 el.addEventListener('touchstart',e=>{on=0;if(fl||pulled||e.touches.length>1||el.scrollTop>0||!open||!can()||e.target.closest('input,.strip,.scr,.wipe,.map,.toc.op,.kyc'))return;on=1;sx=e.touches[0].clientX-x;sy=e.touches[0].clientY-y;log=[]},{passive:true});
 el.addEventListener('touchmove',e=>{
  if(!on)return;const X=e.touches[0].clientX-sx,Y=e.touches[0].clientY-sy;
  if(on===1){if(Y<=0||Math.abs(X)>Y){on=0;return}on=2;if(!veil){veil=document.createElement('div');veil.className='veil dim'+(below()?' up':'');document.body.append(veil);below()?.classList.remove('behind')}}
  if(e.cancelable)e.preventDefault();x=X;y=Math.max(0,Y);log.push([e.timeStamp,Y]);if(log.length>6)log.shift();put();
 },{passive:false});
 const end=e=>{
  if(on!==2){on=0;if(veil&&!pulled)rest();return}on=0;const[a,b]=[log[0],log[log.length-1]],v=e.type==='touchend'&&log.length>1?(b[1]-a[1])/Math.max(1,b[0]-a[0]):0;
  if(y>110&&v>-.2||y>40&&v>.55){
   pulled={...at(),r:rd(),veil:drop,v:-Math.min(7,Math.max(0,v)*1000/H()*2)};
   x=y=0;leave();
  }else rest();
 };
 el.addEventListener('touchend',end);el.addEventListener('touchcancel',end);
}
// Close at once and let the browser's history catch up. If something else was opened meanwhile, it gets its own entry then
let backing=0;
// up counts the steps back to the home page: one for a card, one more for each study opened from the end of another
function leave(){
 const s=history.state;
 if(lid?.on){
  if(backing);else if(s?.landing){backing=1;history.back()}else history.replaceState(s,'',location.pathname);
  lift(0);return}
 if(document.documentElement.dataset.app){location.href='/#own';return}
 if(backing){under.length?outof():shut();return}
 if(under.length){backing=1;outof();history.back();return}
 if(s&&s.q&&!s.deep){backing=1;shut();history.go(-(s.up||1));return}
 shut();history.pushState(null,'','/')}
addEventListener('popstate',e=>{
 const s=e.state||{},q=s.q,p=under.at(-1),app=document.documentElement.dataset.app;
 if(backing){backing=0;
  // reopened before the browser caught up
  if(lid?.on){lidUrl();return}if(app)return;
  if(open){if(open!==q)history.pushState({q:open,up:level},'',path(open))}
  // closed twice, faster than the browser could follow: go the rest of the way
  else if(q){if(s.deep)history.pushState(null,'','/');else{backing=1;history.go(-(s.up||1))}}
  return}
 if(app)return;
 if(!q)shut();
 else if(p&&p.id===q&&p.level===(s.up||1))outof();
 else if(open&&(open!==q||level!==(s.up||1))){const a=s.sub&&$('.related [data-preview="'+q+'"]',st);if(a&&(s.up||1)===level+1)into(q,a.closest('.related'),1);else at(q,()=>{fl?.end();forget();paint(q);level=s.up||1})}
 else if(!open)study(q,null,'pop')});
/* Enlarging a picture is the same move as opening a card: it lifts out of where it sits, on the same spring, and goes back there.
   Click, Esc or a flick closes it, and all of them can turn it around halfway. */
let zm=null;
function zoom(g){
 if(zm){zm.go(1);return}
 // lift the whole object, not just the image: a phone keeps its edge, a window its corners
 let own=g;for(let p=g.parentElement;p&&!p.matches('.pl,.stage,figure,.st');p=p.parentElement){const a=box(own),c=box(p);if(Math.abs(a.w-c.w)>3||Math.abs(a.h-c.h)>3)break;own=p}
 let r=box(g);const cs=getComputedStyle(g),corner=[g,...(own===g?[]:[g.parentElement,own])].map(e=>getComputedStyle(e).borderTopLeftRadius).find(v=>parseFloat(v))||'0px',
  z=document.createElement('div'),ratio=(g.naturalWidth||r.w)/(g.naturalHeight||r.h),
  W=Math.min(innerWidth*.92,innerHeight*.9*ratio,Math.max(r.w,(g.dataset.full?1e4:g.naturalWidth)||r.w)),Hh=W/ratio,to={x:(innerWidth-W)/2,y:(innerHeight-Hh)/2,w:W,h:Hh},
  // what the page shows can be a crop, so the enlarged one starts with the same crop and opens it out
  // read again on every frame: the picture may still be springing back from the press
  fit=()=>cs.objectFit==='cover'?Math.max(r.w/W,r.h/Hh):r.w/W,s00=fit(),py=parseFloat(cs.objectPosition.split(' ')[1])/100||0,cw=r.w/s00,ch=cs.objectFit==='cover'?r.h/s00:Hh,cx=(W-cw)/2,cy=(Hh-ch)*py,
  rd=corner.split(' ').map((v,i,a)=>v.endsWith('%')?parseFloat(v)/100:parseFloat(v)/(i?r.h:r.w)),pc=corner.includes('%'),rx=rd[0],ry=rd[1]??(pc?rd[0]:rd[0]*r.w/r.h);
 z.className='zm';z.tabIndex=-1;z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label',g.alt||'Enlarged picture');
 z.innerHTML='<i class="zb"></i><i class="zs"></i><img src="'+(g.currentSrc||g.dataset.src||g.src)+'" alt="">';document.body.append(z);
 const[bg,sh,im]=z.children;for(const e of[sh,im])Object.assign(e.style,{width:W+'px',height:Hh+'px'});
 if(g.dataset.full){const full=new Image();full.src=g.dataset.full;full.decode().then(()=>{if(z.isConnected)im.src=full.src}).catch(()=>{})}
 let s0=s00,x=0,v=0,last=0,raf=0,on=1,dx=0,dy=0,drag=null;
 const show=()=>{
  const q=cl(x),s=mix(s0,1,x),w=mix(cw,W,q),h=mix(ch,Hh,q),l=mix(cx,0,q),t=mix(cy,0,q),pull=1-Math.min(.25,Math.hypot(dx,dy)/1600),k=s*pull,
   X=mix(r.x-cx*s0,to.x,x)+dx+W*s*(1-pull)/2,Y=mix(r.y-cy*s0,to.y,x)+dy+Hh*s*(1-pull)/2,tf='translate('+px(X)+','+px(Y)+') scale('+k.toFixed(5)+')',
   // corners keep their size on a window, and their shape on a phone
   a=pc?rx*w:mix(rx*r.w/s,12,q),b=pc?ry*h:mix(ry*r.h/s,12,q);
  im.style.transform=sh.style.transform=tf;im.style.clipPath='inset('+px(t)+' '+px(W-l-w)+' '+px(Hh-t-h)+' '+px(l)+' round '+px(a)+' / '+px(b)+')';
  sh.style.borderRadius=px(a)+' / '+px(b);sh.style.opacity=cl((q-.5)*2);bg.style.opacity=q*(1-Math.min(.75,Math.abs(dy)/420));
 };
 const step=n=>{const d=last?Math.min(.034,Math.max(0,(n-last)/1000)):.016;last=n;r=box(g);s0=fit();[x,v]=glide(x,v,on,on?15:17,d);if(!drag){const e=Math.exp(-17*d);dx*=e;dy*=e}
  if(Math.abs(x-on)<.002&&Math.abs(v)<.05&&(drag||Math.hypot(dx,dy)<.4)){x=on;raf=last=0;if(!on){end();return}if(!drag)dx=dy=0;show();return}show();raf=requestAnimationFrame(step)};
 const wake=()=>{if(!raf)raf=requestAnimationFrame(step)};
 const from=document.activeElement,end=()=>{cancelAnimationFrame(raf);removeEventListener('keydown',key,true);own.style.visibility='';z.remove();zm=null;refocusOn(from)};
 const key=e=>{if(e.key==='Escape'){e.stopPropagation();go(0)}else if(e.key==='Tab')e.preventDefault()};
 const go=t=>{if(on!==t)snd.ui(t?'open':'close');on=t;z.classList.toggle('off',!t);if(calm){if(!t)z.animate([{opacity:1},{opacity:0}],{duration:140}).onfinish=end;return}wake()};
 addEventListener('keydown',key,true);
 // the picture follows a finger or the mouse, and a flick sends it home
 let moved=0;
 z.onpointerdown=e=>{if(drag||e.button)return;moved=0;drag={id:e.pointerId,x:e.clientX-dx,y:e.clientY-dy,log:[[e.timeStamp,e.clientX,e.clientY]]};z.setPointerCapture(e.pointerId)};
 z.onpointermove=e=>{if(drag?.id!==e.pointerId)return;dx=e.clientX-drag.x;dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>6)moved=1;if(!moved)return;drag.log.push([e.timeStamp,e.clientX,e.clientY]);if(drag.log.length>5)drag.log.shift();if(!raf)show()};
 z.onpointerup=z.onpointercancel=e=>{if(drag?.id!==e.pointerId)return;const l=drag.log,a=l[0],b=l.at(-1),sp=Math.hypot(b[1]-a[1],b[2]-a[2])/Math.max(1,b[0]-a[0]);drag=null;
  if(moved&&e.type==='pointerup'&&(Math.hypot(dx,dy)>110||sp>.45))go(0);else if(!moved&&e.type==='pointerup')go(on?0:1);wake()};
 zm={go};z.focus({preventScroll:true});snd.ui('open');
 if(calm){x=1;show();z.animate([{opacity:0},{opacity:1}],{duration:180});return}
 // it lies exactly over the original, so the original only leaves once this one is really on screen
 im.decode().catch(()=>{}).then(()=>{if(!z.isConnected)return;wake();requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{if(z.isConnected&&zm)own.style.visibility='hidden'})))});show();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open)leave()});
/* ---------- keys ---------- */
// left and right walk through the case studies, unless the thing in focus uses them itself
function walk(d){const list=Data.apps.some(a=>a.id===open)?Data.apps:W,n=list[(list.findIndex(w=>w.id===open)+d+list.length)%list.length];if(document.documentElement.dataset.app)location.href=path(n.id);else turn(n.id)}
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.altKey||document.body.dataset.keys||$('.zm,#land.open')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||''))return;
 const d={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(d&&open&&!e.shiftKey){e.preventDefault();walk(d)}else if(e.key==='?')card();
});
const KEYS=[[['c','C'],'Copies my email'],[['arrowleft','<svg viewBox="0 0 16 16"><path d="M13 8H3m4-4L3 8l4 4"/></svg>'],['arrowright','<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'],'Previous and next case study'],[['escape','Esc'],'Goes back'],[['?','?'],'Opens and closes this card'],[['hire','h i r e'],'Plays a chord, then copies my email']];
let kc;function card(on=!kc?.classList.contains('on')){
 if(!kc){kc=document.createElement('div');kc.className='kyc';kc.tabIndex=-1;kc.setAttribute('role','dialog');kc.setAttribute('aria-label','Keys');kc.innerHTML='<ul>'+KEYS.map(r=>'<li><span>'+r.slice(0,-1).map(k=>'<kbd data-k="'+k[0]+'">'+k[1]+'</kbd>').join('')+'</span>'+r.at(-1)+'</li>').join('')+'</ul>';document.body.append(kc);kc.offsetWidth;
  let word='';addEventListener('keydown',e=>{if(!kc.classList.contains('on'))return;const k=e.key.toLowerCase();word=(word+k).slice(-4);if(k==='escape'){e.stopPropagation();card(false)}[k,word==='hire'?'hire':''].forEach(k=>{const b=$$('kbd',kc).find(b=>b.dataset.k===k);if(b){b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),150)}})},true);
  document.addEventListener('pointerdown',e=>{if(kc.classList.contains('on')&&!e.target.closest('.kyc,[data-keys]'))card(false)})}
 if(on)kc._b=document.activeElement;kc.classList.toggle('on',on);kc.inert=!on;snd.ui(on?'open':'close');on?kc.focus({preventScroll:true}):refocusOn(kc._b)}
document.addEventListener('click',e=>{if(e.target.closest('[data-keys]'))card()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-study]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();study(a.dataset.study,a)});

/* ---------- helpers ---------- */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{rootMargin:'180px 0px',threshold:0});
const reveal=(r=document)=>$$('[data-r]',r).forEach(e=>ro.observe(e));
function time(){const d=new Date(Date.now()+19800000);return{h:d.getUTCHours(),m:d.getUTCMinutes(),s:d.getUTCSeconds(),t:(d.getUTCHours()%12||12)+':'+String(d.getUTCMinutes()).padStart(2,'0')+(d.getUTCHours()<12?' am':' pm')}}
const clocks=()=>$$('[data-time]').forEach(e=>{const t=time().t;if(!e.firstElementChild)e.innerHTML='<span class="sr"></span><span class="nums" aria-hidden="true"></span>';const[a,b]=e.children;if(a.textContent!==t){a.textContent=t;roll(b,t)}});
const soundBtn=()=>'<button class="snd" data-sound aria-pressed="'+snd.on+'" aria-label="'+(snd.on?'Turn sound off':'Turn sound on')+'"><svg viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7C2.500 7 2.500 3 4 3S5.500 11 7 11 8.500 1 10 1 11.500 12 13 12 15.500 7 17 7"/></svg></button>';
// a value that follows its target like a spring
function spring(get,k=170,c=26){let x=0,v=0,to=0,raf=0,l=0;const step=t=>{const d=Math.min(.032,(t-l)/1000||.016);l=t;for(let i=0;i<2;i++){v+=(k*(to-x)-c*v)*d/2;x+=v*d/2}if(Math.abs(to-x)<.0004&&Math.abs(v)<.0004){x=to;v=0;raf=0;get(x,0);return}get(x,v);raf=requestAnimationFrame(step)};return{set(t,now){to=t;if(now||calm){x=t;v=0;get(x,0);return}if(!raf){l=performance.now();raf=requestAnimationFrame(step)}},kick(q){v+=q;if(!raf){l=performance.now();raf=requestAnimationFrame(step)}},get x(){return x},get to(){return to}}}
function start(o={}){Object.assign(opts,o);reveal($('#page'));$$('[data-snd]').forEach(e=>e.outerHTML=soundBtn());links();clocks();setInterval(clocks,5000);prepare($('#page'));films($('#page'))}
return{$,$$,calm,fine,wait,W,L,LINKS,MAIL,snd,NOTE,film,films,fill,prepare,page,thrifty,replay,study,need,stage,lid:setLid,refocus:refocusOn,opts:x=>Object.assign(opts,x),reveal,time,spring,start,toast,copy,im,src,url,soundBtn,get open(){return open}}})();