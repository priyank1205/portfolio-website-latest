/* The home page. Everything below the first screen, and every case study, waits its turn. */
(()=>{const{$,$$,W,fine,calm}=Q,root=document.documentElement,rs=root.dataset;
const load=u=>new Promise((ok,no)=>{const css=u.includes('.css'),n=document.createElement(css?'link':'script');if(css){n.rel='stylesheet';n.href=u}else n.src=u;n.onload=()=>ok();n.onerror=no;document.head.append(n)});
// my own things: each one's script and styles, fetched once. The build limits the styles to that page, so they can all stay on
const kits=rs.apps?JSON.parse(rs.apps):{},got={},once={};
const app=id=>got[id]||(got[id]=kits[id]?Promise.all(kits[id].map(u=>once[u]||(once[u]=load(u).catch(e=>{delete once[u];throw e})))).catch(e=>{delete got[id];throw e}):Promise.reject());
Q.opts({app,tile:id=>$('#v [data-study='+id+'] .t,#bn [data-study='+id+'] .t'),kit:()=>Promise.all([!rs.open&&load(rs.css),load(rs.more),rs.app&&load(rs.app)])});
Q.sheetLift=(sheet,content)=>{
 const cl=x=>Math.max(0,Math.min(1,x));let last=-1;
 return (gap,height)=>{
  const k=cl(gap/140);
  if(k===last&&gap<=0)return 0;
  if(k!==last)sheet.style.clipPath=k?'inset(0 '+8*k+'px round 0 0 '+28*k+'px '+28*k+'px)':'';
  content.style.setProperty('--k',calm?1:cl(gap/(height*.5)));
  last=k;
  return cl(gap/(height*.55));
 };
};
function home(){
const tpl=$('#home-template');
if(tpl){
 const home=document.createElement('template');
 home.innerHTML=JSON.parse(tpl.textContent);
 tpl.replaceWith(home.content);
}
const v=$('#v');
$$('.t[data-id]',v).forEach(t=>{const d=/sedp|ag/.test(t.dataset.id);S.glow(t,t.dataset.id,{rest:.86,w:d?.58:.45,h:d?.62:.5})});
if(fine)$$('.it',v).forEach(i=>{const r=$('.roll',i);i.onpointerenter=()=>r.classList.add('on');i.onpointerleave=()=>r.classList.remove('on')});
const ck=()=>{const t=Q.time(),i=$$('.ck i');i[0].style.transform='rotate('+(t.h*30+t.m/2)+'deg)';i[1].style.transform='rotate('+t.m*6+'deg)'};ck();setInterval(ck,5000);
/* ukulele: every note lights the card */
{const nt=S.notes(),c=$('#uk .gl');S.uke($('#u'),{on:(x,y,a,h)=>nt.add(c,x,y,a,h),chord:n=>$('#cn').textContent=n});Light.add(c,()=>({fields:[{pal:'uk',x:.5,y:.5,w:.5,h:.52,a:.84,seed:2}],notes:nt.a}),.5)}
Things($('#bn'));
// a card about to be pressed gets everything it needs first, and one on screen has its files waiting
if(!Q.thrifty)Q.page.then(()=>{const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;near.unobserve(e.target);for(const u of [rs.css,rs.more,...kits[e.target.dataset.study]||[]])if(u&&!warm.has(u)){warm.add(u);fetch(u,{priority:'low'}).catch(()=>{})}})),warm=new Set();$$('[data-study]',$('#page')).forEach(a=>near.observe(a))});
{let tm;const cards=$$('[data-study]',$('#page')),soon=(a,ms)=>{clearTimeout(tm);tm=setTimeout(()=>Q.need(a.dataset.study).then(()=>Q.stage(a.dataset.study)).catch(()=>{}),ms)},stop=()=>clearTimeout(tm);
cards.forEach(a=>{
 ['pointerenter','pointerdown','focus'].forEach(e=>a.addEventListener(e,()=>Q.need(a.dataset.study).catch(()=>{}),{passive:true}));
 // resting on a card, or a finger that has landed and isn't scrolling, lays its page out ahead of the click
 a.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&soon(a,70));a.addEventListener('pointerleave',stop);
 a.addEventListener('pointerdown',e=>e.pointerType!=='mouse'&&soon(a,40));a.addEventListener('pointercancel',stop);
});
// on a phone, the card in the middle when scrolling stops is the one likely to be tapped
if(!fine&&!Q.thrifty){let rest;const mid=()=>{const y=innerHeight/2,a=cards.find(a=>{const r=a.getBoundingClientRect();return r.top<y&&r.bottom>y});if(a&&!Q.open)idle(()=>soon(a,0))};const later=()=>{clearTimeout(rest);rest=setTimeout(mid,350)};addEventListener('scroll',later,{passive:true});Q.page.then(later);document.addEventListener('q-shut',later)}}
S.glow($('.me'),'me',{rest:.86,w:.46,h:.5});
/* behind the sheet: the sky over Bengaluru at this minute */
let sky=null,ground='';{const fo=$('#under'),st=$('.str',fo);let was=-1,rw=0;
 const at=()=>{const t=Q.time(),m=t.h*60+t.m;if(m===was)return;was=m;const s=Light.sky(m/60);sky=s.cols;ground=s.ground;fo.style.setProperty('--sky',ground);fo.style.setProperty('--ux',s.ink);fo.style.setProperty('--um',s.quiet);st.style.opacity=s.stars;if(s.stars&&!rw){rw=st.clientWidth;Light.stars(st)}};
 at();setInterval(at,5000);new ResizeObserver(()=>{if(rw&&st.clientWidth!==rw){rw=st.clientWidth;Light.stars(st)}}).observe(fo)}
