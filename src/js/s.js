/* The pieces all three pages share: a ukulele, a small gravity toy, and colour for each note. */
const S=(()=>{const{$,$$,snd,NOTE,calm,fine}=Q;
const HUE=['#f0673a','#f7a08a','#ffb27d','#f6c65a','#c9d36a','#7fd9bf','#58b7d8','#5b7cf0','#8f7bf2','#c77be0','#e2559a','#e2445a'].map(Light.lin);
const hue=n=>HUE[((n%12)+12)%12];
/* ---------- ukulele ---------- */
const OPEN=[67,60,64,69],SEQ=[['C',[0,0,0,3]],['Am',[2,0,0,0]],['F',[2,0,1,0]],['G',[0,2,3,2]]],Y=[236,252,268,284],X0=184,X1=1010;
function uke(el,o={}){el.classList.add('ukw');el.setAttribute('data-mute','');el.insertAdjacentHTML('beforeend','<svg class="uks" viewBox="0 -150 1200 820" role="img" aria-label="A ukulele. Sweep across the strings, or tap to strum it."><g transform="rotate(-22 600 260)">'+Y.map((y,i)=>'<path class="ush" stroke-width="'+[2,2.9,2.4,1.7][i]+'"/>').join('')+Y.map((y,i)=>'<path class="usg" stroke-width="'+[1.9,2.8,2.3,1.6][i]+'"/>').join('')+'</g></svg>');
 const sv=$('.uks g',el),sg=$$('.usg',el),sh=$$('.ush',el),st=Y.map(y=>({y,x:830,a:0,t:0,m:0}));let c=0,hit=new Set(),pv=null,raf=0;
 const d=(s,k)=>'M'+X0+' '+(s.y+k)+'Q'+s.x+' '+(s.y+k+s.a*2)+' '+X1+' '+(s.y+k),dr=()=>st.forEach((s,i)=>{sg[i].setAttribute('d',d(s,0));sh[i].setAttribute('d',d(s,5))});dr();
 const loop=n=>{let b=0;st.forEach((s,i)=>{if(!s.t)return;const t=(n-s.t)/1000,e=Math.exp(-t*2.8);if(e<.01){s.t=0;s.a=0}else{s.a=s.m*e*Math.cos(t*(108+i*9));b=1}});dr();raf=b?requestAnimationFrame(loop):0};
 const loc=(x,y)=>{const p=new DOMPoint(x,y).matrixTransform(sv.getScreenCTM().inverse());return{x:p.x,y:p.y,t:performance.now()}},scr=(x,y)=>new DOMPoint(x,y).matrixTransform(sv.getScreenCTM());
 const pl=(i,x,v,quiet)=>{const n=OPEN[i]+SEQ[c][1][i];if(!quiet)snd.uke(NOTE(n),{g:.3+v*.42,pan:.1});if(!calm){st[i].x=x;st[i].m=2.2+v*5;st[i].t=performance.now();raf=raf||requestAnimationFrame(loop)}const q=scr(x+[-150,70,-70,150][i],260+[-205,-165,165,205][i]);o.on&&o.on(q.x,q.y,.45+v*.5,hue(n));if(quiet)return;hit.add(i);if(hit.size===4){hit.clear();o.strum&&o.strum();setTimeout(()=>{c=(c+1)%4;o.chord&&o.chord(SEQ[c][0])},190)}};
 el.addEventListener('pointermove',e=>{const q=loc(e.clientX,e.clientY);if(pv&&q.x>X0&&q.x<X1){const v=Math.min(1,Math.abs(q.y-pv.y)/Math.max(6,q.t-pv.t)/2.2);(q.y>pv.y?[0,1,2,3]:[3,2,1,0]).forEach(i=>{if((pv.y-Y[i])*(q.y-Y[i])<0)pl(i,q.x,v)})}pv=q});el.addEventListener('pointerleave',()=>pv=null);
 let dn=null;el.addEventListener('pointerdown',e=>{pv=loc(e.clientX,e.clientY);dn={x:e.clientX,y:e.clientY}});el.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<7){hit.clear();setTimeout(()=>strum(),25)}dn=null});
 const strum=quiet=>[0,1,2,3].forEach(i=>setTimeout(()=>pl(i,860,.4,quiet),i*(quiet?70:36)));
 new IntersectionObserver(([e],ob)=>{if(!e.isIntersecting)return;snd.warm([...new Set(SEQ.flatMap(s=>s[1].map((f,i)=>NOTE(OPEN[i]+f))))],'uke');if(!el._hi&&!calm){el._hi=1;setTimeout(()=>strum(true),500)}},{threshold:.45}).observe(el);
 return{strum:()=>strum(),set(n){c=SEQ.findIndex(s=>s[0]===n);hit.clear()},chords:SEQ.map(s=>s[0])}}
