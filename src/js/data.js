/* The words, the product films, and the markup made from them. Runs in the page and in the build. */
const Data=(()=>{
const MAIL='hello@priyank.design',L='/projects/',G='https://github.com/priyank1205/';
const LINKS={resume:'https://drive.google.com/file/d/0B0y_QT-8mXwgRFhmWEdUWkpKOHc/view?usp=sharing&resourcekey=0-Q4joErTGFsTqmVHZnpbYYw',linkedin:'https://www.linkedin.com/in/priyank1205/',github:'https://github.com/priyank1205/',mail:'mailto:'+MAIL};
// sizes of every image, filled in by the build
const Z=/*SIZES*/{};
const url=n=>'/assets/site/img/'+n+'.webp';
// an empty picture of the right size holds the place until the real one is needed
const hold=n=>"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='"+Z[n][0]+"' height='"+Z[n][1]+"'/%3E";
const src=n=>hold(n)+'" data-src="'+url(n);
const im=(n,c='')=>'<img src="'+src(n)+'" alt="" decoding="async" class="'+c+'">';
const now=(n,c='',a='')=>'<img src="'+url(n)+'" alt="" width="'+Z[n][0]+'" height="'+Z[n][1]+'" decoding="async"'+(a?' '+a:'')+' class="'+c+'">';
const CU='<span class="cu"><svg viewBox="0 0 20 22"><path d="M2 1.500v16.200l4.300-4 2.800 6.500 3.100-1.300-2.800-6.400h6z" fill="#111" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/></svg></span>';
// step: [image, ms, [x%, y%] to move to and act on]
const F={
 kp:{c:'ph',alt:'Khiladipro practice drill: six jumping jacks counted by the camera',jack:1},
 sedp:{c:'wn',cu:1,alt:'Opening a second map to compare in the Socio-Economic Data Portal',s:[['sedp-hover',1500,[56.2,15.6]],['sedp-select',1300,[54,46.4]],['sedp-compare',3000,[46,62]]]},
 ag:{c:'wn',cu:1,alt:'Agrimarket: isolating one price in the chart',s:[['agri-main',1700,[37.6,86.3]],['agri-legend',2600,[62,56]]]},
 mp:{c:'ph',tp:1,alt:'Mega Poker: a deposit, then a withdrawal, with every deduction shown',s:[['mp-add',1500,[85,70.4]],['mp-deposit',2600],['mp-out',1100,[50,95]],['mp-net',1900,[50,89]],['mp-done',2600]]},
 gm:{c:'ph',tick:1,alt:'Getmega: a tournament counting down, the poker table, and scratch cards',s:[['gf-lobby',4600],['gf-play',2900],['gf-cards',2900]]},
 lobby:{c:'ph',tick:1,alt:'Getmega tournament lobby, counting down to the start',s:[['gf-lobby',9e6]]},
 buyin:{c:'ph',v:1,alt:'Getmega: choosing how much to bring to the table'},
 land:{c:'wn',alt:'Khiladipro landing page',s:[['kp-land',9e6]]},
 bars:{c:'wn',alt:'Bar chart in the data portal',s:[['sedp-bars',9e6]]},eco:{c:'wn',alt:'Ecometer dashboard',s:[['eco-main',9e6]]}};
function film(id,style='',a=''){const f=F[id];let h='';if(f.jack)h=now('kp-next','on',a)+im('jack-down')+im('jack-up','cut')+im('kp-amazing')+'<span class="jk"><span class="b">'+'<i></i>'.repeat(6)+'</span><b>0/6</b></span>';else if(f.v)h='<video class="on" src="/assets/site/img/gf-buyin.mp4" muted loop playsinline preload="none"></video>';else h=f.s.map((s,i)=>i?im(s[0]):now(s[0],'on',a)).join('');
  return '<span class="film '+f.c+'" data-film="'+id+'" role="img" aria-label="'+f.alt+'"'+(style?' style="'+style+'"':'')+'><span class="fr">'+h+(f.tp?'<span class="tp"></span>':'')+(f.tick?'<b class="tk on">02:09</b>':'')+'</span>'+(f.cu?CU:'')+'</span>'}
const W=[
{id:'kp',name:'Khiladipro',year:'2024 to 2025',role:'Sole designer, team of four',kind:'Sport',title:'A workout, scored from across the room',dek:'They asked for an at-home sports olympiad. I also proposed the first session, where new players learn to be scored by a phone camera.',u:'khiladipro',color:'#7a2c17'},
{id:'sedp',name:'CEDA, Ashoka University',year:'2023 to 2024',role:'Sole designer, two developers',kind:'Public data',title:'Start with a chart, not a form',dek:'India’s socio-economic data, rebuilt so anyone curious can read it, compare it and share it.',u:'sedp-dashboard',color:'#c23a5a'},
{id:'mp',name:'Mega Poker',year:'2024',role:'Sole designer',kind:'Money',title:'What will actually reach my bank?',dek:'Deposits, transfers and withdrawals for a real-money poker app, with every deduction on screen.',u:'mega-poker',color:'#17605c'},
{id:'gm',name:'Getmega',year:'2019 to 2021',role:'Second designer, full time',kind:'Games',title:'Designing how a game begins, twice',dek:'Two years inside a real-money gaming app, while its business model changed twice.',u:'getmega',color:'#2a37b8'},
{id:'ag',name:'Ecometer and Agrimarket',year:'2022 to 2023',role:'Sole designer',kind:'Public data',title:'A price and its history, side by side',dek:'Two economic dashboards for CEDA. They led to the third.',u:'ecometer-agrimarket',color:'#a8323a'}];
W.forEach(w=>w.plat={kp:'Mobile app and web',sedp:'Web',mp:'Mobile app',gm:'Mobile app',ag:'Web'}[w.id]);
const B=[['chords','AnyChords','A song in, a playable chord chart out','Web app',G+'anychord'],['history','A History of Computers','Seven eras in 32 hands-on exhibits','Web'],['yt','YouTube Summary','Timestamps that take you to the right part','Chrome extension',G+'youtube-timestamped-summary'],['piano','Learn Piano','Listens to my Casio while I practise','Web app',G+'learn-piano'],['energy','TerraEnergy','From an energy headline to the routes it hits','Web','https://priyank1205.github.io/terraenergy/'],['etymo','Etymo','Illustrated histories of ordinary words','Web app'],['port','PortWatch','Finds what’s hogging a port','Mac app'],['tank','Think Tank','One question, several AI models, a plan first','Web app'],['orbit','Orbit','A daily gravity puzzle, five tries','Web game'],['body','The Living Body','Follow one breath to a cell','Web']].map(([id,name,line,kind,url])=>({id,name,line,kind,url}));
const JOBS=[['2021 to now','Freelance product designer','Khiladipro, CEDA, Mega Poker'],['2019 to 2021','Product designer','Getmega'],['2018 to 2019','UX designer','Medlife'],['2017','During college','Pakit'],['2014 to 2018','Bachelor of Design','IIT Guwahati']];
/* ---------- home page markup, written once by the build ---------- */
const words=(h,n=0)=>h.replace(/<br>|<em[^>]*>.*?<\/em>|[^<\s]+/g,x=>x==='<br>'?x:x.startsWith('<em')?x.replace(/>([^<]*)</,(_,t)=>'>'+t.replace(/\S+/g,w=>'<span class="wd" style="--w:'+n+++'">'+w+'</span>')+'<'):'<span class="wd" style="--w:'+n+++'">'+x+'</span>');
const card=(w,i)=>'<a class="it" data-r style="--i:'+i%2+'" data-study="'+w.id+'" href="'+L+w.u+'.html"><span class="t" data-id="'+w.id+'"><span class="o">'+film(w.id,'',i?i<2?'':'loading="lazy"':'fetchpriority="high"')+'</span></span><span class="cp"><span class="roll"><span>'+w.name+'<i class="pf">'+w.plat+'</i></span><span aria-hidden="true">'+w.title+'</span></span><span class="s">'+w.year+'</span></span></a>';
const work=()=>{const k=W.map(card);k.splice(3,0,'<div class="it" data-r style="--i:1"><div class="t" id="uk"><canvas class="gl" aria-hidden="true"></canvas><div class="o"><div id="u" class="ukw" data-mute>'+now('uke','uka','loading="lazy"')+'</div></div></div><p class="cp"><span class="roll"><span>Ukulele</span><span aria-hidden="true">Not a project. Go on, strum it</span></span><span class="s" id="cn">C</span></p></div>');return k.join('')};
const O=['history','chords','yt','piano','port','orbit','energy','body','etymo','tank'],P={history:1,etymo:1};
const arrow='<svg class="go" viewBox="0 0 9 9" aria-hidden="true"><path d="M1 8 8 1M2.5 1H8v5.5"/></svg>';
const things=()=>O.map((id,i)=>{const b=B.find(x=>x.id===id),a=b.url?'a':'div';
  return'<'+a+' class="ti" data-id="'+id+'" data-h data-r style="--i:'+(i<2?i:(i-2)%4)+'"'+(b.url?' href="'+b.url+'" target="_blank" rel="noopener"':'')+'><span class="t"><span class="o"><span class="ob ob-'+id+(P[id]?' pp':' cd0')+'">'+(id==='orbit'?'<canvas data-mid aria-hidden="true"></canvas>':now('o-'+id,'','loading="lazy"'))+'</span></span></span><span class="tc"><b>'+b.name+'<i class="pf">'+b.kind+'</i>'+(b.url?arrow:'')+'</b><span class="s">'+b.line+'</span></span></'+a+'>'}).join('');
const OG={Khiladipro:'kp',CEDA:'sedp','Mega Poker':'mp',Getmega:'gm'},org=t=>t.split(', ').map(x=>OG[x]?'<a data-study="'+OG[x]+'" href="'+L+W.find(w=>w.id===OG[x]).u+'.html">'+x+'</a>':x).join(', ');
const jobs=()=>JOBS.map(j=>'<li><span class="s">'+j[0]+'</span><span>'+j[1]+'<span class="s">, '+org(j[2])+'</span></span></li>').join('');
return{MAIL,L,LINKS,Z,url,src,im,now,F,film,W,O,words,work,things,jobs}})();
if(typeof module!=='undefined')module.exports=Data;
