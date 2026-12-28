/* Sound. Everything is synthesised here, nothing is sampled.
   Interface sounds are struck objects: a few damped resonances and a breath of noise, over in 4 to 12 ms.
   Instruments are modelled: a plucked string for the ukulele, stretched partials and a felt hammer for the piano. */
const Synth=(()=>{
  const R=(()=>{let s=7;return()=>((s=Math.imul(s^s>>>15,2246822507)+0x9E3779B9|0)>>>0)/4294967296})();
  // modes: [hz, level, decay ms]
  function struck(sr,ms,modes,noise=[0,1,0],attack=.12){const n=sr*ms/1000|0,o=new Float32Array(n);let lp=0,hp=0;
    for(const[f,a,d]of modes){const w=2*Math.PI*f/sr,p=R()*.6,k=Math.exp(-1000/(d*sr));let e=a;for(let i=0;i<n;i++){o[i]+=Math.sin(w*i+p)*e;e*=k}}
    const c=1-Math.exp(-2*Math.PI*noise[2]/sr),kn=Math.exp(-1000/(noise[1]*sr));let e=noise[0];for(let i=0;i<n;i++){const x=R()*2-1;lp+=c*(x-lp);hp+=.25*(lp-hp);o[i]+=(lp-hp)*e*2;e*=kn}
    const at=Math.max(2,sr*attack/1000|0);for(let i=0;i<at&&i<n;i++)o[i]*=.5-.5*Math.cos(Math.PI*i/at);
    const fo=Math.min(n,sr*.0015|0);for(let i=0;i<fo;i++)o[n-1-i]*=i/fo;return o}
  function norm(o,p){let m=0;for(const x of o)m=Math.max(m,Math.abs(x));for(let i=0;i<o.length;i++)o[i]*=p/m;return o}
  // breath of air for opening and closing: noise through a moving band, no pitch
  function air(sr,ms,f0,f1,peak){const n=sr*ms/1000|0,o=new Float32Array(n);let a=0,b=0;for(let i=0;i<n;i++){const t=i/n,f=f0*Math.pow(f1/f0,t),g=2*Math.sin(Math.PI*Math.min(f,sr/6)/sr),x=R()*2-1;const h=x-a-.9*b;b+=g*h;a+=g*b;o[i]=b*Math.pow(Math.sin(Math.PI*Math.pow(t,.6)),2)}return norm(o,peak)}
  function biq(o,sr,f,q,db){const A=Math.pow(10,db/40),w=2*Math.PI*f/sr,al=Math.sin(w)/2/q,c=Math.cos(w),a0=1+al/A;const b0=(1+al*A)/a0,b1=-2*c/a0,b2=(1-al*A)/a0,a1=b1,a2=(1-al/A)/a0;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<o.length;i++){const x=o[i],y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;o[i]=y}}
  function uke(sr,f,ms=2600){const n=sr*ms/1000|0,o=new Float32Array(n),P=sr/f-.5,N=Math.floor(P),fr=P-N,ap=(1-fr)/(1+fr),L=new Float32Array(N);
    let lp=0;for(let i=0;i<N;i++){lp+=.32*((R()*2-1)-lp);L[i]=lp}
    const pick=Math.round(N*.19),E=L.slice();for(let i=0;i<N;i++)L[i]=E[i]-E[(i-pick+N)%N]*.9;let m=0;for(const x of L)m+=x;m/=N;for(let i=0;i<N;i++)L[i]-=m;
    const loss=Math.pow(10,-3/(f*3.1));let j=0,prev=0,ax=0,ay=0;
    for(let i=0;i<n;i++){const x=L[j],av=.5*(x+prev);prev=x;const y=ap*av+ax-ap*ay;ax=av;ay=y;L[j]=y*loss;o[i]=x;j=j+1===N?0:j+1}
    biq(o,sr,290,1.6,5);biq(o,sr,560,2,4);biq(o,sr,1150,1.4,-3);biq(o,sr,3800,.7,-9);
    const at=sr*.0015|0;for(let i=0;i<at;i++)o[i]*=i/at;const tail=n*.4|0;for(let i=0;i<tail;i++)o[n-1-i]*=Math.min(1,i/tail);return norm(o,.5)}
  function piano(sr,f,ms=2800){const n=sr*ms/1000|0,o=new Float32Array(n),B=.00035*Math.pow(f/262,1.3),T=1.5*Math.pow(262/f,.55);
    for(let k=1;k<=12;k++){const fk=k*f*Math.sqrt(1+B*k*k);if(fk>9000)break;const a=Math.pow(k,-1.15)*Math.exp(-fk/1500)*(1-.75*Math.exp(-Math.pow((k-7.5)/1.1,2))),d1=T*.32/(1+.32*(k-1)),d2=T*1.7/(1+.42*(k-1));
      for(const[det,g]of[[-.00016,.5],[.00019,.5]]){const w=2*Math.PI*fk*(1+det)/sr,ph=R()*.4,k1=Math.exp(-1/(d1*sr)),k2=Math.exp(-1/(d2*sr));let e1=a*g*.72,e2=a*g*.28;for(let i=0;i<n;i++){o[i]+=Math.sin(w*i+ph)*(e1+e2);e1*=k1;e2*=k2}}}
    let lp=0,e=.05;const kn=Math.exp(-1/(.011*sr));for(let i=0;i<sr*.08;i++){lp+=.05*((R()*2-1)-lp);o[i]+=lp*e*5;e*=kn}
    const at=sr*.0028|0;for(let i=0;i<at;i++)o[i]*=.5-.5*Math.cos(Math.PI*i/at);const tail=n*.35|0;for(let i=0;i<tail;i++)o[n-1-i]*=i/tail;return norm(o,.5)}
  function room(sr,ms=620){const n=sr*ms/1000|0,o=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/n;lp+=(.5-.38*t)*((R()*2-1)-lp);o[i]=lp*Math.exp(-5.5*t)*(i<sr*.006?i/(sr*.006):1)}return norm(o,.35)}
  const UI={
    // fingertip on glass: passing over something
    hover:(sr,v)=>norm(struck(sr,7,[[1780*v,1,1],[2550*v,.42,.8],[3900*v,.16,.5]],[.35,.35,4200]),.075),
    // a small key going down, and the lighter one coming back up
    press:(sr,v)=>norm(struck(sr,14,[[1120*v,.62,2.1],[2480*v,1,1.25],[4150*v,.4,.7],[340,.36,3]],[.7,.5,5200]),.26),
    release:(sr,v)=>norm(struck(sr,9,[[2900*v,1,.95],[4600*v,.45,.6],[1500*v,.2,1]],[.4,.35,6000]),.095),
    // one notch of a dial
    detent:(sr,v)=>norm(struck(sr,6,[[2250*v,1,.75],[3300*v,.35,.5]],[.5,.25,5000]),.06),
    // a switch thrown one way, then the other
    on:(sr)=>{const a=struck(sr,16,[[1400,.8,1.7],[2700,1,1.1],[420,.4,3]],[.7,.5,5000]),b=struck(sr,14,[[2100,.8,1.4],[3700,1,.9]],[.5,.4,6000]),g=sr*.034|0,o=new Float32Array(g+b.length);o.set(a);for(let i=0;i<b.length;i++)o[g+i]+=b[i]*.75;return norm(o,.22)},
    off:(sr)=>{const a=struck(sr,14,[[2100,.8,1.4],[3500,1,.9]],[.5,.4,6000]),b=struck(sr,20,[[1150,1,2],[2300,.7,1.1],[360,.5,3.5]],[.6,.5,4200]),g=sr*.03|0,o=new Float32Array(g+b.length);o.set(a);for(let i=0;i<b.length;i++)o[g+i]+=b[i];return norm(o,.2)},
    open:(sr)=>air(sr,260,420,1500,.045),close:(sr)=>air(sr,210,1300,380,.035)};
  return{UI,uke,piano,room}})();
if(typeof document==="undefined")onmessage=e=>{const{k,fn,a}=e.data,o=fn.split('.').reduce((x,p)=>x[p],Synth)(...a);postMessage({k,o},[o.buffer])};
