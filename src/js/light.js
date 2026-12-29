/* Light. One small shader paints soft, dragged colour; every canvas on the page borrows it.
   Fields are clouds of a product's own five colours. Pulses are notes. */
const Light=(()=>{
const PAL={atlas:['#f3f0ee','#f15b32','#4a6be0','#f2c248','#b9acf2','#87d6cb'],wiz:['#f2eeff','#9b6ff7','#f788ad','#5669ef','#ffcf99','#bbdafe'],inkp:['#efefef','#8c8c8c','#c6c6c6','#5a5a5a','#e4e4e4','#d2d2d2'],cardp:['#eef1f5','#7f93ad','#b9c6d6','#5d6f88','#e6ebf1','#d3dbe5'],pen:['#f7f4e6','#ffd91f','#ffe98a','#e8a400','#fff3b8','#d9dfe8'],mi:['#e9eef8','#2b62c9','#7fb0f5','#1b3f93','#ffd08a','#c8dbfa'],dc:['#f8ecec','#e2483f','#f79a86','#8f2430','#ffc9a8','#c5d3f2'],kp:['#f8ebe3','#f0673a','#e2445a','#ffb27d','#8a2632','#ffd9b8'],sedp:['#f6ebee','#d81e55','#f7a08a','#8c1850','#ffd3c4','#c9d3f2'],mp:['#e6f2ee','#0f8272','#7fd9bf','#0d4a50','#f3e3b0','#c7efe2'],gm:['#e9ecf8','#3346d6','#8f7bf2','#26348f','#ff9a4a','#c5d6ff'],ag:['#f1eee2','#d9a024','#7f9a45','#a8323a','#f6dc95','#d6e2c4'],
 uk:['#f7ece0','#e08a3c','#f3b562','#b4512b','#ffdca8','#f4c9b4'],all:['#eef0f6','#f0673a','#8f7bf2','#7fd9bf','#d81e55','#ffd9b8'],me:['#eef4f8','#5fa8dc','#f6c9a0','#3f7fb8','#fbe3c4','#f0a088'],history:['#f6f2ea','#e6c79a','#f0a65e','#cdbb9b','#fbe3bd','#e9ded0'],chords:['#f4eef4','#f08a63','#a58cf0','#5fc7a6','#f4d58a','#a9c4f4'],yt:['#f6eeee','#f0525a','#f7a3a0','#c9a0b8','#ffd3cc','#e3dcea'],piano:['#f4ecf4','#f0915a','#a05cb0','#5a4a9c','#ffc68a','#dcb8dc'],energy:['#ebf2f6','#2f7fa8','#5cc4cf','#23517c','#f6cf7c','#bfe0ec'],etymo:['#f8f4ed','#d98047','#96a66f','#1e513f','#efc89c','#e1e9ca'],port:['#f5efea','#f07a3c','#f9b48a','#a8583a','#ffd9bc','#dcd4d0'],tank:['#f0f3f7','#6199da','#85bfea','#415da5','#ffc46a','#afc5ff'],body:['#edf2f6','#4b86b4','#f08a7a','#2c5a86','#f9c9bc','#c2dcec'],
 hero:['#f4f0f2','#ffb27d','#f7a08a','#8f7bf2','#ffd9b8','#c5d6ff']};
const lin=c=>[1,3,5].map(i=>Math.pow(parseInt(c.slice(i,i+2),16)/255,2.2));
const L={};for(const k in PAL)L[k]=PAL[k].flatMap(lin);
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
// the shader builds in the background; the page carries on until it is done
const ready=()=>{init();if(dead||!gl)return false;if(pf.ok)return true;if(par&&!gl.getProgramParameter(pf.p,par.COMPLETION_STATUS_KHR))return false;if(!gl.getProgramParameter(pf.p,gl.LINK_STATUS)){dead=true;return false}return pf.ok=true};
function common(o,s,w,h,t){gl.useProgram(o.p);gl.uniform2f(o.u('R'),w,h);gl.uniform1f(o.u('T'),t);const p=new Float32Array(32),q=new Float32Array(24),now=performance.now();(s.notes||[]).slice(-8).forEach((x,i)=>{p.set([x.x*w/h,x.y,(now-x.t)/1000,x.v],i*4);q.set(x.c,i*3)});gl.uniform4fv(o.u('P'),p);gl.uniform3fv(o.u('Q'),q)}
/* spec: {fields:[{pal,x,y,w,h,a,seed,sg,full}],mx,my,push,notes}; all positions 0 to 1 of the canvas */
function draw(c,s,t){const w=c.width,h=c.height;if(!w||!h)return;if(cv.width<w)cv.width=w;if(cv.height<h)cv.height=h;gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
 {common(pf,s,w,h,t);const C=new Float32Array(54),B=new Float32Array(12),E=new Float32Array(12);s.fields.slice(0,3).forEach((f,i)=>{C.set(L[f.pal],i*18);B.set([f.x,f.y,f.w,f.h],i*4);E.set([f.a==null?1:f.a,f.seed||0,f.sg||1,f.full?1:0],i*4)});gl.uniform3fv(pf.u('C'),C);gl.uniform4fv(pf.u('B'),B);gl.uniform4fv(pf.u('E'),E);gl.uniform2f(pf.u('M'),s.mx==null?.5:s.mx,s.my==null?.5:s.my);gl.uniform1f(pf.u('G'),s.push||0)}
 gl.drawArrays(gl.TRIANGLES,0,3);const x=c._x||(c._x=c.getContext('2d'));x.clearRect(0,0,w,h);x.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);if(!c._lit){c._lit=1;c.classList.add('lit')}}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,all=new Set();let run=0,last=0;
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target._see=e.isIntersecting;if(e.isIntersecting){e.target._dirty=1;kick()}}),{rootMargin:'200px'});
// These are soft backgrounds. Limit the fill cost independently of screen density.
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
  if(!c._see||locked&&!c._st||c._st?.inert)continue;
  // Paint newly visible artwork once during a scroll. Only the footer tracks scroll progress.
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
return{PAL,lin,calm,kick,add(c,spec,k=.4){c._spec=spec;c._st=c.closest('.st');c._k=k;c._o=all.size*7;all.add(c);sizes.observe(c);io.observe(c);return c},drop(c){all.delete(c);sizes.unobserve(c);io.unobserve(c)},touch(){all.forEach(c=>c._dirty=1);kick()}}})();
