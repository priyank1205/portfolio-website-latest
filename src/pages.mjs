// The two pages that stand on their own: the resume, and how the site is made.
// Called by build.mjs, which passes in the content, the tokens and the colours of the light.
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const head=(m,css,extra='')=>'<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(m.title)+'</title>\n<meta name="description" content="'+esc(m.desc)+'"><link rel="canonical" href="'+m.url+'"><meta name="theme-color" content="#ffffff">\n<meta property="og:type" content="website"><meta property="og:site_name" content="Priyank Agarwal"><meta property="og:title" content="'+esc(m.title)+'"><meta property="og:description" content="'+esc(m.desc)+'"><meta property="og:url" content="'+m.url+'"><meta property="og:image" content="'+m.image+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">'+m.json+'</script>\n<link rel="icon" type="image/svg+xml" href="/assets/icon/'+m.icon+'.svg"><link rel="apple-touch-icon" href="/assets/icon/touch.png"><link rel="preload" as="font" type="font/woff2" href="/assets/site/inter-tight.woff2" crossorigin>\n<style>'+css+'</style>'+extra+'</head>\n';
const mail=D=>'<!--email_off--><a href="mailto:'+D.MAIL+'">'+D.MAIL+'</a><!--/email_off-->';

/* ---------- resume: one page on screen, one sheet on paper ---------- */
export function resume(D,css){
 const row=(when,what,sub='',line='')=>'<li><span class="s">'+when+'</span><div><p>'+what+(sub?'<span class="s">, '+sub+'</span>':'')+'</p>'+(line?'<p class="s">'+line+'</p>':'')+'</div></li>';
 const list=(h,l)=>'<section><h2>'+h+'</h2><ul>'+l.join('')+'</ul></section>',at=w=>'<a href="https://priyank.design/projects/'+w.u+'.html">'+w.name+'</a>';
 const notes={'2021 to now':'Usually the only designer on the team. Mobile apps, public data and payments.','2019 to 2021':'Full time, the second designer on a real-money gaming app. Its business model changed twice while I was there.'};
 const says={kp:'An at-home sports olympiad, scored by a phone camera. I also proposed the practice session that teaches new players how it works.',sedp:'India’s socio-economic data, rebuilt so anyone curious can read it, compare it and share it.',mp:'Deposits, transfers and withdrawals for a real-money poker app, with every deduction on screen.',ag:'Two dashboards for CEDA: food prices and jobs over time, and crop prices across Indian markets.'};
 const [school,work]=[D.JOBS.filter(j=>/IIT/.test(j[2])),D.JOBS.filter(j=>!/IIT/.test(j[2]))];
 return head(D.metadata(D.pages.resume),css)+'<body class="rs"><header><a href="/">Priyank Agarwal</a><nav><button onclick="print()">Save as PDF</button></nav></header><main><div class="hd"><h1>Priyank Agarwal</h1><p>Senior product designer in Bengaluru</p><p class="ct">'+mail(D)+'<a href="https://priyank.design">priyank.design</a><a href="'+D.LINKS.linkedin+'">linkedin.com/in/priyank1205</a></p></div>'
 +list('Work',work.map(j=>row(j[0],j[1]==='During college'?j[2]:j[1],j[1]==='During college'?'during college':j[0]==='2021 to now'?'':j[2],notes[j[0]])))
 +list('Selected projects',D.W.filter(w=>says[w.id]).map(w=>row(w.year,at(w),w.role.toLowerCase(),says[w.id])))
 +'<section><h2>My own things</h2><ul>'+row('With AI','I design and build my own tools, '+D.O.length+' so far.','',D.apps.map(a=>at(a)).join(', ')+' and '+['none','one','two','three'][D.O.length-D.apps.length]+' more.')+'</ul></section>'
 +list('Education',school.map(j=>row(j[0],j[1],j[2])))
 +'</main></body></html>\n';
}

