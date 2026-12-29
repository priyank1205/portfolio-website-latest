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
 if(i.dataset.src){i.src=i.dataset.src;delete i.dataset.src}
 i.loading='eager';
 return i._f=i.decode().catch(()=>{i._f=null});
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
async function run(el){const f=F[el.dataset.film],me=el._run=(el._run||0)+1,live=()=>el._run===me&&el.isConnected,I=$$('img',el),ck=$('.tk',el);
  if(!live())return;await Promise.all(I.map(i=>fill(i)));if(!live())return;
  if(ck){let n=129;const iv=setInterval(()=>{if(!live()){clearInterval(iv);return}if(far(el))return;n=n>1?n-1:129;ck.textContent='0'+(n/60|0)+':'+String(n%60).padStart(2,'0')},1000)}
  const show=n=>{I.forEach((x,k)=>x.classList.toggle('on',k===n));if(ck)ck.classList.toggle('on',!n)},pause=async t=>{let left=t;while(left>0){await wait(Math.min(left,120));if(!live())return false;if(!far(el))left-=120}return true};
  if(f.v){const v=$('video',el);v.play&&v.play().catch(()=>{});return}
  if(f.jack){const jk=$('.jk',el),n=$('b',jk),seg=$$('i',jk);while(live()){show(0);jk.classList.remove('on');seg.forEach(s=>s.classList.remove('f'));n.textContent='0/6';if(!await pause(1100))return;show(1);jk.classList.add('on');if(!await pause(620))return;
      for(let r=0;r<6;r++){I[2].classList.add('on');if(!await pause(300))return;I[2].classList.remove('on');seg[r].classList.add('f');n.textContent=r+1+'/6';if(!await pause(330))return}
      if(el.dataset.one){if(!await pause(2000))return;continue}if(!await pause(360))return;jk.classList.remove('on');show(3);if(!await pause(2600))return}}
  if(f.s.length<2)return;const cu=$('.cu',el),tp=$('.tp',el),ar=f.c.includes('wn')?862/1500:f.c.includes('p9')?960/540:1165/540;let i=el._i||0;show(i);
  while(live()){const[,ms,p]=f.s[i],lead=p?Math.min(1000,ms*.6):0;if(!await pause(ms-lead))return;
    if(p&&cu){cu.style.setProperty('--cx',p[0]+'cqw');cu.style.setProperty('--cy',p[1]*ar+'cqw');if(!await pause(lead))return;if(i<f.s.length-1||el.dataset.film==='ag'){cu.classList.add('dn');if(!await pause(130))return;cu.classList.remove('dn')}}
    else if(p&&tp){tp.style.left=p[0]+'%';tp.style.top=p[1]+'%';if(!await pause(lead-260))return;tp.classList.add('dn');if(!await pause(240))return;tp.classList.remove('dn')}
    i=(i+1)%f.s.length;el._i=i;show(i)}}
const io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(e.isIntersecting&&!calm){if(el.dataset.one&&!el.classList.contains('on'))return;if(!el._live){el._live=1;run(el)}}else{el._live=0;el._run=(el._run||0)+1;const v=$('video',el);v&&v.pause()}}),{threshold:.3});
// a clip that is one step of a list: always from its first frame
const replay=el=>{if(calm)return;const I=$$('img',el);el.classList.add('still');I.forEach((x,k)=>x.classList.toggle('on',!k));$('.jk',el)?.classList.remove('on');el.offsetWidth;el.classList.remove('still');el._live=1;run(el)};
const films=(r=document)=>$$('.film',r).forEach(f=>{if(calm&&f.dataset.film==='kp'){const o=f.dataset.one;$$('img',f).forEach((x,i)=>x.classList.toggle('on',i===(o?1:3)));if(o){$('.jk',f).classList.add('on');$('.jk b',f).textContent='6/6';$$('.jk i',f).forEach(x=>x.classList.add('f'))}}io.observe(f)});

