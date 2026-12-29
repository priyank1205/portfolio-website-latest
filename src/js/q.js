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
  toast(ok?say:MAIL);if(ok){snd.key(NOTE(76),{g:.2});snd.key(NOTE(81),{g:.22,at:.085})}$$('[data-mail]').forEach(m=>{if(!m.dataset.o)m.dataset.o=m.textContent;m.textContent='Copied';clearTimeout(m._t);m._t=setTimeout(()=>m.textContent=m.dataset.o,1700)})}
document.addEventListener('click',e=>{const m=e.target.closest('[data-mail]');if(m){e.preventDefault();copy()}});
let typed='';document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName||''))return;typed=(typed+e.key.toLowerCase()).slice(-4);if(typed==='hire'){typed='';[392,261.63,329.63,440].forEach((f,i)=>snd.uke(f,{at:i*.045,g:.4}));copy('Good call. Email copied');return}if(e.key.toLowerCase()==='c'&&!e.repeat&&!document.body.dataset.keys)copy()});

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
 const soft=waiting&&!calm;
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
let kit;const need=()=>kit||(kit=opts.kit?opts.kit():Promise.resolve());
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
function swap(fn,a,b,name='shot'){if(!document.startViewTransition||calm){fn();return}if(a)a.style.viewTransitionName=name;let n;const t=document.startViewTransition(()=>{if(a)a.style.viewTransitionName='';fn();n=b&&b();if(n)n.style.viewTransitionName=name});t.ready.catch(()=>{});t.finished.finally(()=>{if(n)n.style.viewTransitionName=''})}
const links=(r=document)=>$$('[data-link]',r).forEach(a=>{a.href=LINKS[a.dataset.link];if(!/mail|resume/.test(a.dataset.link)){a.target='_blank';a.rel='noopener'}});
// always start at the top, and let the last flick of a trackpad run out instead of carrying into the new page
let lastWheel=-Infinity;addEventListener('wheel',()=>lastWheel=performance.now(),{passive:true});
let free=()=>{};const settle=()=>{free();st.scrollTop=0;if(performance.now()-lastWheel>120)return;st.style.overflowY='hidden';let d=1e9,tm=setTimeout(()=>free(),500);const f=e=>{const k=Math.abs(e.deltaY);if(e.type!=='wheel'||k>d*1.6+8){free();return}d=k;clearTimeout(tm);tm=setTimeout(()=>free(),260)},E=['wheel','touchstart','keydown'];E.forEach(n=>addEventListener(n,f,{passive:true}));free=()=>{E.forEach(n=>removeEventListener(n,f));clearTimeout(tm);st.style.overflowY='';free=()=>{}}};
function releaseStudy(){
 nio?.disconnect();
 $$('.film',st).forEach(el=>io.unobserve(el));
 $$('[data-r]',st).forEach(el=>ro.unobserve(el));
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
function paint(id){releaseStudy();const list=Data.apps.some(a=>a.id===id)?Data.apps:W,i=list.findIndex(w=>w.id===id),w=list[i],n=list[(i+1)%list.length];open=id;renderStudy(w,n);st.setAttribute('aria-label',w.title);$('#reading-copy')?.remove();updateHead(w);nio=prepare(st);films(st);reveal(st);document.dispatchEvent(new CustomEvent('q-paint',{detail:id}))}
// Next, and the arrow keys: the phone on the Next card becomes the phone at the top
function turn(id,f){
 const i=f?._i||0;fl?.end();snd.hush();snd.ui('open');
 swap(()=>{paint(id);const n=$('.lead .film',st);if(f&&n)pose(n,i);history.replaceState({...history.state,q:id},'',path(id))},f||null,f?()=>$('.lead .film',st):null,'phone');
}
/* One phone travels between its card and the top of its case study. p is 0 in the card and 1 in the study,
   and follows a spring, so changing your mind halfway simply turns it around. */
let fl=null;
const mix=(a,b,k)=>a+(b-a)*k,cl=x=>Math.max(0,Math.min(1,x)),box=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}},between=(a,b,k)=>({x:mix(a.x,b.x,k),y:mix(a.y,b.y,k),w:mix(a.w,b.w,k),h:mix(a.h,b.h,k)});
// a copy of a light that is already on screen, so nothing has to fade in
const still=c=>{const n=document.createElement('canvas');n.className='gl lit';if(c?.width){n.width=c.width;n.height=c.height;n.getContext('2d').drawImage(c,0,0)}return n};
function fly(id,tile,p0,drag){
 let lead=$('.lead',st),b=$('.film',lead);const a=$('.film',tile),rad=e=>parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;
 const wrap=document.createElement('div'),veil=document.createElement('div');wrap.className='fly';wrap.setAttribute('aria-hidden','true');veil.className='veil'+(drag?' dim':'');wrap.innerHTML='<div class="fm"></div><div class="fp"></div>';
 const[mv,fp]=wrap.children;let R,p=p0?0:1,y0,y1,done=false;
 // the end it leaves decides the moment of the film; both ends show the same one
 const i=(p0?a:b)._i||0;
 {const n=$('.tk',p0?a:b),m=$('.tk',p0?b:a);if(n)m._n=n._n;[a,b].forEach(f=>{f._run=(f._run||0)+1;f._hold=1});pose(p0?b:a,i)}
 const play=f=>{f._hold=0;if(f._live)run(f)};
 const measure=()=>{lead.style.visibility=tile.style.visibility='';R={t0:box(tile),p0:box(a),t1:box(lead),p1:box(b),r0:rad(tile),r1:rad(lead)};y0=scrollY;y1=st.scrollTop};
 measure();const L=drag&&{x:lead.offsetLeft,...drag.lead};
 const copy=f=>{const n=f.cloneNode(true);n.removeAttribute('style');n._i=i;n.style.width=b.offsetWidth+'px';n.style.height=b.offsetHeight+'px';$$('img',n).forEach(x=>{x.decoding='sync';x.loading='eager'});return n};
 fp.append(copy(p0?a:b));mv.append(still($('.gl',tile)));mv.insertAdjacentHTML('beforeend','<i class="gn"></i>');if(!p0){const s=still($('.gl',lead));mv.lastChild.before(s);mv._s=s}
 document.body.append(veil,wrap);lead.style.visibility=tile.style.visibility='hidden';st.classList.add('fly-on');
 // the card's picture can be a small one: swap in the sharp one as soon as it is ready
 if(p0)Promise.all($$('.fr img.on',b).map(x=>fill(x,'high'))).then(()=>{if(!done)fp.replaceChildren(copy(b))});
 const put=(x,v)=>{
  if(done)return;p=x;const q=Math.max(0,Math.min(1.1,x)),h0=scrollY-y0,h1=st.scrollTop-y1,up=(r,d)=>({...r,y:r.y-d}),t=between(up(R.t0,h0),up(R.t1,h1),q),f=between(up(R.p0,h0),up(R.p1,h1),q);
  mv.style.width=t.w+'px';mv.style.height=t.h+'px';mv.style.borderRadius=mix(R.r0,R.r1,q)+'px';mv.style.transform='translate('+t.x+'px,'+t.y+'px)';
  fp.style.transform='translate('+f.x+'px,'+f.y+'px) scale('+f.w/b.offsetWidth+')';if(mv._s)mv._s.style.opacity=q;
  if(drag){const k=1-cl(x),s=t.w/L.w;st.style.transform='translate('+(t.x-L.x*s)+'px,'+(t.y-L.y*s)+'px) scale('+s+')';st.style.clipPath='inset('+L.y*k+'px '+(L.W-L.x-L.w)*k+'px '+Math.max(0,L.H-L.y-L.h)*k+'px '+L.x*k+'px round '+mix(R.r0,drag.r,cl(x))/s+'px)';st.style.opacity=1-cl(k*1.6);veil.style.opacity=cl(x)}
  else{veil.style.opacity=cl(x*2.4);st.style.opacity=cl((x-.42)/.5);st.style.setProperty('--fy',(1-cl(x))*18+'px')}
  if(Math.abs(v)<.03&&Math.abs(fl.to-x)<.0015)fl.to?land():home();
 };
 const sp=spring(put,150,24);
 const off=()=>{done=true;sp.set(sp.x,1);fl=null;wrap.remove();veil.remove();st.removeEventListener('scroll',follow);lead.style.visibility=tile.style.visibility='';st.classList.remove('fly-on','fly-off');st.style.cssText=''};
 const follow=()=>put(p,1);st.addEventListener('scroll',follow,{passive:true});
 // arrived at the top: the travelling light melts into the live one
 const land=()=>{const g=$('.gl',lead),s=still($('.gl',tile));off();if(g){g.after(s);melt(s)}play(b);a._hold=0};
 const melt=s=>{s.animate([{opacity:1},{opacity:0}],{duration:700,easing:'ease-out'}).onfinish=()=>s.remove()};
 const home=()=>{const s=mv.firstChild;off();$('.gl',tile)?.after(s);melt(s);play(a);clear()};
 fl={id,to:p0,go(t){if(t){if(!lead.isConnected){lead=$('.lead',st);b=$('.film',lead);b._hold=1;pose(b,i)}measure();lead.style.visibility=tile.style.visibility='hidden'}fl.to=t;st.classList.toggle('fly-off',!t);sp.set(t)},end(){fl.to?land():home()}};
 sp.set(p,1);fl.go(p0);
}
const clear=()=>{st.scrollTop=0;st.innerHTML='';st.classList.remove('open')};
async function study(id,el,how){if(open===id)return;const go0=el||document.activeElement;if(!opts.layout){try{await need()}catch{if(how==='load'){return}location.href=path(id);return}if(open)return}back=go0;if(!st){
 const initial=$('#reading-copy');
 const reuse=initial&&$('.cs',initial)&&document.documentElement.dataset.open===id&&location.hash!=='#landing-page';
 st=reuse?initial:document.createElement('div');
 if(!reuse)st.className='st';
 st.tabIndex=-1;st.setAttribute('role','dialog');st.setAttribute('aria-modal','true');if(!reuse)document.body.append(st);
    pull();st.addEventListener('click',e=>{if(e.target.closest('[data-x]'))leave();const n=e.target.closest('[data-n]');if(n){e.preventDefault();turn(n.dataset.n,n.matches('.nxt')&&$('.film',n))}const g=e.target.closest('.pl img')||e.target.closest('.utility-study .pl button,button[data-zoom]')?.querySelector('img');if(g&&getComputedStyle(g).cursor==='zoom-in')zoom(g)})}
  const t=seen(opts.tile&&opts.tile(id)),phone=how!=='load'&&!calm&&t&&$('.film',t),sw=how==='load'||phone?f=>f():swap;if(how!=='load'){snd.hush();snd.ui('open')}const again=fl&&fl.id===id&&fl;if(fl&&!again)fl.end();sw(()=>{st.classList.add('open');
    if(id==='yt'&&location.hash==='#landing-page'){
     open=id;
     AppStudy.mountViews(st,()=>paint(id));
    }else paint(id);
    document.body.classList.add('lock');const p=$('#page');if(p)p.inert=true},t,()=>$('.lead',st));if(again)again.go(1);else if(phone)fly(id,t,1);if(!st.inert)st.focus({preventScroll:true});if(how==='load')history.replaceState({q:id,deep:!(history.state&&history.state.q&&!history.state.deep)},'');else if(how!=='pop')history.pushState({q:id},'',path(id))}
