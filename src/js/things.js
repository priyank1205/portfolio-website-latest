/* My own things. Each project is one object, cut from its real screen, sitting in its own light. */
const Things=el=>{const{$,$$,snd,NOTE,fine}=Q,O=Data.O;
 $$('.t',el).forEach((t,i)=>S.glow(t,O[i],{rest:.72,w:i<2?.46:.5,h:i<2?.5:.46,k:.3}));
 S.orbit($('canvas[data-mid]',el));
 if(!fine)return;
 const on=(id,f)=>{const n=$('[data-id='+id+']',el);n.addEventListener('pointerenter',()=>{const t=performance.now();if(t-(n._t||0)>1400){n._t=t;f()}})};let k=0;
 on('chords',()=>S.SEQ[k++%4][1].forEach((f,i)=>snd.uke(NOTE(S.OPEN[i]+f),{g:.17,at:.05+i*.034,pan:.2})));
 on('piano',()=>[64,67,72].forEach((n,i)=>snd.key(NOTE(n),{g:.13,at:.05+i*.11,pan:-.1})))};