/* ---------- case study sheet ---------- */
let st,open=null,back=null,opts={},nio;
// the case studies arrive after the page has settled, or at once if someone is quick
let kit;const need=()=>kit||(kit=opts.kit?opts.kit():Promise.resolve());
function updateHead(w){
 const m=Data.metadata(w);
 document.title=m.title;
 $('link[rel="canonical"]').href=m.url;
 $('meta[name="description"]').content=m.desc;
 for(const [k,v] of Object.entries({title:m.title,description:m.desc,url:m.url,image:m.image}))$('meta[property="og:'+k+'"]').content=v;
 $('script[type="application/ld+json"]').textContent=m.json;
}
const path=id=>L+[...W,...Data.apps].find(w=>w.id===id).u+'.html';
const seen=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.bottom>40&&r.top<innerHeight-40&&r.width?e:null};
function swap(fn,a,b){if(!document.startViewTransition||calm){fn();return}if(a)a.style.viewTransitionName='shot';let n;const t=document.startViewTransition(()=>{if(a)a.style.viewTransitionName='';fn();n=b&&b();if(n)n.style.viewTransitionName='shot'});t.ready.catch(()=>{});t.finished.finally(()=>{if(n)n.style.viewTransitionName=''})}
const links=(r=document)=>$$('[data-link]',r).forEach(a=>{a.href=LINKS[a.dataset.link];if(a.dataset.link!=='mail'){a.target='_blank';a.rel='noopener'}});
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
async function study(id,el,how){if(open===id)return;const go0=el||document.activeElement;if(!opts.layout){try{await need()}catch{if(how==='load'){return}location.href=path(id);return}if(open)return}back=go0;if(!st){
 const initial=$('#reading-copy');
 const reuse=initial&&$('.cs',initial)&&document.documentElement.dataset.open===id&&location.hash!=='#landing-page';
 st=reuse?initial:document.createElement('div');
 if(!reuse)st.className='st';
 st.tabIndex=-1;st.setAttribute('role','dialog');st.setAttribute('aria-modal','true');if(!reuse)document.body.append(st);
    st.addEventListener('click',e=>{if(e.target.closest('[data-x]'))leave();const n=e.target.closest('[data-n]');if(n){e.preventDefault();snd.hush();snd.ui('open');const c=n.matches('.nxt')&&$('.t',n);swap(()=>{paint(n.dataset.n);history.replaceState({...history.state,q:n.dataset.n},'',path(n.dataset.n))},c||null,c?()=>$('.lead',st):null)}const g=e.target.closest('.pl img')||e.target.closest('.utility-study .pl button,button[data-zoom]')?.querySelector('img');if(g&&getComputedStyle(g).cursor==='zoom-in')zoom(g)})}
  const t=opts.tile&&opts.tile(id),sw=how==='load'?f=>f():swap;if(how!=='load'){snd.hush();snd.ui('open')}sw(()=>{st.classList.add('open');
    if(id==='yt'&&location.hash==='#landing-page'){
     open=id;
     AppStudy.mountViews(st,()=>paint(id));
    }else paint(id);
    document.body.classList.add('lock');const p=$('#page');if(p)p.inert=true},seen(t),()=>$('.lead',st));if(!st.inert)st.focus({preventScroll:true});if(how==='load')history.replaceState({q:id,deep:!(history.state&&history.state.q&&!history.state.deep)},'');else if(how!=='pop')history.pushState({q:id},'',path(id))}