let up=0;{const sk=$('#sky'),fo=$('#under');Light.grain(sk);let mx=.5,my=.5;const sx=Q.spring(v=>mx=v,40,12),sy=Q.spring(v=>my=v,40,12);sx.set(.5,1);sy.set(.5,1);if(fine){fo.addEventListener('pointermove',e=>{const r=fo.getBoundingClientRect();sx.set((e.clientX-r.x)/r.width);sy.set((e.clientY-r.y)/r.height)});fo.addEventListener('pointerleave',()=>{sx.set(.5);sy.set(.5)})}
Light.add(sk,()=>up>0||calm?{fields:[{pal:'hero',cols:sky,x:.5+(mx-.5)*.16,y:.98+(my-.5)*.1,w:.74,h:.6*(.55+.45*up),a:.25+.6*up,seed:3,sg:-1}],mx,my,push:.8}:null,.35)}
const top=()=>scrollTo({top:0});$('[data-top]').onclick=top;$$('[data-home]').forEach(a=>a.onclick=e=>{e.preventDefault();top()});
{const h=Q.time().h;$('#hr').textContent=h>=23||h<7?'so I’m probably asleep. Email still works.':h<19?'so I’m probably at my desk.':'so I’m probably off work.'}
/* scrolling: the tabs follow, and the sheet lifts off the footer. Positions are measured when the page changes size, never while it moves */
S.melt();const ml=$('.melt'),sh=$('#sheet'),tp=$('.tp2'),tb=$$('.tabs a'),g=$('.tabs .g');const bar=$('.bar',sh);let act=tb[0],H=0,SB=0,BT=0,at=[],tk=0,off=null,stuck=null,low=false,near=null;
const glide=()=>{g.style.width=act.offsetWidth+'px';g.style.transform='translateX('+act.offsetLeft+'px)'};
const lift=Q.sheetLift(sh,tp);
const move=()=>{tk=0;const y=scrollY,gp=H-(SB-y);let c=0;at.forEach((t,i)=>{if(t-y<H*.45)c=i});if(tb[c]!==act){act.removeAttribute('aria-current');act=tb[c];act.setAttribute('aria-current','true');glide()}
 const o=gp>-40;if(o!==off){off=o;ml.classList.toggle('off',o)}
 // iPhones tint Safari's own bar from whatever sits behind the page, so the night sky waits until you're nearly there
 const nr=gp>-H;if(nr!==near){near=nr;$('#under').classList.toggle('near',nr)}
 up=lift(gp,H);const k=y>BT;if(k!==stuck){stuck=k;bar.classList.toggle('dn',k)}
 // past the end of the page, a bounce shows the sky and not the paper
 if(gp>0!==low){low=!low;root.style.background=low?ground:'';document.body.style.setProperty('background',low?ground:'','important')}};
const measure=()=>{H=innerHeight;BT=$('.hero').getBoundingClientRect().bottom+scrollY-1;{const t=$('.tabs');bar.style.setProperty('--tx',innerWidth>760?Math.max(0,(bar.clientWidth-t.offsetWidth)/2-t.offsetLeft)+'px':'0px')}SB=sh.offsetTop+sh.offsetHeight;at=tb.map(a=>{const s=$(a.getAttribute('href'));return($('.h2',s)||s).getBoundingClientRect().top+scrollY});glide();move()};
new ResizeObserver(measure).observe(sh);addEventListener('resize',measure);addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(move)},{passive:true});
document.fonts.ready.then(glide);
tb.forEach((a,i)=>a.onclick=e=>{e.preventDefault();scrollTo({top:i?at[i]-96:$('.bar').offsetTop})});
if(location.hash==='#contact')scrollTo({top:document.body.scrollHeight,behavior:'instant'});
Q.start();
Q.page.then(()=>idle(rest));
}
/* a case study address opens straight into it */
const id=rs.open;
if(!id)home();
else if(!rs.app)document.addEventListener('q-home',home,{once:true});
if(id){const h=history.state,q=location.pathname.startsWith('/projects/')&&(h&&h.q||id);if(q)Promise.resolve(Q.study(q,null,'load')).finally(()=>root.classList.remove('deep'));else root.classList.remove('deep')}
/* the rest: loaded once the page is up and quiet */
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:1500}):setTimeout(f,300);
const rest=()=>Q.need().then(()=>idle(()=>{About.hole($('#hole'));idle(()=>{About.four($('#four'));Q.reveal($('#four'))})})).catch(()=>{});
// the sound engine is slow to start, so it starts here, silent, and not on your first tap
const go=()=>idle(()=>{idle(()=>{Q.snd.ready();if(Q.snd.on)Q.snd.boot()});
 if(location.hostname==='priyank.design')setTimeout(()=>idle(()=>{window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};load('https://www.clarity.ms/tag/xypmua4aww').catch(()=>{});load('/assets/js/analytics.js?v=2').catch(()=>{})}),1500)});
document.readyState==='complete'?go():addEventListener('load',go);
})();

// Let the first page finish before enabling the versioned static asset cache.
if('serviceWorker' in navigator && location.hostname==='priyank.design'){
 Q.page.then(()=>navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'})).catch(()=>{});
}