/* ---------- how this site is made: the real parts, live ---------- */
export function made(D,css,script,tokens,light){
 const sc=(h,...p)=>'<section class="sc"><h2>'+h+'</h2><div class="bd">'+p.map(x=>'<p>'+x+'</p>').join('')+'</div></section>',fg=(c,h,cap)=>'<figure><div class="pl '+c+'">'+h+'</div>'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>';
 const of=n=>[...D.W,...D.apps].find(w=>w.id===n)?.name||{uk:'Ukulele'}[n];
 const show=[['kp','jack-up','ph'],['sedp','sedp-compare','wn'],['mp','mp-add','ph'],['gm','gf-lobby','ph'],['ag','eco-main','wn'],['uk','thumb-uke','uk0']];
 const shape=([k,n,c],i)=>'<span class="ob0 '+(c==='uk0'?c:'film '+c)+(i?'':' on')+'" data-k="'+k+'">'+(c==='uk0'?'<img src="'+D.url(n)+'" alt="" loading="lazy">':'<span class="fr"><img class="on" src="'+D.url(n)+'" alt="" loading="lazy"></span>')+'</span>';
 const val=tokens.map(([g,l])=>'<div><h3>'+g+'</h3><ul>'+l.map(([n,v,d])=>'<li><code>'+n+'</code><span class="s">'+(v.startsWith('linear')?'a spring curve':/^(0 |clamp|rgba)/.test(v)&&v.length>34?v.slice(0,32)+'…':v)+(d?'<br>'+d:'')+'</span></li>').join('')+'</ul></div>').join('');
 return head(D.metadata(D.pages.made),css,'<script defer src="'+script+'"></script>')+'<body class="md"><header><a href="/">Priyank Agarwal</a><nav><a href="/resume.html">Resume</a><!--email_off--><a href="mailto:'+D.MAIL+'">Email</a><!--/email_off--></nav></header><main>'
 +'<div class="hd"><h1>How this site is made</h1><p class="dek">White paper, coloured light and a few springs. Everything on this page is live, so go ahead and press it.</p></div>'
 +sc('Things move on springs','A plain slide starts and stops like a machine. A spring sets off fast and settles, the way a real thing does.','There are two. One is for anything that moves. The other has a little bounce, and is only for things you press.')
 +fg('race','<div class="rail" role="button" tabindex="0" aria-label="Race the three balls"><p>Plain slide<i></i></p><p>Spring<i></i></p><p>Spring with a bounce<i></i></p></div>','Press to race them. All three take the same time')
 +sc('The product brings the colour','The page itself is white and grey. Each project gets six colours, a pale ground and five taken from its own screens, and one small shader drags them into soft light.')
 +fg('lit',show.map(shape).join('')+'<div class="pick" role="group" aria-label="Pick a project">'+show.map((s,i)=>'<button data-k="'+s[0]+'" aria-pressed="'+!i+'">'+of(s[0]).replace(', Ashoka University','').replace('Ecometer and Agrimarket','Ecometer')+'</button>').join('')+'</div><span class="dots" aria-hidden="true">'+'<i></i>'.repeat(6)+'</span>','Pick a project to move its light in')
 +sc('The page ends in the sky','The footer is the sky over Bengaluru at this minute. It has a dawn, a long blue day and a night with stars, and the words turn white when it gets dark.')
 +fg('sky','<canvas class="str" aria-hidden="true"></canvas><b aria-hidden="true"></b><input type="range" min="0" max="1439" step="1" value="720" aria-label="Time of day in Bengaluru">','Drag through a day')
 +sc('A shadow says what a thing is','A phone is heavy, a window is thin, and a sheet is about to lift off the ground. Each has its own shadow, and nothing borrows another’s.')
 +fg('shs','<div><i class="s-ph"></i><span>Phone</span></div><div><i class="s-wn"></i><span>Window</span></div><div><i class="s-ob"></i><span>Object</span></div><div><i class="s-sh"></i><span>Sheet</span></div>','Touch one to lift it')
 +sc('Every sound is worked out, not recorded','The clicks are tiny struck objects, over in a few thousandths of a second. The ukulele is a plucked string and the piano a felt hammer, both made in your browser as you play.')
 +fg('snd2','<button data-s="press">Click</button><button data-s="uke">Ukulele</button><button data-s="piano">Piano</button>','Turn your sound up a little')
 +sc('One typeface, three greys','Inter Tight, never bold and never in capitals. Dark for what you read first, grey for the rest, and a pale one for decoration. A few words on the home page get a serif italic, and that’s its only guest.')
 +fg('typ','<p style="font-size:var(--t-end)">The closing line</p><p style="font-size:var(--t-title)">A case study title</p><p style="font-size:var(--t-h)">A heading on the home page</p><p class="s" style="font-size:var(--t-body)">A paragraph, like the ones above</p><p class="s" style="font-size:var(--t-note)">A caption under a picture</p>')
 +sc('Nothing else in the box','Plain HTML, CSS and JavaScript, with no framework and nothing to install. The pages are put together by one small script, and this one is drawn from the same values as the rest, so it can’t go out of date.')
 +'<details class="val"><summary>Every value, by name</summary><div>'+val+'<div><h3>Light</h3><ul>'+light.map(([k,c])=>'<li><code>'+(of(k)||k)+'</code><span class="lt">'+c.map(x=>'<i style="background:'+x+'"></i>').join('')+'</span></li>').join('')+'</ul></div></div></details>'
 +'<p class="fin"><a href="/">Back to the work</a></p></main></body></html>\n';
}
