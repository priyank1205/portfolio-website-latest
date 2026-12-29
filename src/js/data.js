/* The words, the product films, and the markup made from them. Runs in the page and in the build. */
const Data=(()=>{
const MAIL='hello@priyank.design',L='/projects/',G='https://github.com/priyank1205/';
const LINKS={resume:'/resume.html',linkedin:'https://www.linkedin.com/in/priyank1205/',github:'https://github.com/priyank1205/',mail:'mailto:'+MAIL};
// sizes of every image, filled in by the build
const Z=/*SIZES*/{};
const url=n=>'/assets/site/img/'+n+'.webp?v='+Z[n][2];
// a tiny blurred copy holds the place until the real picture is needed; without one, an empty picture of the right size
const TINY=/*TINY*/{};
const hold=n=>{const w=Z[n][0],h=Z[n][1],b=w/24;return"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='"+w+"' height='"+h+"'"+(TINY[n]?"%3E%3Cfilter id='b' x='0' y='0' width='1' height='1'%3E%3CfeGaussianBlur stdDeviation='"+b.toFixed(0)+"' edgeMode='duplicate'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' intercept='1'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Cimage filter='url(%23b)' width='"+w+"' height='"+h+"' preserveAspectRatio='none' href='data:image/webp;base64,"+TINY[n]+"'/%3E%3C/svg%3E":"'/%3E")};
const src=n=>hold(n)+'" data-src="'+url(n);
const im=(n,c='')=>'<img src="'+src(n)+'" alt="" decoding="async" class="'+c+'">';
const now=(n,c='',a='')=>'<img src="'+url(n)+'" alt="" width="'+Z[n][0]+'" height="'+Z[n][1]+'" decoding="async"'+(a?' '+a:'')+(TINY[n]?' style="background:url(&quot;'+hold(n)+'&quot;) 0 0/100% 100%"':'')+' class="'+c+'">';
const CU='<span class="cu"><svg viewBox="0 0 20 22"><path d="M2 1.500v16.200l4.300-4 2.800 6.500 3.100-1.300-2.800-6.400h6z" fill="#111" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/></svg></span>';
// step: [image, ms, [x%, y%] to move to and act on, how it arrives: sheet or push, as in the app]
const F={
 kp:{c:'ph',alt:'Khiladipro practice drill: six jumping jacks counted by the camera',jack:1},
 sedp:{c:'wn',cu:1,alt:'Opening a second map to compare in the Socio-Economic Data Portal',s:[['sedp-hover',1500,[56.2,15.6]],['sedp-select',1300,[54,46.4]],['sedp-compare',3000,[46,62]]]},
 ag:{c:'wn',cu:1,alt:'Agrimarket: isolating one price in the chart',s:[['agri-main',1700,[37.6,86.3]],['agri-legend',2600,[62,56]]]},
 mp:{c:'ph',tp:1,alt:'Mega Poker: a deposit, then a withdrawal, with every deduction shown',s:[['mp-add',1500,[85,70.4]],['mp-deposit',2600,[50,92.6],'sheet'],['mp-out',1500,[50,92.6],'push'],['mp-net',2100,[50,94.7],'push'],['mp-done',2600,0,'push']]},
 gm:{c:'ph',tick:1,alt:'Getmega: a tournament counting down, the poker table, and scratch cards',s:[['gf-lobby',4600],['gf-play',2900,0,'push'],['gf-cards',2900,0,'push']]},
 lobby:{c:'ph',tick:1,alt:'Getmega tournament lobby, counting down to the start',s:[['gf-lobby',9e6]]},
 buyin:{c:'ph',v:1,alt:'Getmega: choosing how much to bring to the table'},
 land:{c:'wn',alt:'Khiladipro landing page',s:[['kp-land',9e6]]},
 bars:{c:'wn',alt:'Bar chart in the data portal',s:[['sedp-bars',9e6]]},eco:{c:'wn',alt:'Ecometer dashboard',s:[['eco-main',9e6]]}};
function film(id,style='',a=''){const f=F[id];let h='';if(f.jack)h=now('kp-next','on',a)+im('jack-down')+im('jack-up','cut')+im('kp-amazing')+'<span class="jk"><span class="b">'+'<i></i>'.repeat(6)+'</span><b>0/6</b></span>';else if(f.v)h='<video class="on" src="/assets/site/img/gf-buyin.mp4" muted loop playsinline preload="none"></video>';else h=f.s.map((s,i)=>i?im(s[0]):now(s[0],'on',a)).join('')+(f.tp?now(f.s[0][0],'on stt',a):'')+(f.s.some(s=>s[3])?'<i class="dm"></i><i class="dm d2"></i>':'');
  return '<span class="film '+f.c+(f.s&&f.s.some(s=>s[3])?' mv':'')+'" data-film="'+id+'" role="img" aria-label="'+f.alt+'"'+(style?' style="'+style+'"':'')+'><span class="fr">'+h+(f.tp?'<span class="tp"></span>':'')+(f.tick?'<b class="tk on">02:09</b>':'')+'</span>'+(f.cu?CU:'')+'</span>'}
const W=[
{id:'kp',name:'Khiladipro',year:'2024 to 2025',role:'Sole designer',kind:'Sport',title:'A workout, scored from across the room',dek:'They asked for an at-home sports olympiad. I also proposed the first session, where new players learn to be scored by a phone camera.',u:'khiladipro',color:'#7a2c17'},
{id:'sedp',name:'CEDA, Ashoka University',year:'2023 to 2024',role:'Sole designer',kind:'Public data',title:'Start with a chart',dek:'India’s socio-economic data, rebuilt so anyone curious can read it, compare it and share it.',u:'sedp-dashboard',color:'#c23a5a'},
{id:'mp',name:'Mega Poker',year:'2024',role:'Sole designer',kind:'Money',title:'What will actually reach my bank?',dek:'Deposits, transfers and withdrawals for a real-money poker app, with every deduction on screen.',u:'mega-poker',color:'#17605c'},
{id:'gm',name:'Getmega',year:'2019 to 2021',role:'Second designer, full time',kind:'Games',title:'Designing how a game begins, twice',dek:'Two years inside a real-money gaming app, while its business model changed twice.',u:'getmega',color:'#2a37b8'},
{id:'ag',name:'Ecometer and Agrimarket',year:'2022 to 2023',role:'Sole designer',kind:'Public data',title:'A price and its history, side by side',dek:'Two economic dashboards for CEDA. They led to the third.',u:'ecometer-agrimarket',color:'#a8323a'}];
W.forEach(w=>w.plat={kp:'Mobile app and web',sedp:'Web',mp:'Mobile app',gm:'Mobile app',ag:'Web'}[w.id]);
// The order here also determines Next within the personal projects.
const apps=[
 ['yt','youtube-summary','YouTube Summary','Chrome extension','Read the video before you watch it','A table of contents made from YouTube captions. Jump straight to a moment in the video.'],
 ['atlas','first-principles','The Atlases','Web app','Eleven fields, rebuilt from first principles','Explore how ideas build on each other across eleven fields, one map at a time.'],
 ['chords','anychords','AnyChords','Web app','Paste a song, then play along','A chord chart that follows a song for ukulele, guitar or piano.'],
 ['piano','learn-piano','Learn Piano','Web app','From middle C to a recital','Learn Piano is a tutor I built for my Casio. Play the keys, explore nine stages and try a lesson from Für Elise.'],
 ['port','portwatch','PortWatch','Mac app','Finds what’s hogging a port','Find the project behind a local port conflict from the Mac menu bar.'],
 ['wiz','wizbar','WizBar','Mac app','Controls WiZ lights from the menu bar','Adjust the brightness and colour of WiZ bulbs over local Wi-Fi.'],
 ['tank','think-tank','Think Tank','Web app','An answer you can play with','Think Tank brings AI models together to examine a question. Explore a recorded investigation into upside-down flight.'],
 ['body','the-living-body','The Living Body','Web app','Follow one breath to a cell','Explore The Living Body, a 3D anatomy atlas that follows a breath from the lungs to a cell and shows how the body responds to a walk.'],
 ['etymo','etymo','Etymo','Web app','How sugar got its name','Etymo is an illustrated dictionary. Follow a word across languages, see what changed at each step and find the sources behind it.']
].map(([id,u,name,kind,title,dek])=>({id,u,name,kind,title,line:title,dek,art:Z['fit-app-'+id]?'fit-app-'+id:'app-'+id}));
const B=[...apps,
 {id:'history',name:'A History of Computers',line:'Seven eras in 32 hands-on exhibits',kind:'Web',url:'https://priyank1205.github.io/a-history-of-computers/'},
 {id:'energy',name:'TerraEnergy',line:'From an energy headline to the routes it hits',kind:'Web',url:'https://priyank1205.github.io/terraenergy/'}];
const JOBS=[['2021 to now','Freelance product designer','Khiladipro, CEDA, Mega Poker'],['2019 to 2021','Product designer','Getmega'],['2018 to 2019','UX designer','Medlife'],['2017','During college','Pakit'],['2014 to 2018','Bachelor of Design','IIT Guwahati']];
/* ---------- home page markup, written once by the build ---------- */
const words=(h,n=0)=>h.replace(/<[^>]+>|[^<\s]+/g,x=>x[0]==='<'?x:'<span class="wd" style="--w:'+n+++'">'+x+'</span>');
// what fans out behind the headline: the work, then the tools
const fan=()=>{const at=(h,x,y,r,i,w='')=>h.replace('class="','style="--x:'+x+';--y:'+y+';--r:'+r+'deg;--i:'+i+';z-index:'+(9-i)+(w?';--fw:'+w:'')+'" class="x '),pic=(n,c)=>'<span class="'+c+'"><span class="fr">'+im(n,'on').replace('<img','<img fetchpriority="low"')+'</span></span>';
 return'<div class="fans" aria-hidden="true"><div class="fn">'+at(pic('mp-add','film ph'),0,30,0,0)+at(pic('gf-lobby','film ph'),-98,40,-8,1)+at(pic('jack-up','film ph'),98,40,8,2)+at(pic('sedp-compare','film wn'),0,-88,0,3,300)+'</div><div class="fn">'+at(pic('thumb-atlas','ob3'),0,72,0,0,246)+at(pic('thumb-piano','ob3'),-106,-46,-9,1,132)+at(pic('thumb-etymo','ob3'),4,-78,3,2,122)+at(pic('thumb-body','ob3'),110,-42,10,3,122)+'</div></div>'};
// Choose the smaller artwork only when it provides enough physical pixels.
const thumb=(n,id,sizes)=>now(n,'','loading="lazy"'+(Z['thumb-'+id]?' srcset="'+url('thumb-'+id)+' '+Z['thumb-'+id][0]+'w, '+url(n)+' '+Z[n][0]+'w" sizes="'+sizes+'"':''));
const card=(w,i)=>'<a class="it"'+(i>1?' data-r':'')+' style="--i:'+i%2+'" data-study="'+w.id+'" href="'+L+w.u+'.html"><span class="t" data-id="'+w.id+'"><span class="o">'+film(w.id,'',i===1?'srcset="'+url('thumb-sedp')+' 860w, '+url('sedp-hover')+' 1500w" sizes="(max-width:760px) 88vw, min(40vw, 425px)"':i?'loading="lazy"':'fetchpriority="high"')+'</span></span><span class="cp"><span class="roll"><span>'+w.name+'<i class="pf">'+w.plat+'</i></span><span>'+w.title+'</span></span><span class="s">'+w.year+'</span></span></a>';
const work=()=>{const k=W.map(card);k.splice(3,0,'<div class="it" data-r style="--i:1"><div class="t" id="uk"><canvas class="gl" aria-hidden="true"></canvas><div class="o"><div id="u" class="ukw" data-mute>'+thumb('uke','uke','(max-width:760px) 100vw, min(55vw, 610px)').replace('class=""','class="uka"')+'</div></div></div><p class="cp"><span class="roll"><span>Ukulele</span><span>Not a project. Go on, strum it</span></span><span class="s" id="cn">C</span></p></div>');return k.join('')};
const O=B.map(b=>b.id),P={history:1};
const arrow='<svg class="go" viewBox="0 0 9 9" aria-hidden="true"><path d="M1 8 8 1M2.5 1H8v5.5"/></svg>';
const things=()=>B.map((b,i)=>{const id=b.id,a=b.u||b.url?'a':'div';
  return'<'+a+' class="ti" data-id="'+id+'" data-h data-r style="--i:'+(i<2?i:(i-2)%3)+'"'+(b.u?' href="'+L+b.u+'.html"':b.url?' href="'+b.url+'" target="_blank" rel="noopener"':'')+'><span class="t"><span class="o"><span class="ob ob-'+id+(P[id]?' pp':' cd0')+'">'+thumb(b.art||'o-'+id,id,i<2?'(max-width:760px) calc(100vw - 36px), min(50vw, 530px)':id==='tank'?'(max-width:1020px) 44vw, 280px':'(max-width:760px) 38vw, min(35vw, 264px)')+'</span></span></span><span class="tc"><b>'+b.name+'<i class="pf">'+b.kind+'</i>'+(b.url?arrow:'')+'</b><span class="s">'+b.line+'</span></span></'+a+'>'}).join('');
const OG={Khiladipro:'kp',CEDA:'sedp','Mega Poker':'mp',Getmega:'gm'},org=t=>t.split(', ').map(x=>OG[x]?'<a data-study="'+OG[x]+'" href="'+L+W.find(w=>w.id===OG[x]).u+'.html">'+x+'</a>':x).join(', ');
const jobs=()=>JOBS.map(j=>'<li><span class="s">'+j[0]+'</span><span>'+j[1]+'<span class="s">, '+org(j[2])+'</span></span></li>').join('');
// The build and in-page navigation use the same search and sharing metadata.
const topics={
 kp:['Khiladipro | Sports app UX design','I designed a sports olympiad for Khiladipro and a practice session that teaches students how to position their phone and score a workout at home.'],
 sedp:['CEDA, Ashoka University | Data portal UX','I designed CEDA’s public data portal at Ashoka University so readers could explore India’s socio-economic data, compare maps and share charts.'],
 mp:['Mega Poker | Wallet and payment UX','I redesigned deposits, transfers and withdrawals for Mega Poker so players could see each deduction and the amount reaching their bank.'],
 gm:['Getmega | Mobile game UX design','I designed the experience of joining a game at Getmega as the product moved from timed tournaments to live matches and cash tables.'],
 ag:['Ecometer and Agrimarket | Dashboard design','I designed two dashboards for CEDA to help readers compare food prices over time and look up crop prices across Indian markets.'],
 yt:['YouTube Summary | Chrome extension'],
 atlas:['The Atlases | Interactive learning maps'],
 chords:['AnyChords | Guitar, ukulele and piano chords'],
 piano:['Learn Piano | Interactive piano tutor'],
 port:['PortWatch | Mac port monitor'],
 wiz:['WizBar | WiZ light controls for Mac'],
 tank:['Think Tank | AI debate and simulations'],
 body:['The Living Body | Interactive 3D anatomy'],
 etymo:['Etymo | Illustrated etymology dictionary']
};
// the two pages that are neither work nor a tool of mine
const pages={
 resume:{id:'resume',path:'/resume.html',title:'Resume | Priyank Agarwal',desc:'The resume of Priyank Agarwal, a senior product designer in Bengaluru: work since 2017, selected projects, and tools built with AI. Prints on one page.'},
 made:{id:'made',path:'/made.html',title:'How this site is made | Priyank Agarwal',desc:'The movement, light, shadow, type and colour behind priyank.design. Every part is live, so you can play with it.'}};
function metadata(w){
 const origin='https://priyank.design',name='Priyank Agarwal';
 if(w&&w.path){const url=origin+w.path,image=origin+'/assets/site/og/home.jpg';return{title:w.title,desc:w.desc,path:w.path,url,og:'home',icon:'home',image,json:JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:w.title,url,description:w.desc,image,inLanguage:'en',author:{'@type':'Person','@id':origin+'/#priyank',name,url:origin+'/'}}).replaceAll('<','\\u003c')}}
 const title=w?topics[w.id][0]+' | '+name:name+' | Senior Product Designer in Bengaluru';
 const desc=w?(topics[w.id][1]||w.dek):'I’m Priyank Agarwal, a freelance senior product designer in Bengaluru. Explore my work on mobile apps, public data dashboards and AI tools.';
 const path=w?L+w.u+'.html':'/',url=origin+path,og=w?w.id:'home',image=origin+'/assets/site/og/'+og+'.jpg';
 const author={'@type':'Person','@id':origin+'/#priyank',name,url:origin+'/'};
 const schema={'@context':'https://schema.org',name:title,url,description:desc,image,inLanguage:'en',...(w?
  {'@type':'Article',headline:w.name+': '+w.title,author,mainEntityOfPage:url}:
  {'@type':'ProfilePage',mainEntity:{...author,jobTitle:'Senior product designer',image:origin+'/assets/site/img/portrait.webp',sameAs:[LINKS.linkedin,LINKS.github]}})};
 return {title,desc,path,url,og,icon:og,image,json:JSON.stringify(schema).replaceAll('<','\\u003c')};
}
return{metadata,pages,MAIL,L,LINKS,Z,TINY,url,src,im,now,F,film,fan,W,apps,O,JOBS,words,work,things,jobs}})();
if(typeof module!=='undefined')module.exports=Data;