function shut(){if(!open)return;free();const id=open;open=null;document.dispatchEvent(new Event('q-home'));updateHead();releaseStudy();snd.ui('close');const lead=seen($('.lead',st)),t=opts.tile&&opts.tile(id);swap(()=>{st.scrollTop=0;st.innerHTML='';st.classList.remove('open');document.body.classList.remove('lock');const p=$('#page');if(p)p.inert=false},lead,()=>seen(t));back&&back.focus&&back.focus({preventScroll:true});document.dispatchEvent(new Event('q-shut'))}
function leave(){if(document.documentElement.dataset.app){location.href='/#own';return}const s=history.state;if(s&&s.q&&!s.deep){history.back();return}shut();history.pushState(null,'','/')}
addEventListener('popstate',e=>{const q=e.state&&e.state.q;if(document.documentElement.dataset.app)return;if(!q)shut();else if(open&&open!==q)paint(q);else if(!open)study(q,null,'pop')});
function zoom(g){const z=document.createElement('div');z.className='zm';z.innerHTML='<img src="'+(g.dataset.src||g.currentSrc||g.src)+'" alt="">';document.body.append(z);z.offsetWidth;z.classList.add('on');const x=()=>{removeEventListener('keydown',k,true);z.classList.remove('on');setTimeout(()=>z.remove(),280)},k=e=>{if(e.key==='Escape'){e.stopPropagation();x()}};addEventListener('keydown',k,true);z.onclick=x;const r=g.getBoundingClientRect(),b=z.firstChild,q=b.getBoundingClientRect();if(g.dataset.full){const full=new Image();full.src=g.dataset.full;full.decode().then(()=>{if(z.isConnected)b.src=full.src}).catch(()=>{})}calm||b.animate([{transform:'translate('+(r.x+r.width/2-q.x-q.width/2)+'px,'+(r.y+r.height/2-q.y-q.height/2)+'px) scale('+r.width/q.width+')'},{transform:'none'}],{duration:480,easing:'cubic-bezier(.22,1,.36,1)'})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open)leave()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-study]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();study(a.dataset.study,a)});

/* ---------- helpers ---------- */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{rootMargin:'180px 0px',threshold:0});
const reveal=(r=document)=>$$('[data-r]',r).forEach(e=>ro.observe(e));
function time(){const d=new Date(Date.now()+19800000);return{h:d.getUTCHours(),m:d.getUTCMinutes(),s:d.getUTCSeconds(),t:(d.getUTCHours()%12||12)+':'+String(d.getUTCMinutes()).padStart(2,'0')+(d.getUTCHours()<12?' am':' pm')}}
const clocks=()=>$$('[data-time]').forEach(e=>e.textContent=time().t);
const soundBtn=()=>'<button class="snd" data-sound aria-pressed="'+snd.on+'" aria-label="'+(snd.on?'Turn sound off':'Turn sound on')+'"><svg viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7C2.500 7 2.500 3 4 3S5.500 11 7 11 8.500 1 10 1 11.500 12 13 12 15.500 7 17 7"/></svg></button>';
// a value that follows its target like a spring
function spring(get,k=170,c=26){let x=0,v=0,to=0,raf=0,l=0;const step=t=>{const d=Math.min(.032,(t-l)/1000||.016);l=t;for(let i=0;i<2;i++){v+=(k*(to-x)-c*v)*d/2;x+=v*d/2}if(Math.abs(to-x)<.0004&&Math.abs(v)<.0004){x=to;v=0;raf=0;get(x,0);return}get(x,v);raf=requestAnimationFrame(step)};return{set(t,now){to=t;if(now||calm){x=t;v=0;get(x,0);return}if(!raf){l=performance.now();raf=requestAnimationFrame(step)}},kick(q){v+=q;if(!raf){l=performance.now();raf=requestAnimationFrame(step)}},get x(){return x},get to(){return to}}}
function start(o={}){Object.assign(opts,o);reveal($('#page'));$$('[data-snd]').forEach(e=>e.outerHTML=soundBtn());links();clocks();setInterval(clocks,5000);prepare($('#page'));films($('#page'))}
return{$,$$,calm,fine,wait,W,L,LINKS,MAIL,snd,NOTE,film,films,fill,prepare,page,thrifty,replay,study,need,opts:x=>Object.assign(opts,x),reveal,time,spring,start,toast,copy,im,src,url,soundBtn,get open(){return open}}})();