// a tiny gravity toy: two planets hold a comet that speeds up as it falls
function orbit(c){const x=c.getContext('2d');let w,h,see=0,raf=0,tr=[],p,v,k;const fit=()=>{const r=c.getBoundingClientRect();k=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;c.width=w*k;c.height=h*k;p={x:.5,y:0};v={x:0,y:1.02};tr=[]};
 const step=()=>{for(let i=0;i<4;i++){const r=Math.hypot(p.x,p.y),g=-.6/(r*r*r);v.x+=g*p.x*.004;v.y+=g*p.y*.004;p.x+=v.x*.004;p.y+=v.y*.004}tr.push([p.x,p.y]);if(tr.length>150)tr.shift()};
 const mid=c.hasAttribute('data-mid');const dr=t=>{const cx=w*(mid?.5:.56),cy=h*(mid?.5:.62),R=Math.min(w,h)*(mid?.44:.62);x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);x.lineWidth=1;[.36,.62,.92].forEach((r,i)=>{x.strokeStyle='rgba(150,175,230,'+(.2-.04*i)+')';x.beginPath();x.arc(cx,cy,R*r,0,7);x.stroke()});
  const gl=x.createRadialGradient(cx,cy,0,cx,cy,22);gl.addColorStop(0,'#fff3d6');gl.addColorStop(.18,'#ffc36b');gl.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=gl;x.beginPath();x.arc(cx,cy,22,0,7);x.fill();
  [[.36,.0005,2.6,'#d8c9b4',1],[.62,.00028,3.6,'#e07b52',3.4]].forEach(q=>{const a=t*q[1]+q[4];x.fillStyle=q[3];x.beginPath();x.arc(cx+Math.cos(a)*R*q[0],cy+Math.sin(a)*R*q[0],q[2],0,7);x.fill()});
  for(let i=1;i<tr.length;i++){x.strokeStyle='rgba(103,232,205,'+Math.pow(i/tr.length,2)*.9+')';x.lineWidth=1.6;x.beginPath();x.moveTo(cx+tr[i-1][0]*R,cy+tr[i-1][1]*R);x.lineTo(cx+tr[i][0]*R,cy+tr[i][1]*R);x.stroke()}x.fillStyle='#dffcf4';x.beginPath();x.arc(cx+p.x*R,cy+p.y*R,2.6,0,7);x.fill()};
 const loop=t=>{if(!Q.open){step();dr(t)}raf=see&&!calm?requestAnimationFrame(loop):0};new IntersectionObserver(([e])=>{see=e.isIntersecting;if(see){if(!w)fit();if(!raf){if(calm)for(let i=0;i<140;i++)step();raf=requestAnimationFrame(loop)}}}).observe(c);addEventListener('resize',()=>{if(w)fit()})}
/* notes become light: where they were played, in their own colour */
const notes=()=>{const a=[];return{a,add(el,x,y,v,c){const r=el.getBoundingClientRect();a.push({x:(x-r.x)/r.width,y:(y-r.y)/r.height,t:performance.now(),v:Math.min(1,v*1.25),c});if(a.length>8)a.shift();Light.kick()}}};
const melt=()=>{const m=document.createElement('div');m.className='melt';m.setAttribute('aria-hidden','true');m.innerHTML='<i></i><i></i><i></i><i></i>';$('#page').append(m)};
/* light behind a product: a soft pool that drifts, and never reacts to the pointer */
const SD={kp:[1,1],sedp:[4,-1],mp:[7,1],gm:[11,-1],ag:[15,1]};
function glow(el,id,{rest=.8,w=.44,h=.5,k=.5,x=.5,y=.5}={}){const c=document.createElement('canvas');c.className='gl';c.setAttribute('aria-hidden','true');el.prepend(c);const[seed,sg]=SD[id]||[id.length*3+id.charCodeAt(0)%7,id.charCodeAt(1)%2?1:-1];
 Light.add(c,()=>({fields:[{pal:id,x,y,w,h,a:rest,seed,sg}],mx:.5,my:.5,push:0}),k);return c}
let lead;document.addEventListener('q-paint',e=>{if(lead)Light.drop(lead);const p=$('.pl.lead');lead=glow(p,e.detail,{rest:.95,w:.52,h:.6})});document.addEventListener('q-shut',()=>{if(lead)Light.drop(lead);lead=null});
return{glow,uke,orbit,SEQ,OPEN,notes,hue,melt}})();
