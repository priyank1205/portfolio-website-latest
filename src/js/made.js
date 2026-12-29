/* How this site is made: the real light, springs, shadows and sounds, out where you can touch them. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=Light.calm;
const seen=(e,f,th=.5)=>{const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){o.disconnect();f()}},{threshold:th});o.observe(e)};
const canvas=(el,spec)=>{const c=document.createElement('canvas');c.className='gl';c.setAttribute('aria-hidden','true');el.prepend(c);Light.grain(c);return Light.add(c,spec,.5)};
/* springs */
{const r=$('.rail'),go=()=>{r.style.setProperty('--tx',r.clientWidth-44+'px');r.classList.toggle('r')};r.onclick=go;r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};addEventListener('resize',()=>r.style.setProperty('--tx',r.clientWidth-44+'px'));calm||seen(r,()=>setTimeout(go,350))}
/* light */
{const f=$('.lit'),b=$$('.pick button',f),o=$$('.ob0',f),d=$$('.dots i',f);let to=Light.L.kp,now=new Float32Array(to),l=0,w=.44;
 canvas(f,()=>{const t=performance.now(),k=calm?1:1-Math.exp(-Math.min(.1,(t-l)/1000)*4);l=t;for(let i=0;i<18;i++)now[i]+=(to[i]-now[i])*k;return{fields:[{cols:now,x:.5,y:.46,w,h:.52,a:.9,seed:7,sg:1}],mx:.5,my:.5,push:0}});
 const pick=k=>{to=Light.L[k];b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));o.forEach(x=>x.classList.toggle('on',x.dataset.k===k));Light.PAL[k].forEach((c,i)=>d[i].style.background=c);Light.touch()};
 b.forEach(x=>x.onclick=()=>pick(x.dataset.k));pick('kp')}
/* sky: starts at this minute in Bengaluru, and runs through one day the first time you see it */
{const f=$('.sky'),r=$('input',f),st=$('.str',f),b=$('b',f);let cols=null,mine=false;canvas(f,()=>cols?{fields:[{cols,x:.5,y:.98,w:.74,h:.62,a:.88,seed:3,sg:-1}],mx:.5,my:.5,push:0}:null);f.prepend(f.querySelector('.gl'));
 const put=()=>{const m=+r.value,s=Light.sky(m/60),h=m/60|0;cols=s.cols;f.style.setProperty('--sky',s.ground);f.style.setProperty('--ux',s.ink);st.style.opacity=s.stars;b.textContent=(h%12||12)+':'+String(m%60).padStart(2,'0')+(h<12?' am':' pm');r.setAttribute('aria-valuetext',b.textContent);if(calm)Light.touch()};
 const d=new Date(Date.now()+19800000),n=d.getUTCHours()*60+d.getUTCMinutes();r.value=n;put();new ResizeObserver(()=>Light.stars(st)).observe(st);r.oninput=()=>{mine=true;put()};
 calm||seen(f,()=>{const t0=performance.now()+500,go=t=>{if(mine)return;const p=Math.max(0,Math.min(1,(t-t0)/6500)),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;r.value=(n+e*1440)%1440;put();if(p<1)requestAnimationFrame(go);else{r.value=n;put()}};requestAnimationFrame(go)})}
/* shadows */
$$('.shs div').forEach(d=>{d.onpointerenter=()=>d.classList.add('up');d.onpointerleave=()=>d.classList.remove('up')});
/* sounds: made in a worker the first time one is pressed */
{let cx,wk;const got={},ask={},SR=48000,get=(k,fn,...a)=>got[k]||(got[k]=new Promise(r=>{ask[k]=r;wk||(wk=new Worker(document.body.dataset.synth),wk.onmessage=e=>{const b=new AudioBuffer({length:e.data.o.length,sampleRate:SR,numberOfChannels:1});b.copyToChannel(e.data.o,0);ask[e.data.k](b)});wk.postMessage({k,fn,a:[SR,...a]})}));
 const play=async(at,k,...a)=>{const b=await get(k,...a),s=cx.createBufferSource(),g=cx.createGain();s.buffer=b;g.gain.value=.5;s.connect(g).connect(cx.destination);s.start(cx.currentTime+at)},hz=n=>+(440*Math.pow(2,(n-69)/12)).toFixed(2);
 $$('.snd2 button').forEach(b=>b.addEventListener('click',()=>{cx=cx||new AudioContext({sampleRate:SR});cx.resume();const s=b.dataset.s;if(s==='press')play(0,'press','UI.press',1);else if(s==='uke')[67,60,64,72].forEach((n,i)=>play(i*.045,'u'+n,'uke',hz(n)));else[60,64,67].forEach((n,i)=>play(i*.09,'p'+n,'piano',hz(n)))}))}
})();