function shut(){
 if(!open)return;free();
 const id=open,drag=pulled;pulled=null;open=null;document.dispatchEvent(new Event('q-home'));updateHead();releaseStudy();snd.ui('close');
 const free2=()=>{document.body.classList.remove('lock');const p=$('#page');if(p)p.inert=false},t=seen(opts.tile&&opts.tile(id)),lead=seen($('.lead',st));
 if(fl){free2();fl.go(0)}
 else if(!calm&&t&&lead&&$('.film',t)&&$('.film',lead)){free2();fly(id,t,0,drag);drag?.veil()}
 else if(drag){free2();st.animate([{},{transform:'translate('+drag.x+'px,'+(drag.y+90)+'px) scale('+drag.s*.94+')',opacity:0}],{duration:260,easing:'ease-out'}).onfinish=()=>{drag.veil();st.style.cssText='';clear()}}
 else swap(()=>{clear();free2()},lead,()=>t);
 back&&back.focus&&back.focus({preventScroll:true});document.dispatchEvent(new Event('q-shut'))}
/* On a touch screen, pulling a case study down from its top shrinks it, and letting go puts it back in its card. */
let pulled=null;
function pull(){
 let on=0,sx,sy,x=0,y=0,log=[],veil=null,G=null;
 const W=()=>st.clientWidth,H=()=>st.clientHeight,s=()=>1-Math.min(.3,y/900),rd=()=>12+Math.min(26,y/6);
 const at=()=>({x:x*.6+W()*(1-s())/2,y,s:s()});
 const put=()=>{const p=at();st.style.transform='translate('+p.x+'px,'+p.y+'px) scale('+p.s+')';st.style.clipPath='inset(0 round '+rd()/p.s+'px)';veil.style.opacity=1};
 const drop=()=>{veil?.remove();veil=null};
 const back=spring(k=>{if(on||pulled||!veil)return;x=k*G[0];y=k*G[1];if(k<.002&&!back.to){drop();st.style.cssText='';x=y=0;return}put()},240,26);
 const rest=()=>{G=[x,y];back.set(1,1);back.set(0)};
 st.addEventListener('touchstart',e=>{on=0;if(fl||pulled||e.touches.length>1||st.scrollTop>0||!open||document.documentElement.dataset.app||!$('#v')||e.target.closest('input,.strip,.scr,.wipe,.map,.toc.op,.kyc'))return;on=1;sx=e.touches[0].clientX-x;sy=e.touches[0].clientY-y;log=[]},{passive:true});
 st.addEventListener('touchmove',e=>{
  if(!on)return;const X=e.touches[0].clientX-sx,Y=e.touches[0].clientY-sy;
  if(on===1){if(Y<=0||Math.abs(X)>Y){on=0;return}on=2;if(!veil){veil=document.createElement('div');veil.className='veil dim';document.body.append(veil)}}
  if(e.cancelable)e.preventDefault();x=X;y=Math.max(0,Y);log.push([e.timeStamp,Y]);if(log.length>6)log.shift();put();
 },{passive:false});
 const end=e=>{
  if(on!==2){on=0;if(veil&&!pulled)rest();return}on=0;const[a,b]=[log[0],log[log.length-1]],v=e.type==='touchend'&&log.length>1?(b[1]-a[1])/Math.max(1,b[0]-a[0]):0;
  if(y>110&&v>-.2||y>40&&v>.55){
   const l=$('.lead',st),p=at(),r=l.getBoundingClientRect();
   pulled={...p,r:rd(),veil:drop,lead:{x:(r.x-p.x)/p.s,y:(r.y-p.y)/p.s,w:r.width/p.s,h:r.height/p.s,W:W(),H:H()}};
   x=y=0;leave();
  }else rest();
 };
 st.addEventListener('touchend',end);st.addEventListener('touchcancel',end);
}
function leave(){if(document.documentElement.dataset.app){location.href='/#own';return}const s=history.state;if(s&&s.q&&!s.deep){history.back();return}shut();history.pushState(null,'','/')}
addEventListener('popstate',e=>{const q=e.state&&e.state.q;if(document.documentElement.dataset.app)return;if(!q)shut();else if(open&&open!==q)paint(q);else if(!open)study(q,null,'pop')});
function zoom(g){const z=document.createElement('div');z.className='zm';z.innerHTML='<img src="'+(g.dataset.src||g.currentSrc||g.src)+'" alt="">';document.body.append(z);z.offsetWidth;z.classList.add('on');const x=()=>{removeEventListener('keydown',k,true);z.classList.remove('on');setTimeout(()=>z.remove(),280)},k=e=>{if(e.key==='Escape'){e.stopPropagation();x()}};addEventListener('keydown',k,true);z.onclick=x;const r=g.getBoundingClientRect(),b=z.firstChild,q=b.getBoundingClientRect();if(g.dataset.full){const full=new Image();full.src=g.dataset.full;full.decode().then(()=>{if(z.isConnected)b.src=full.src}).catch(()=>{})}calm||b.animate([{transform:'translate('+(r.x+r.width/2-q.x-q.width/2)+'px,'+(r.y+r.height/2-q.y-q.height/2)+'px) scale('+r.width/q.width+')'},{transform:'none'}],{duration:480,easing:'cubic-bezier(.22,1,.36,1)'})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open)leave()});
/* ---------- keys ---------- */
// left and right walk through the case studies, unless the thing in focus uses them itself
function walk(d){const list=Data.apps.some(a=>a.id===open)?Data.apps:W,n=list[(list.findIndex(w=>w.id===open)+d+list.length)%list.length];if(document.documentElement.dataset.app)location.href=path(n.id);else turn(n.id)}
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.altKey||document.body.dataset.keys||$('.zm')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||''))return;
 const d={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(d&&open&&!e.shiftKey){e.preventDefault();walk(d)}else if(e.key==='?')card();
});
const KEYS=[[['c','C'],'Copies my email'],[['arrowleft','<svg viewBox="0 0 16 16"><path d="M13 8H3m4-4L3 8l4 4"/></svg>'],['arrowright','<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'],'Previous and next case study'],[['escape','Esc'],'Goes back'],[['?','?'],'Opens and closes this card'],[['hire','h i r e'],'Plays a chord, then copies my email']];
let kc;function card(on=!kc?.classList.contains('on')){
 if(!kc){kc=document.createElement('div');kc.className='kyc';kc.tabIndex=-1;kc.setAttribute('role','dialog');kc.setAttribute('aria-label','Keys');kc.innerHTML='<ul>'+KEYS.map(r=>'<li><span>'+r.slice(0,-1).map(k=>'<kbd data-k="'+k[0]+'">'+k[1]+'</kbd>').join('')+'</span>'+r.at(-1)+'</li>').join('')+'</ul>';document.body.append(kc);kc.offsetWidth;
  let word='';addEventListener('keydown',e=>{if(!kc.classList.contains('on'))return;const k=e.key.toLowerCase();word=(word+k).slice(-4);if(k==='escape'){e.stopPropagation();card(false)}[k,word==='hire'?'hire':''].forEach(k=>{const b=$$('kbd',kc).find(b=>b.dataset.k===k);if(b){b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),150)}})},true);
  document.addEventListener('pointerdown',e=>{if(kc.classList.contains('on')&&!e.target.closest('.kyc,[data-keys]'))card(false)})}
 if(on)kc._b=document.activeElement;kc.classList.toggle('on',on);kc.inert=!on;snd.ui(on?'open':'close');on?kc.focus({preventScroll:true}):kc._b?.focus?.({preventScroll:true})}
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
return{$,$$,calm,fine,wait,W,L,LINKS,MAIL,snd,NOTE,film,films,fill,prepare,page,thrifty,replay,study,need,opts:x=>Object.assign(opts,x),reveal,time,spring,start,toast,copy,im,src,url,soundBtn,get open(){return open}}})();