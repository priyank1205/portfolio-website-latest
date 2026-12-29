const Light=(()=>{
const PAL={atlas:['#f3f0ee','#f15b32','#4a6be0','#f2c248','#b9acf2','#87d6cb'],wiz:['#f2eeff','#9b6ff7','#f788ad','#5669ef','#ffcf99','#bbdafe'],inkp:['#efefef','#8c8c8c','#c6c6c6','#5a5a5a','#e4e4e4','#d2d2d2'],cardp:['#eef1f5','#7f93ad','#b9c6d6','#5d6f88','#e6ebf1','#d3dbe5'],pen:['#f7f4e6','#ffd91f','#ffe98a','#e8a400','#fff3b8','#d9dfe8'],mi:['#e9eef8','#2b62c9','#7fb0f5','#1b3f93','#ffd08a','#c8dbfa'],dc:['#f8ecec','#e2483f','#f79a86','#8f2430','#ffc9a8','#c5d3f2'],kp:['#f8ebe3','#f0673a','#e2445a','#ffb27d','#8a2632','#ffd9b8'],sedp:['#f6ebee','#d81e55','#f7a08a','#8c1850','#ffd3c4','#c9d3f2'],mp:['#e6f2ee','#0f8272','#7fd9bf','#0d4a50','#f3e3b0','#c7efe2'],gm:['#e9ecf8','#3346d6','#8f7bf2','#26348f','#ff9a4a','#c5d6ff'],ag:['#f1eee2','#d9a024','#7f9a45','#a8323a','#f6dc95','#d6e2c4'],
uk:['#f7ece0','#e08a3c','#f3b562','#b4512b','#ffdca8','#f4c9b4'],all:['#eef0f6','#f0673a','#8f7bf2','#7fd9bf','#d81e55','#ffd9b8'],me:['#eef4f8','#5fa8dc','#f6c9a0','#3f7fb8','#fbe3c4','#f0a088'],history:['#f6f2ea','#e6c79a','#f0a65e','#cdbb9b','#fbe3bd','#e9ded0'],chords:['#f4eef4','#f08a63','#a58cf0','#5fc7a6','#f4d58a','#a9c4f4'],yt:['#f6eeee','#f0525a','#f7a3a0','#c9a0b8','#ffd3cc','#e3dcea'],piano:['#f4ecf4','#f0915a','#a05cb0','#5a4a9c','#ffc68a','#dcb8dc'],energy:['#ebf2f6','#2f7fa8','#5cc4cf','#23517c','#f6cf7c','#bfe0ec'],etymo:['#f8f4ed','#d98047','#96a66f','#1e513f','#efc89c','#e1e9ca'],port:['#f5efea','#f07a3c','#f9b48a','#a8583a','#ffd9bc','#dcd4d0'],tank:['#f0f3f7','#6199da','#85bfea','#415da5','#ffc46a','#afc5ff'],body:['#edf2f6','#4b86b4','#f08a7a','#2c5a86','#f9c9bc','#c2dcec'],
hero:['#f4f0f2','#ffb27d','#f7a08a','#8f7bf2','#ffd9b8','#c5d6ff']};
const lin=c=>[1,3,5].map(i=>Math.pow(parseInt(c.slice(i,i+2),16)/255,2.2));
const VIVID=.8,DEPTH=.55,INSIDE=.5;
const tone=p=>{const P=p.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255));return P.flatMap(c=>{const g=.3*c[0]+.59*c[1]+.11*c[2];return c.map((v,i)=>Math.pow(P[0][i]+(g+(v-g)*VIVID-P[0][i])*DEPTH,2.2))})};
const L={};for(const k in PAL)L[k]=tone(PAL[k]);
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const N=`precision highp float;uniform vec2 R;uniform float T;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
uniform vec4 P[8];uniform vec3 Q[8];
void notes(inout vec3 c,inout float al,vec2 p,float s){for(int i=0;i<8;i++){vec4 q=P[i];if(q.w<=0.)continue;vec2 d=p-q.xy;d.x+=(s-.5)*.12;d.y*=2.1;float r=.1+q.z*.62;float g=q.w*exp(-q.z*1.75)*exp(-dot(d,d)/(r*r));c=mix(c,Q[i],clamp(g,0.,.92));al=max(al,clamp(g*1.1,0.,1.));}}
`;
const F=N+`uniform vec3 C[18];uniform vec4 B[3];uniform vec4 E[3];uniform vec2 M;uniform float G;
void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;float asp=R.x/R.y;vec2 w=vec2(u.x*asp,u.y);vec3 sum=vec3(0.);float W=0.,A=0.;float st=n(vec2(w.x*.9+T*.05,w.y*11.));float fine=n(vec2(w.x*.5-T*.03,w.y*38.));
for(int k=0;k<3;k++){vec4 b=B[k];if(E[k].x<=0.)continue;vec2 p=(u-b.xy)/b.zw;float sd=E[k].y,sg=E[k].z;
float s1=n(vec2(p.x*.8+T*.06+sd,p.y*3.6+sd*3.));vec2 q=p;q.x+=(s1-.5)*.75+(st-.5)*.3+(fine-.5)*.09;q.y+=sg*.3*p.x+.15*sin(q.x*2.3+T*.33+sd);
vec2 m=(M-b.xy)/b.zw;vec2 pd=q-m;q+=G*pd*exp(-dot(pd,pd)*2.2)*-.45;
vec3 c=C[0];if(k==1)c=C[6];if(k==2)c=C[12];
for(int i=0;i<5;i++){vec2 o,z;if(i==0){o=vec2(-.42,-.04);z=vec2(.62,.32);}else if(i==1){o=vec2(.22,.24);z=vec2(.6,.28);}else if(i==2){o=vec2(.42,-.3);z=vec2(.5,.2);}else if(i==3){o=vec2(-.1,-.5);z=vec2(.7,.3);}else{o=vec2(.78,.34);z=vec2(.5,.42);}
o.x*=sg;o+=.11*vec2(sin(T*.21+float(i)*1.9+sd),cos(T*.17+float(i)*2.3+sd));vec2 d=(q-o)/z;float a=.93*exp(-dot(d,d));vec3 cc;int id=k*6+i+1;for(int j=0;j<18;j++)if(j==id)cc=C[j];c=mix(c,cc,a);}
vec2 e=abs(p+vec2((s1-.5)*.34+(st-.5)*.16,(fine-.5)*.05));float al=E[k].w>0.?1.:(1.-smoothstep(.42,1.02,e.x))*(1.-smoothstep(.3,1.,e.y));al*=E[k].x;sum+=c*al;W+=al;A=max(A,al);}
vec3 c=W>0.?sum/W:vec3(1.);A=clamp(max(A,min(W,1.)),0.,1.);notes(c,A,w,st);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy+T)-.5)*.012;gl_FragColor=vec4(c*A,A);}`;
let gl,cv,pf,par,dead=false,lost=0;
function init(){if(gl||dead)return;cv=document.createElement('canvas');cv.width=cv.height=16;gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false,depth:false,powerPreference:'low-power'});if(!gl){dead=true;return}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;dead=++lost>3});par=gl.getExtension('KHR_parallel_shader_compile');
const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const u={};pf={p,u:k=>k in u?u[k]:(u[k]=gl.getUniformLocation(p,k))};
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.clearColor(0,0,0,0)}
const ready=()=>{init();if(dead||!gl)return false;if(pf.ok)return true;if(par&&!gl.getProgramParameter(pf.p,par.COMPLETION_STATUS_KHR))return false;if(!gl.getProgramParameter(pf.p,gl.LINK_STATUS)){dead=true;return false}return pf.ok=true};
function common(o,s,w,h,t){gl.useProgram(o.p);gl.uniform2f(o.u('R'),w,h);gl.uniform1f(o.u('T'),t);const p=new Float32Array(32),q=new Float32Array(24),now=performance.now();(s.notes||[]).slice(-8).forEach((x,i)=>{p.set([x.x*w/h,x.y,(now-x.t)/1000,x.v],i*4);q.set(x.c,i*3)});gl.uniform4fv(o.u('P'),p);gl.uniform3fv(o.u('Q'),q)}
function draw(c,s,t){const w=c.width,h=c.height;if(!w||!h)return;if(cv.width<w)cv.width=w;if(cv.height<h)cv.height=h;gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
{common(pf,s,w,h,t);const C=new Float32Array(54),B=new Float32Array(12),E=new Float32Array(12);s.fields.slice(0,3).forEach((f,i)=>{C.set(f.cols||L[f.pal],i*18);B.set([f.x,f.y,f.w,f.h],i*4);E.set([(f.a==null?1:f.a)*(c._st?INSIDE:1),f.seed||0,f.sg||1,f.full?1:0],i*4)});gl.uniform3fv(pf.u('C'),C);gl.uniform4fv(pf.u('B'),B);gl.uniform4fv(pf.u('E'),E);gl.uniform2f(pf.u('M'),s.mx==null?.5:s.mx,s.my==null?.5:s.my);gl.uniform1f(pf.u('G'),s.push||0)}
gl.drawArrays(gl.TRIANGLES,0,3);const x=c._x||(c._x=c.getContext('2d'));x.clearRect(0,0,w,h);x.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);if(!c._lit){c._lit=1;c.classList.add('lit')}}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,all=new Set();let run=0,last=0;
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target._see=e.isIntersecting;if(e.isIntersecting){e.target._dirty=1;kick()}}),{rootMargin:'200px'});
const sizes=new ResizeObserver(entries=>{
for(const {target:c,contentRect:r} of entries){
if(!r.width||!r.height)continue;
const k=Math.min(c._k,Math.sqrt(128000/(r.width*r.height)));
const w=Math.max(8,Math.round(r.width*k)),h=Math.max(8,Math.round(r.height*k));
if(c.width!==w||c.height!==h){c.width=w;c.height=h;c._dirty=1;kick()}
}
});
let moving=0,gap=30,cost=0;
document.addEventListener('scroll',e=>{
if(calm||e.target!==document&&!e.target.classList?.contains('st'))return;
clearTimeout(moving);moving=setTimeout(()=>{moving=0;kick()},140);
if(e.target===document)kick();
},{passive:true,capture:true});
function loop(now){
run=requestAnimationFrame(loop);
if(now-last<gap)return;
last=now;
if(!ready()){if(dead){cancelAnimationFrame(run);run=0}return}
const locked=document.body.classList.contains('lock'),t0=performance.now();
let any=false;
for(const c of all){
if(!c._see||locked&&!c._st&&!c._dirty||c._st?.inert)continue;
if(!c._dirty&&(calm||moving&&c.id!=='sky'))continue;
c._dirty=0;
const spec=c._spec(now/1000);
if(!spec)continue;
draw(c,spec,now/1000+(c._o||0));any=true;
}
cost+=(performance.now()-t0-cost)*.1;
gap=cost>16?160:cost>9?90:cost>5?55:30;
if(!any||calm){cancelAnimationFrame(run);run=0}
}
const kick=()=>{if(!run)run=requestAnimationFrame(loop)};
document.addEventListener('q-shut',()=>requestAnimationFrame(kick));
let speck=0;
const grain=c=>{
if(!speck){speck=1;const n=document.createElement('canvas'),s=n.width=n.height=160,x=n.getContext('2d'),g=x.createImageData(s,s);
for(let i=0;i<g.data.length;i+=4){const v=Math.random()+Math.random()-1;g.data[i]=g.data[i+1]=g.data[i+2]=v>0?255:0;g.data[i+3]=Math.abs(v)*17}
x.putImageData(g,0,0);n.toBlob(b=>b&&document.documentElement.style.setProperty('--grain','url('+URL.createObjectURL(b)+')'))}
const g=document.createElement('i');g.className='gn';g.setAttribute('aria-hidden','true');c.after(g);
};
const SKY=[[0,'#0c0f1f',['#0c0f1f','#2c3277','#4a3f94','#141b40','#5f57ad','#22346a'],1],[4.8,'#17173a',['#17173a','#4b3f8f','#8a5a9a','#23265c','#c07a94','#3f4590'],.7],[5.4,'#2b2350',['#2b2350','#a05a9a','#ff9f8e','#3b358a','#ffb48a','#6a4db0'],.35],[5.65,'#f1e2e7',['#f1e6e8','#ff9f8e','#f49ac0','#a99be8','#ffd3b0','#ffc4c8'],0],[8,'#eff3f5',['#eff3f5','#9fd2f4','#ffe3ad','#c4e2f7','#fff0cc','#b6dbf6'],0],[13,'#f0f4f6',['#f0f4f6','#73bdf2','#bde2f8','#58a7ea','#fff1c6','#d4ecf9'],0],[15.3,'#f1f4f4',['#f1f4f4','#8fc6ee','#ffe9b4','#79b4e6','#fff0c4','#d9eaf2'],0],[16,'#f5f0e7',['#f5f0e7','#ffc96a','#ffe2a2','#f8a659','#cde0f1','#ffd592'],0],[18,'#f5e6da',['#f5e6da','#ff8440','#ff6568','#a06fdc','#ffbf72','#ffaa98'],0],[18.7,'#e9d3d6',['#e9d3d6','#f0607a','#ff8a5c','#7a55c4','#ffb487','#c98ad0'],0],[18.95,'#54437a',['#54437a','#cf5a90','#ff8d6c','#5f48b8','#ffb48a','#9364c8'],.12],[19.4,'#2a2146',['#2a2146','#a8489a','#ff7f6a','#41349a','#ffa884','#6a4db0'],.35],[20.6,'#10122a',['#10122a','#4a3f94','#74509f','#1a2150','#8d6bb8','#2a3d7c'],1],[24,'#0c0f1f',['#0c0f1f','#2c3277','#4a3f94','#141b40','#5f57ad','#22346a'],1]];
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function sky(h){
h=((h%24)+24)%24;const i=SKY.findIndex(x=>x[0]>h)-1,A=SKY[i],B=SKY[i+1],k=(h-A[0])/(B[0]-A[0]),z=(a,b)=>a+(b-a)*k;
const g=hex(A[1]).map((x,j)=>Math.round(z(x,hex(B[1])[j]))),p=A[2].flatMap(lin),q=B[2].flatMap(lin);
const [r1,g1,b1]=g.map(x=>(x/=255)<=.04045?x/12.92:((x+.055)/1.055)**2.4),l=.2126*r1+.7152*g1+.0722*b1,a=1.05/(l+.05),b=(l+.05)/.0585;
return{ground:'rgb('+g+')',cols:new Float32Array(p.map((x,j)=>z(x,q[j]))),stars:z(A[3],B[3]),ink:a>b?'#fff':'#171717',quiet:Math.max(a,b)<9?'90%':'66%'};
}
const stars=c=>{const d=Math.min(2,devicePixelRatio||1),w=c.width=c.clientWidth*d,h=c.height=c.clientHeight*d,x=c.getContext('2d');let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;x.fillStyle='#fff';for(let i=0;i<150;i++){x.globalAlpha=.15+r()*.75;x.beginPath();x.arc(r()*w,r()*h,(.35+r()*r())*d,0,7);x.fill()}};
return{PAL,lin,tone,L,sky,stars,grain,calm,kick,add(c,spec,k=.4){c._spec=spec;c._st=c.closest('.st');c._k=k;c._o=all.size*7;all.add(c);sizes.observe(c);io.observe(c);return c},drop(c){all.delete(c);sizes.unobserve(c);io.unobserve(c)},touch(){all.forEach(c=>c._dirty=1);kick()}}})();
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=Light.calm;
const seen=(e,f,th=.5)=>{const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){o.disconnect();f()}},{threshold:th});o.observe(e)};
const canvas=(el,spec)=>{const c=document.createElement('canvas');c.className='gl';c.setAttribute('aria-hidden','true');el.prepend(c);Light.grain(c);return Light.add(c,spec,.5)};
{const r=$('.rail'),go=()=>{r.style.setProperty('--tx',r.clientWidth-44+'px');r.classList.toggle('r')};r.onclick=go;r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};addEventListener('resize',()=>r.style.setProperty('--tx',r.clientWidth-44+'px'));calm||seen(r,()=>setTimeout(go,350))}
{const f=$('.lit'),b=$$('.pick button',f),o=$$('.ob0',f),d=$$('.dots i',f);let to=Light.L.kp,now=new Float32Array(to),l=0,w=.44;
canvas(f,()=>{const t=performance.now(),k=calm?1:1-Math.exp(-Math.min(.1,(t-l)/1000)*4);l=t;for(let i=0;i<18;i++)now[i]+=(to[i]-now[i])*k;return{fields:[{cols:now,x:.5,y:.46,w,h:.52,a:.9,seed:7,sg:1}],mx:.5,my:.5,push:0}});
const pick=k=>{to=Light.L[k];b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));o.forEach(x=>x.classList.toggle('on',x.dataset.k===k));Light.PAL[k].forEach((c,i)=>d[i].style.background=c);Light.touch()};
b.forEach(x=>x.onclick=()=>pick(x.dataset.k));pick('kp')}
{const f=$('.sky'),r=$('input',f),st=$('.str',f),b=$('b',f);let cols=null,mine=false;canvas(f,()=>cols?{fields:[{cols,x:.5,y:.98,w:.74,h:.62,a:.88,seed:3,sg:-1}],mx:.5,my:.5,push:0}:null);f.prepend(f.querySelector('.gl'));
const put=()=>{const m=+r.value,s=Light.sky(m/60),h=m/60|0;cols=s.cols;f.style.setProperty('--sky',s.ground);f.style.setProperty('--ux',s.ink);st.style.opacity=s.stars;b.textContent=(h%12||12)+':'+String(m%60).padStart(2,'0')+(h<12?' am':' pm');r.setAttribute('aria-valuetext',b.textContent);if(calm)Light.touch()};
const d=new Date(Date.now()+19800000),n=d.getUTCHours()*60+d.getUTCMinutes();r.value=n;put();new ResizeObserver(()=>Light.stars(st)).observe(st);r.oninput=()=>{mine=true;put()};
calm||seen(f,()=>{const t0=performance.now()+500,go=t=>{if(mine)return;const p=Math.max(0,Math.min(1,(t-t0)/6500)),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;r.value=(n+e*1440)%1440;put();if(p<1)requestAnimationFrame(go);else{r.value=n;put()}};requestAnimationFrame(go)})}
$$('.shs div').forEach(d=>{d.onpointerenter=()=>d.classList.add('up');d.onpointerleave=()=>d.classList.remove('up')});
{let cx,wk;const got={},ask={},SR=48000,get=(k,fn,...a)=>got[k]||(got[k]=new Promise(r=>{ask[k]=r;wk||(wk=new Worker(document.body.dataset.synth),wk.onmessage=e=>{const b=new AudioBuffer({length:e.data.o.length,sampleRate:SR,numberOfChannels:1});b.copyToChannel(e.data.o,0);ask[e.data.k](b)});wk.postMessage({k,fn,a:[SR,...a]})}));
const play=async(at,k,...a)=>{const b=await get(k,...a),s=cx.createBufferSource(),g=cx.createGain();s.buffer=b;g.gain.value=.5;s.connect(g).connect(cx.destination);s.start(cx.currentTime+at)},hz=n=>+(440*Math.pow(2,(n-69)/12)).toFixed(2);
$$('.snd2 button').forEach(b=>b.addEventListener('click',()=>{cx=cx||new AudioContext({sampleRate:SR});cx.resume();const s=b.dataset.s;if(s==='press')play(0,'press','UI.press',1);else if(s==='uke')[67,60,64,72].forEach((n,i)=>play(i*.045,'u'+n,'uke',hz(n)));else[60,64,67].forEach((n,i)=>play(i*.09,'p'+n,'piano',hz(n)))}))}
})();