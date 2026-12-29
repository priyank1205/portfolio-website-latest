/* Case studies for Sheet. Each idea gets a short heading, a paragraph, and a real screen you can handle. */
const Study=(()=>{
// tiny blurred copies of the screens below, filled in by the build
Object.assign(Data.TINY,/*TINY*/{});
const{$,$$,W,film,fine,calm,snd,NOTE,wait}=Q,im=(n,c)=>Q.im(n,c||'');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const sc=(h,...p)=>'<section class="sc" data-r><h2>'+h+'</h2><div class="bd">'+p.map(x=>'<p>'+x+'</p>').join('')+'</div></section>';
const fg=(c,h,cap)=>'<figure data-r><div class="pl '+c+'">'+h+'</div>'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>';
const ph=(n,c='',a='')=>'<span class="ph0 '+c+'"'+(a?' style="--a:'+a+'"':'')+'>'+im(n)+'</span>',G=.5625;
const phones=(cap,l,a)=>fg('ps'+(l.length<3?' two':''),l.map(n=>ph(n,a?'g':'',a)).join(''),cap);
const steps=(cap,l,a)=>fg('steps','<div class="ls" style="--n:'+l.length+'">'+l.map((s,i)=>'<button'+(i?'':' aria-current="step"')+'><b>'+s[1]+'</b><span class="ln"><span><span>'+s[2]+'</span></span></span><span class="bar2"><i></i></span></button>').join('')+'</div><div class="stage"><div class="sg0"'+(a?' style="--a:'+a+'"':'')+'>'+l.map((s,i)=>(s[0]==='kp'||s[0]==='lobby'?film(s[0]).replace('class="film','class="'+(i?'':'on ')+'film').replace('data-film="kp"','data-film="kp" data-one="1"'):ph(s[0],(a?'g ':'')+(i?'':'on')))).join('')+'</div></div>',cap);
const src=Q.src;
const flip=(l,cap,c='')=>fg('flip '+c,'<div class="fr2">'+l.map((x,i)=>'<img src="'+src(x[0])+'" alt="'+x[1]+'" class="'+(i?'':'on')+'">').join('')+'</div><div class="sw2"><i></i>'+l.map((x,i)=>'<button aria-pressed="'+!i+'">'+x[1]+'</button>').join('')+'</div>',cap);

const saw=l=>'<div class="saw" data-r><p class="s"><span>What I saw</span><span>What I proposed</span></p>'+l.map(x=>'<button data-k="'+x[2]+'"><span>'+x[0]+'</span><span>'+x[1]+'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3.500 8.500 8 13l4.500-4.500"/></svg></span></button>').join('')+'</div>';
const agn=(h,l)=>'<section class="sc agn" data-r><h2>'+h+'</h2><dl class="bd">'+l.map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl></section>';
const strip=(l,cap)=>'<figure data-r><div class="trk hz"><div class="pin"><div class="pl strip"><div class="tr3" tabindex="0" role="group" aria-label="Seven event screens"><div class="tw3">'+l.map(x=>'<div class="s3">'+ph(x[0])+'<b>'+x[1]+'</b><span class="s">'+x[2]+'</span></div>').join('')+'</div></div><span class="pg3" aria-hidden="true"><i></i></span></div><figcaption>'+cap+'</figcaption></div></div></figure>';

const line=x=>'<p class="say"><span class="on">'+x+'</span></p>';
const said=(x,h,cap,c='')=>fg('one sdl'+c,line(x)+h,cap);
const trio=(x,l,cap)=>fg('tri t'+l.length,'<p class="hdl">'+x+'</p><div class="tr0">'+l.map(p=>'<div>'+(p[0]==='lobby'?film('lobby'):ph(p[0]))+'<b>'+p[1]+'</b></div>').join('')+'</div>',cap);
const room=(l,cap)=>'<figure data-r><div class="trk rmt"><div class="pin wp3"><div class="pl room"><p class="say">'+l.map((x,i)=>'<span'+(i?'':' class="on"')+'>'+x+'</span>').join('')+'</p><div class="rm" data-at="0" data-n="1"><span class="ph0">'+im('gf-find')+'<span class="jn" aria-hidden="true">'+'<i></i>'.repeat(5)+'</span><span class="pool" aria-hidden="true"><img src="'+src('gf-pool')+'" alt=""></span></span>'+ph('gf-round')+ph('gf-wait')+'</div></div><figcaption>'+cap+'</figcaption></div></div></figure>';
const cards=(x,l,cap)=>fg('ccs','<p class="hdl">'+x+'</p><div class="cg">'+l.map(c=>'<div'+(c[2]?' class="m"':'')+'><span>'+c[1]+'</span><img src="'+src(c[0])+'" alt="'+c[1]+'"></div>').join('')+'</div>',cap);
const model=(h,l)=>'<div class="md3" data-r><p class="s">'+h.map(x=>'<span>'+x+'</span>').join('')+'</p>'+l.map(r=>'<p>'+r.map(x=>'<span>'+x+'</span>').join('')+'</p>').join('')+'</div>';

const stp=(o,t)=>'<span class="'+(o?'bf':'af')+'"><b>'+(o?'Before':'After')+'</b>'+t+'</span>';
const turn=(l,cap,w)=>'<figure data-r><div class="trk tnt"><div class="pin wp3"><div class="pl turn'+(w?' lb':'')+'">'+(w?'<p class="stp">'+stp(1,w[0])+stp(0,w[1])+'</p>':'')+'<p class="hdl sw">'+l.map((x,i)=>'<span'+(i?'':' class="on"')+'>'+x[1]+'</span>').join('')+'</p><div class="wf"><div class="wnd">'+l.map((x,i)=>'<img src="'+src(x[0])+'" alt="'+(w?(x[3]?'Before: ':'After: '):'')+x[1]+'" class="'+(i?'':'on')+(x[2]?' tall':'')+(x[3]?' old':'')+'">').join('')+'</div></div></div><figcaption>'+cap+'</figcaption></div></div></figure>';
const ba=(o,n,w,cap,rows)=>fg('ba','<p class="hdl">Drag to compare</p><div class="wipe bw"><div class="ly"><p class="stp">'+stp(0,w[1])+'</p><img src="'+src(n)+'" alt="After: '+w[1]+'"></div><div class="ly old"><p class="stp">'+stp(1,w[0])+'</p><img src="'+src(o)+'" alt="Before: '+w[0]+'"></div><span class="hn"></span><input type="range" min="0" max="100" value="100" aria-label="Compare before and after"></div>',cap)+model(['','Before','After'],rows).replace('md3','md3 mba');
const win=(x,n,alt,cap,a)=>fg('win','<p class="hdl">'+x+'</p><div class="wnd"'+(a?' style="--wa:'+a+'"':'')+'><img class="on" src="'+src(n)+'" alt="'+alt+'"></div>',cap);
const bits=(x,l,c,cap)=>fg('bits '+c,'<p class="hdl">'+x+'</p><div class="bg3">'+l.map(b=>'<div><img src="'+src(b[0])+'" alt=""><b>'+b[1]+'</b></div>').join('')+'</div>',cap);
const share=(x,n,l,cap)=>fg('shr','<p class="say"><span class="on">'+x+'</span></p><div class="sq"><img src="'+src(n)+'" alt="The shared image">'+l.map(k=>'<span style="top:'+k[0]+'%">'+k[1]+'</span>').join('')+'</div>',cap);

/* ---------- the five studies ---------- */
const relatedStudy=(id,preview,title,description)=>{
 const study=W.find(w=>w.id===id);
 return sc(title,description)+'<a class="related" href="'+Q.L+study.u+'.html"><figure data-r><div class="pl tolp" data-preview="'+id+'"><span class="o"><span class="lpv">'+im(preview)+'</span></span></div><figcaption>See the '+title+' case study ↗</figcaption></figure></a>';
};
const D={
kp:{f:[['Role','Sole designer'],['Team','3 people (CEO, 1 PM, 1 developer)'],['When','2024 to 2025, about eight weeks'],['Made','Onboarding, the event, landing pages and registration']],b:()=>
 sc('Practice before the first score','Khiladipro uses the phone camera to score fitness drills. They wanted a sports olympiad that students aged 12 to 18 could enter from home. They hoped it would draw casual players as well as serious athletes.','When I reviewed the app, I found four gaps in the experience for new players. I proposed a practice session so they could learn where to stand and what the camera counts before their score mattered.')
 +saw([['There was no real first session','Three short drills and ten points, before anything counts',6],['Nobody explained Supervision, their visual AI','What it does, before it asks for the camera',0],['It wasn’t clear where to put the phone, or yourself','A guide while you hold it, then an outline to step into',3],['People wouldn’t know how they were being scored','Six practice reps, with the count on screen',5]])
 +steps('The onboarding, start to finish',[['kp-intro','Meet Supervision','What the camera does, in one line.'],['kp-perm','Why it needs the camera','In plain words, before the system asks.'],['kp-face','Where your face goes','Line up your face with the oval.'],['kp-place','Where the phone goes','Propped up, so it can see all of you.'],['kp-body','Where you stand','An outline to step into.'],['kp','Six jumping jacks','Practice, so nobody learns while being scored.'],['kp-amazing','Ten points','And a reason to do another.']])
 +sc('By now you’re across the room','You read the first screens with the phone in your hand. Then you prop it up and step back, and buttons stop mattering. From there, each screen says one thing, set large enough to read from where you’re standing.')
 +'<figure data-r><div class="trk"><div class="pin wp3"><div class="pl away"><p class="say"><span class="on">Small text is fine in your hand.</span><span>Big text, because the phone is far away.</span></p><div class="wk0" data-at="0">'+ph('kp-place')+ph('kp-perfect')+ph('kp-next')+'</div><div class="rl0" aria-hidden="true"><em class="on">In your hand</em><u></u><em>Across the room</em></div></div><figcaption>Scroll to walk away from it</figcaption></div></div></figure>'
 +sc('Most of an event is waiting','The olympiad ran for three weeks, in the first tab of the main app. Drills take minutes, so most of my screens are for the time around them. Each one answers a single question.')
 +strip([['kp-ev1','How do I get in?','Your access code is in your email.'],['kp-ev2','Did I type that wrong?','The error sits right under the code.'],['kp-ev3','When does it start?','A countdown, and rewards to look through until then.'],['kp-home','What do I do next?','Your points, then the next test.'],['kp-stage','How long will it take?','About 24 minutes, and the drills in it.'],['kp-ev6','What counted?','Every drill and its points, by date.'],['kp-ev7','What’s left?','Unfinished tests, and the points in them.']],'From paying to the last test')
 +sc('Parents pay. Children play.','Players get their access code by email after their families register and pay on the web. The landing page has to win over both the child and the parent. It opens with the dates, then makes a promise to each of them.')
 +fg('duo','<div class="ipad"><img src="'+src('kp-ipad')+'" alt="The olympiad landing page on an iPad"></div>'+ph('kp-landm'),'The first screen, on iPad and phone')
 +sc('Everyone gets a reason','Below the first screen, the page explains the format and shows the prize. Then players, parents, academies and schools each get a section of their own.')
 +'<figure data-r><div class="trk ln3"><div class="pin"><div class="pl site"><div class="wn3"><img src="'+src('kp-page')+'" alt="The rest of the landing page: how it works, the prize, then sections for players, parents, academies and schools"></div></div><figcaption><span>The landing page</span><span class="s pgn">How it works</span></figcaption></div></div></figure>'
 +sc('Reassurance beside the form','The form asks a family to trust an event that has never been held before. So a former international cricketer and an academy coach speak for it, right beside the fields.','The next step lists what the fee buys, including a tripod and a phone holder, the two things you need to set the camera up at home.')
 +fg('rg','<div class="fr2"><img src="'+src('kp-reg')+'" alt="Registration form with two quotes beside it"></div>','Registration, step one of three')
 +sc('Then they asked me back, for the IPL','The growth team had an idea for cricket season: fans exercise for their favourite team. The concept was theirs, and their in-house team handled the app screens. I designed the landing page.','A fan should get the whole idea in one look. So I put all three steps on a single screen, and gave the download a panel of its own that’s always in view.')
 +'<figure data-r><div class="pl ipl"><div class="iw"><img src="'+src('kp-ipl')+'" alt="Fan Showdown landing page: choose a team, record the drills, win prizes, with the app download beside it"><button style="--t:77.4%" aria-label="Sweat for Mumbai" aria-pressed="false"></button><button style="--t:83.8%" aria-label="Sweat for Delhi" aria-pressed="false"></button></div></div><figcaption><span>The IPL fan page</span><span class="s ipn" aria-live="polite">Pick a side: Mumbai or Delhi</span></figcaption></figure>'
 +sc('How it ended','Everything I designed for Khiladipro shipped, and the first project led to the second. The analytics stayed with the client, so I have no completion numbers to show you.')
 +agn('What I’d do differently now',[['Use the wait','The countdown only offers rewards to browse. I’d offer the practice drills there too, so everyone starts the event ready.'],['Offer practice again to anyone who skipped it','Players can skip the whole setup, so their first try might be a scored drill. I’d offer the practice once more, right before it.'],['Measure one thing','How many new players finish the practice, then finish their first scored test.']])},
sedp:{f:[['Role','Sole designer'],['Team','2 developers and 1 department head'],['When','2023 to 2024'],['Made','Data portal, comparison, landing page, shared charts']],b:()=>
 sc('About two visitors a day','CEDA, at Ashoka University, publishes India’s socio-economic data for journalists, researchers and government. When I started, they told me the portal got about two visitors a day.','People could find the same numbers elsewhere. Here they had to log in, choose an indicator, set the filters and press a button before they saw a chart.')
 +turn([['cd-login','You had to make an account.',0,1],['cd-old','Then set six filters and press a button.',1,1],['sedp-new','Now a chart is there when you arrive.']],'The old portal is shown in grey. The new one has sample data',['CEDA’s old portal','My redesign'])
 +sc('Before and after','The same page in both versions, before anyone scrolls. The old one is CEDA’s. The new one is mine.')
 +ba('sedp-old','sedp-new',['CEDA’s old portal','My redesign'],'The new portal is shown with sample data',[['Seeing a chart','Set the filters, then press Get Visualization','It’s already there'],['Changing a filter','Press the button again','The chart redraws straight away'],['The year','In a bar at the top, away from the map','Right under the chart'],['Colour scale','By Range or By Quintile','By Value or By Count'],['Comparing','A line of small text','A button above the chart'],['Topics','Nine categories','All twelve in the data']])
 +sc('The chart comes first','I turned the order around. Change an indicator, a filter or the year, and the chart redraws straight away. There’s no button to press.','Everything fits on one screen, and each control sits beside the part it changes.')
 +bits('Every control sits next to what it changes',[['cd-view','What you’re looking at'],['cd-heat','What the colours mean'],['cd-tip','One place, one number'],['cd-year','When']],'b4','Parts of the workspace, with sample data')
 +sc('Three categories were missing','I also went through the data itself. The old portal listed nine categories. The data had twelve. Socio-economic status, media and social attitudes weren’t there at all.','So the portal got a landing page with room for everything. You can search by name, or browse by topic and region.')
 +win('Search by name, or browse by topic','cd-land','The landing page, with featured charts, search and categories','The landing page','1500/1086')
 +sc('Comparing was hidden in a sentence','You could already compare two charts. But the only clue was a line of small text under the search bar.','CEDA wanted a button, like the one I’d made for Ecometer. It opens a picker, and the second chart appears next to the first. Each keeps its own filters and year.')
 +turn([['sedp-new','One button, above the chart.'],['sedp-select','Search, or browse by category.'],['sedp-compare','Both charts, each with its own year.']],'Design frames with sample data')
 +sc('A chart has to work on its own','CEDA asked for charts that are easy to share. With so few visitors, a shared chart could be the only part of the portal most people ever saw.','A post has no hover and no filters. So I worked out what the image needed to make sense alone, and put all of it on there.')
 +share('It makes sense without the portal.','x-map',[[7,'The question'],[31,'The highs and lows'],[62,'What’s typical'],[93,'The source']],'The shared map, with sample data')
 +fg('win pr','<p class="hdl">The same rules for every kind of chart</p><div class="pr2"><img src="'+src('x-bar')+'" alt="The shared bar chart"><img src="'+src('x-line')+'" alt="The shared line chart"></div>','Bars and lines')
 +sc('The easy version was just the map','The image was hard to build. I’d placed every label by hand, and the numbers had to come from whichever chart was open. The team suggested sharing only the map.','That would have dropped the part that made it readable. I looked for ways to do it and sat with the developer. The full version shipped.')
 +fg('one sdl post',line('Almost two years later, CEDA was still posting them.')+'<span class="xp"><img src="'+src('cd-post')+'" alt="CEDA’s post on X with a shared chart from the portal"></span>','CEDA on X, 24 March 2026')
 +sc('How it ended','Everything I designed shipped. Before the release, I asked CEDA to use the portal themselves and report what broke.','I haven’t had access to usage numbers since, so I can’t say how many people visit now.')
 +agn('What I’d do differently now',[['Link the post to its chart','In my design, each image carried the address of its own chart. The ones I’ve seen posted link to CEDA’s homepage. I’d make sure that link survived.'],['Start with the phone','I designed the portal for a desktop. But someone who taps on a post is probably holding a phone.'],['Watch people compare','Two charts can show two different years. That’s useful, and easy to misread. I’d test it with readers.']])
 +relatedStudy('ag','ag-study','Ecometer and Agrimarket','Before the portal, I worked on two dashboards for CEDA. The compare button started in Ecometer, where you can plot several prices on one chart.')},
mp:{f:[['Role','Sole designer'],['Team','3 people (CEO, 1 PM, 1 developer)'],['When','2024, about two months']],b:()=>
 sc('Make staying worth more','Players were taking out much of the money in their wallets, and the business wanted more of it to stay in play.','I kept withdrawals easy and showed players exactly how much extra they’d get by keeping their winnings in play.')
 +fg('bill','<div class="stage"><span class="ph0">'+im('mp-deposit')+'<span class="hc"><span class="hl"></span></span></span></div><ul class="bl">'+BILL.map(r=>'<li tabindex="0" style="--y:'+r[3]+'%;--g:'+r[4]+'%"><div class="r"><span>'+r[0]+'</span><span>'+r[1]+'</span></div>'+(r[2]?'<div class="w">'+r[2]+'</div>':'')+'</li>').join('')+'</ul>','The deposit summary reads like a bill. '+(fine?'Point at a line':'Tap a line'))
 +sc('One offer, at three moments','Winnings can go to the bank, or to the deposit wallet with a bonus on top. That offer appears where money tends to leave, always with the full maths, and you can always say no.')
 +steps('',[['mp-profit','Leaving a table in profit','What you won, and what it becomes if it stays.'],['mp-transfer','Looking at the wallet','The more you move, the bigger the bonus.'],['mp-net','Taking money out','Both amounts on one screen, and a plain no.']])
 +sc('Waiting for your own money','Withdrawals took more than 50 screens, because waiting for your own money is when trust runs out. Limits come first. Then each step says what is happening and what comes next.')
 +phones('Before the request, and after it',['mp-out','mp-done'])
 +sc('Where it is now','The company closed after India banned real-money online poker, so there is no live app to point to.')},
gm:{f:[['Role','Second designer, full time'],['Team','Two designers, growing to ten'],['When','2019 to 2021'],['Made','Live matches, cash tables, tournaments, rewards']],b:()=>
 sc('The business model changed twice','Getmega was a real-money gaming app still looking for a model that worked. I joined as the second product designer, and the CEO reviewed our designs every day.','Each new model changed how a game begins. That first step was mine to design, both times.')
 +model(['The model','How a game began','What happened'],[['Timed tournaments','Play whenever you like before it closes','It never really caught on'],['Live matches','Search for opponents, then play together','Everyone had to be there at the same moment'],['Cash tables','Sit down at a table that’s already running','Became the main format, and the main income']])
 +sc('Every match began with a wait','In a live match, players found each other, pooled their entry fees and played at the same time. So the first thing anyone saw was a search screen.','The product team set the rules. I suggested showing each person as they join, with the prize growing alongside, so the wait feels like a game about to begin.')
 +room(['The prize grows with every person who joins.','Your rank stays in view while you play.','Finished early? See who’s still playing.'],'Scroll to fill the room')
 +sc('Show the table before asking for money','A better wait was still a wait. Enough people had to be searching at the same moment. At a cash table the game is already running, and you join from the next hand.','If your balance was too low to sit down automatically, the obvious next screen was Add cash. I kept people at the table instead. You see who’s playing, choose to sit, then pick an amount you already have.')
 +trio('Low balance? You still get to see the table.',[['gf-sit1','Find a table'],['gf-sit2','See who’s playing'],['gf-sit3','Sit with what you have']])
 +said('While you drag, only the amount matters.',film('buyin'),'Choosing how much to bring. Everything else goes out of focus')
 +sc('A missed turn folds your hand','Poker takes turns. But people leave the table to check their rank or the next blinds, and the game doesn’t wait for them. So wherever you are, a bar tells you it’s your turn and takes you back.')
 +said('Checking your rank? Your turn still finds you.',ph('gf-stats'),'The stats sheet, when it’s your turn',' big')
 +sc('The version that didn’t ship','I also designed a way to play several tables at once: a bubble that calls you when it’s your turn, and one list of every game you’re in.','Few people played more than one table. Mostly our biggest players wanted it, and engineering didn’t have room for it. A simpler version shipped.')
 +trio('A good idea for too few players',[['gf-play','A bubble calls you over'],['gf-now','All your games in one list']],'The concept')
 +sc('Tournaments, next to the tables','Tournaments came later. They drew a lot of players, and led them to the cash tables. They also start at a set time, so people wait and watch their rank.')
 +trio('Each screen answers one question',[['lobby','When does it start?'],['gf-board','How far am I from a prize?']])
 +sc('One card for a whole contest','A contest opens, fills up, closes and gets scored. You might be winning it, losing it, or not in it yet. One card had to cover all of that.','The game and the prize stay in the same place. What changes is your rank and the line at the bottom.')
 +cards('Same card, thirteen states',[['cc-up','Upcoming'],['cc-early','Early bird',1],['cc-close','Entry closes soon'],['cc-win','Joined and winning',1],['cc-lose','Joined and losing'],['cc-end','Ending soon'],['cc-wait','Declaring results',1],['cc-won','You won',1],['cc-lost','You lost']],'Some of the thirteen')
 +sc('Players go where the games are good','Real-money players move to whichever app has good tournaments and beatable opponents. I saw it by watching streamers, and by playing on many of these apps myself.','The product team’s answer was a loyalty programme, and I designed all of it. Playing earns rewards, the next milestone is always in sight, and a big reward is collected over seven days.')
 +trio('A reason to open the app tomorrow',[['gf-rewards','Play to earn'],['gf-miles','See what’s next'],['gf-cash','Collect over seven days']])
 +sc('Making a reward fun to open','The product team wanted scratch cards. I designed the whole experience: the tiers, every state, the scratching, claiming the prize, and the history.','One arrives right after you add money. Scratch it now, or keep it for later.')
 +fg('scr',line('A reward you open yourself.')+'<div class="pg">'+im('gf-scratch')+'<div class="cd" data-mute><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#3cc7a6"/><path d="M14 12h13M14 17h13M14 12h4.500a4.700 4.700 0 0 1 0 9.500H14l9.500 8" fill="none" stroke="#14142b" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg><b>₹51</b><canvas class="ft"></canvas></div></div>','<span>Go on, scratch it</span><button class="cap-b" hidden>Again</button>')
 +said('Three tiers. Ready, locked or about to expire.',ph('gf-cards'),'Your scratch cards')
 +sc('How it ended','Live matches, cash tables, tournaments, rewards and scratch cards all shipped. Cash tables were the main format, and the main income, for most of my time there.','In 2024 Getmega’s former head of growth was running a new company, Mega Poker, and asked me to work on it.')
 +agn('What I’d do differently now',[['Start with the shared parts','The thirteen state card came late. I’d begin with pieces like it.'],['Plan rewards and limits together','If a product gives people reasons to come back and spend, ways to set a limit belong in the same brief.'],['Write decisions down','Too much of the reasoning lived in my head.']])},
ag:{f:[['Role','Sole designer'],['For','CEDA, Ashoka University'],['When','2022 to 2023'],['Made','Two dashboards, Agrimarket and Ecometer']],b:()=>
 sc('People want a price. It asked for a tool.','Agrimarket tracks what crops sell for across India. It used to open on a long paragraph and three buttons: Time Series, Heat Map and Data Download. After that came a form.','People come to check a price, so I put it first: the latest price, how much it changed, and the days before it.')
 +turn([['agri-old','You had to pick a tool.',0,1],['cd-form','Then fill in a form.',0,1],['agri-new','Now the price is already there.']],'The old Agrimarket is shown in grey. The new one has sample data',['CEDA’s old Agrimarket','My redesign'])
 +sc('Before and after','This is where Agrimarket used to open, and where it opens now. The old one is CEDA’s. The new one is mine.')
 +ba('agri-old','agri-new',['CEDA’s old Agrimarket','My redesign'],'The new Agrimarket is shown with sample data',[['What you see first','A paragraph and three buttons','The latest price and how much it changed'],['Seeing a chart','Pick a tool, fill in a form, press Submit','It’s already there'],['Chart and map','Two separate tools','One switch, next to the prices'],['Downloading','A tool of its own','A button under what you’re looking at']])
 +sc('Never a scroll apart','I kept the prices and their chart next to each other. Switch the chart to a map, and the prices stay where they were.')
 +flip([['agri-main','Over time'],['agri-map','On the map']],'').replace('<div class="fr2">','<p class="hdl">Switch the chart. The prices stay put.</p><div class="fr2">')
 +sc('Explain the number before anyone doubts it','A change of ₹32.55 means little if you don’t know what it’s measured from. So the table tells you, right where the question comes up.','Ecometer does the same. Switch from values to growth, and it explains what that does to the chart. And each index comes with a note on how it was made.')
 +bits('The answer sits next to the question',[['cd-change','Changed since when?'],['cd-growth','A value, or growth?'],['cd-desc','Who worked this out?']],'b3')
 +sc('Let people take the data with them','For researchers and journalists, the chart is only the start. So they can choose the dates and the format, and leave with the data.')
 +fg('one sdl dlg',line('Pick the dates and the format, then take it away.')+'<span class="dl"><img src="'+src('cd-down')+'" alt="The download dialog, with a period and three file types"></span>','Downloading from Agrimarket')
 +sc('Many lines, one chart','Ecometer follows numbers that move every week or month, like food prices and jobs. You can put several on one chart, and pick retail or wholesale for each.','Hide a line and it stays in the list, faded, so you can bring it back.')
 +win('Bring a line back anytime','eco-main','Ecometer, with four food price lines and a list to show or hide them','Ecometer. Edible oils is hidden')
 +sc('The portal kept the same layout','CEDA came back for their flagship data portal, and it kept the same parts in the same places. They asked for Ecometer’s compare button by name.')
 +flip([['eco-ws','Ecometer'],['sedp-new','The portal that followed']],'').replace('<div class="fr2">','<p class="hdl">Switch between the two to compare layouts</p><div class="fr2">')
 +sc('How it ended','Both dashboards shipped, and they led to the third.')
 +agn('What I’d do differently now',[['Say it in plain words','“Modal price” is the most common price that day. I’d just say that.'],['Remember your crop','It opens on apples. I’d bring people back to the crop and state they looked at last.'],['Design for the phone too','I designed both for a desktop. A crop price is worth checking from anywhere.']])
 +relatedStudy('sedp','sedp-study','CEDA data portal','On the portal, you can put two maps side by side. Each keeps its own year and filters, so you can see what changed.')}};
const BILL=[['Add cash','₹500','',47.6,4.6],['GST, 28%','−₹140','Tax on every deposit.',51.7,4.5],['GST cashback','+₹140','Mega Poker pays it back.',55.7,6.2],['Added to deposit','₹500','',63.3,4.6],['Bonus','+₹250','Goes to a separate, locked wallet.',67.8,6.4],['You receive','₹750','',77,5.8]];
const TP={ph:'.4635'};
// the top line: back, where you are, next. The title opens a list of the headings
const RING='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="6"/></svg>';
const top=(a,name,b)=>'<div class="top">'+a+'<div class="toc"><div class="pill"><button class="pt" aria-label="Contents">'+RING+'<span class="now2"><span>'+name+'</span></span></button><ul></ul></div></div>'+b+'</div>';
const GO='<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
function appLayout(w,n){
 const utility=['port','wiz'].includes(w.id)?' utility-study '+w.u:'';
 const href=Q.L+n.u+'.html';
 return '<div class="pg0">'+top('<a data-x href="/#own">Back</a>',w.name,'<a data-n="'+n.id+'" href="'+href+'">Next</a>')+
 '<article class="cs'+utility+'">'+AppStudies[w.id].page(w.id)+'</article></div><div class="edge" aria-hidden="true"></div>'+
 '<a class="nxt app-next" data-next="'+n.id+'" data-n="'+n.id+'" href="'+href+'"><span class="nx0"><span>Next case study</span><span class="nx1">'+n.title.replace(/ (\S+)$/,' <span class="nw">$1'+GO+'</span>')+'</span><span>'+n.name+'<br>'+n.kind+'</span></span><span class="t" data-id="'+n.id+'"><span class="o">'+Data.now(n.art,'','loading="lazy"')+'</span></span></a>'+
 '<div class="melt" aria-hidden="true"><i></i><i></i></div>';
}
function layout(w,n){if(Data.apps.includes(w))return appLayout(w,n);const d=D[w.id];return'<div class="pg0">'+top('<button data-x>Back</button>',w.name,'<button data-n="'+n.id+'">Next</button>')+'<article class="cs"><header class="hd"><div><h1>'+w.title+'</h1><p class="dek">'+w.dek+'</p></div><dl class="fx">'+[...d.f,['Platform',w.plat]].map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl></header><div class="pl lead">'+film(w.id)+'</div>'+d.b()+'</article></div><div class="edge" aria-hidden="true"></div><button class="nxt" data-n="'+n.id+'"><span class="nx0"><span>Next case study</span><span class="nx1">'+n.title.replace(/ (\S+)$/,' <span class="nw">$1'+GO+'</span>')+'</span><span>'+n.name+'<br>'+n.plat+', '+n.year+'</span></span><span class="t" data-id="'+n.id+'"><span class="o">'+film(n.id)+'</span></span></button><div class="melt" aria-hidden="true"><i></i><i></i></div>'}

/* ---------- behaviour ---------- */
let off=[],lights=[];
const clean=()=>{off.forEach(f=>f());off=[];lights.forEach(c=>Light.drop(c));lights=[]},on=(e,t,f,o)=>{e.addEventListener(t,f,o);off.push(()=>e.removeEventListener(t,f,o))};
const seen=(e,f,th=.45)=>{const io=new IntersectionObserver(x=>x.forEach(y=>f(y.isIntersecting)),{threshold:th});io.observe(e);off.push(()=>io.disconnect())};
document.addEventListener('q-shut',clean);
document.addEventListener('q-paint',e=>{clean();const id=e.detail,st=$('.st');if(!$('.cs',st))return;
 const glow=(el,id,o)=>lights.push(S.glow(el,id,o));
 const preview=$('.tolp[data-preview]',st);
 if(preview)glow(preview,preview.dataset.preview,{rest:.8,w:.56,h:.5});
 $$('.stage,.pl.one,.pl.scr,.pl.sm,.pl.rg,.pl.site,.pl.duo,.pl.away,.pl.strip,.pl.room,.pl.tri,.pl.ccs,.pl.turn,.pl.win,.pl.bits,.pl.shr,.pl.ba',st).forEach(x=>glow(x,id,x.classList.contains('rg')||x.matches('.site,.duo')?{rest:.58,w:.6,h:.66}:x.classList.contains('away')?{rest:.55,w:.5,h:.56}:x.matches('.room')?{rest:.6,w:.5,h:.58}:x.matches('.tri,.ccs,.turn,.win,.bits,.shr,.ba')?{rest:.6,w:.6,h:.62}:x.classList.contains('strip')?{rest:.62,w:.62,h:.6}:x.classList.contains('stage')?{rest:.62,w:.24,h:.52}:{rest:.62,w:.46,h:.52}));{const t=$('.nxt',st),d=/sedp|ag/.test(t.dataset.n),ph=innerWidth<761;glow(t,t.dataset.next||t.dataset.n,{rest:.95,x:ph?.5:.7,y:ph?.78:.66,w:ph?.7:d?.46:.38,h:ph?.4:.6})}

 /* the top line says where you are; the bottom edge melts until the end */
 const nx=$('.nxt',st),sheet=$('.pg0',st),lift=Q.sheetLift(sheet,nx),lb=$('.now2',st),hs=$$('.sc h2',st),nm=lb.textContent,ml=$('.st>.melt'),aw=$('.away',st),si=$('.site',st),hz=$('.hz',st),wk=$('.wk0',st),rm=$('.rm',st),tn=$$('.turn',st);let cur=nm;
 const set=t=>{if(t===cur)return;cur=t;const o=lb.lastElementChild,n=document.createElement('span');n.textContent=t;n.className='pre';lb.append(n);o.className='out';requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove('pre')));$$('.out',lb).slice(0,-1).forEach(x=>x.remove());setTimeout(()=>o.remove(),380);mark(t)};
 /* the list behind the title */
 const toc=$('.toc',st),pt=$('.pt',toc),ul=$('ul',toc),rows=[nm,...hs.map(h=>h.textContent)];let wide=[],tall=0,row=0;
 ul.innerHTML=rows.map(t=>'<li><button tabindex="-1"></button></li>').join('');const bs=$$('button',ul);bs.forEach((b,i)=>b.textContent=rows[i]);
 const mark=t=>{const i=Math.max(0,rows.indexOf(t));bs[row].classList.remove('on');bs[row=i].classList.add('on');if(wide[i])toc.style.setProperty('--w',wide[i]+'px')};
 const size=()=>{const r=document.createRange();wide=bs.map(b=>{r.selectNodeContents(b);return Math.ceil(r.getBoundingClientRect().width)+54});const L=Math.min(Math.max(...wide)-6,innerWidth-24,380);toc.style.setProperty('--l',L+'px');toc.style.setProperty('--h',Math.min(38+ul.scrollHeight,innerHeight-40)+'px');mark(cur)};
 const tog=o=>{toc.classList.toggle('op',o);pt.setAttribute('aria-expanded',o);bs.forEach(b=>b.tabIndex=o?0:-1)};
 if(hs.length>1){tog(false);pt.onclick=()=>tog(!toc.classList.contains('op'));
  bs.forEach((b,i)=>b.onclick=()=>{tog(false);if(!headings)measure();st.scrollTo({top:i?headings[i-1][0]-86:0,behavior:calm?'auto':'smooth'});pt.focus({preventScroll:true})});
  on(st,'pointerdown',e=>{if(!e.target.closest('.toc'))tog(false)});on(st,'keydown',e=>{if(e.key==='Escape'&&toc.classList.contains('op')){e.stopPropagation();tog(false);pt.focus({preventScroll:true})}})}
 else pt.disabled=true;
 document.fonts.ready.then(()=>toc.isConnected&&size());on(window,'resize',size);const ring=$$('circle',toc)[1];let turn=-1;
 /* the landing page scrolls as you do */
 const W3=si&&$('.wn3',si),P3=si&&$('.wn3 img',si),N3=si&&$('.pgn',si.closest('figure')),S3=[[0,'How it works'],[3150,'A look at the event'],[5100,'The prize'],[6250,'For players'],[7500,'For parents'],[8890,'Academies and schools']];
 const site=()=>{if(calm)return;const n=si.parentNode,r=n.parentNode.getBoundingClientRect(),p=cl((parseFloat(getComputedStyle(n).top)-r.top)/Math.max(1,r.height-n.offsetHeight)),q=cl((p-.05)/.9),y=q*(P3.offsetHeight-W3.clientHeight);P3.style.transform='translate3d(0,'+-y+'px,0)';
  const m=1760+(y+W3.clientHeight*(.3+.35*q))/P3.offsetHeight*8380;let t='';for(const x of S3)if(x[0]<m)t=x[1];if(N3.textContent!==t)N3.textContent=t};
 if(si&&calm)N3.textContent='';
 const pn3=calm?[]:$$('.pin',st);let stick=[];
 /* screens in a window. On a laptop scrolling turns them; on a phone they turn by themselves, and a tap moves on */
 const phone=matchMedia('(max-width:760px)');
 const win=(f,p)=>{const I=$$('.wnd img',f),N=I.length,k=Math.min(N-1,Math.floor(p*N));
  $$('.sw span',f).forEach((x,i)=>x.classList.toggle('on',i===k));const sp=$('.stp',f);if(sp)sp.classList.toggle('new',!I[k].classList.contains('old'));
  I.forEach((x,i)=>{x.classList.toggle('on',i===k);if(x.classList.contains('tall'))x.style.transform='translateY('+-cl((p*N-i-.12)/.68)*Math.max(0,x.offsetHeight-x.parentNode.clientHeight)+'px)'})};
 tn.forEach(f=>{const N=$$('.wnd img',f).length,T=2800;let vis=false,at=0,t0=0,raf=0;
  if(calm){if(phone.matches)win(f,1);return}
  const run=t=>{raf=0;if(!vis||!phone.matches)return;at+=Math.min(60,t-t0);t0=t;if(at>N*T+1400)at=0;win(f,Math.min(1,at/(N*T)));raf=requestAnimationFrame(run)};
  const go=()=>{if(!raf&&vis&&phone.matches){t0=performance.now();raf=requestAnimationFrame(run)}};
  on(f,'click',()=>{if(phone.matches){at=(Math.floor(at/T)+1)%N*T;win(f,at/(N*T))}});on(phone,'change',go);
  seen(f,v=>{vis=v;go()},.6);off.push(()=>cancelAnimationFrame(raf))});
 // Measure section positions when the layout changes, not on each scroll frame.
 let tk=0,H,height,bottom,headings;
 const measure=()=>{
  const y=st.scrollTop;
  H=st.clientHeight;height=nx.offsetHeight;bottom=sheet.getBoundingClientRect().bottom+y;
  stick=pn3.map(n=>getComputedStyle(n).position==='sticky'?parseFloat(getComputedStyle(n).top):1e6);
  headings=hs.map(h=>[h.getBoundingClientRect().top+y,h.textContent]);
 };
 const near=el=>{const r=el.getBoundingClientRect();return r.bottom>=-160&&r.top<H+160};
 const sc=()=>{tk=0;if(!headings)measure();
  const y=st.scrollTop,nt=bottom-y;let t=nm;
  for(const [pos,title] of headings)if(pos<y+100)t=title;
  {const k=Math.round(377*(1-cl(y/Math.max(1,bottom-H))))/10;if(k!==turn){turn=k;ring.style.strokeDashoffset=k}}
  // Keep the preview in normal flow while distant so its film stays idle.
  const light=lift(H-nt,Math.min(H,height*1.8));
  nx.classList.toggle('pinned',nt<H+40);
  if(nt<H+40){
   // A tall preview needs room to scroll past the top on landscape phones.
   nx.style.bottom=Math.min(0,H-height)+'px';
   nx.style.setProperty('--light',light);
  }
  if(nt<H*.5)t=nm;set(t);ml.classList.toggle('off',nt<H+40||pn3.some((n,i)=>Math.abs(n.getBoundingClientRect().top-stick[i])<30));
  if(aw&&near(aw)){const n=aw.parentNode,r=n.parentNode.getBoundingClientRect(),p=calm?1:cl((parseFloat(getComputedStyle(n).top)-r.top)/(r.height-n.offsetHeight)*1.12-.04),e=p*p*(3-2*p);wk.style.transform='scale('+Math.pow(.2,e)+')';aw.style.setProperty('--p',e);const m=$$('.rl0 em',aw);m[0].classList.toggle('on',e<.5);m[1].classList.toggle('on',e>=.5);wk.dataset.at=e<.34?0:e<.8?1:2;$$('.say span',aw).forEach((x,k)=>x.classList.toggle('on',k===(e<.34?0:1)))}
  if(rm&&near(rm)){const n=rm.closest('.pin'),r=n.parentNode.getBoundingClientRect(),p=calm?.4:cl((parseFloat(getComputedStyle(n).top)-r.top)/(r.height-n.offsetHeight)),a=p<.54?0:p<.78?1:2;rm.dataset.at=a;rm.dataset.n=1+Math.min(5,Math.floor(cl(p/.4)*5+.001));$$('.say span',rm.parentNode).forEach((x,k)=>x.classList.toggle('on',k===a))}
  for(const f of tn){if(phone.matches||!near(f))continue;const n=f.parentNode,r=n.parentNode.getBoundingClientRect();win(f,calm?1:cl((parseFloat(getComputedStyle(n).top)-r.top)/(r.height-n.offsetHeight)))}
  if(si&&near(si))site();if(hz?._sc&&near(hz))hz._sc()};
 const schedule=()=>{if(!tk)tk=requestAnimationFrame(sc)};
 const resize=new ResizeObserver(()=>{headings=null;schedule()});
 for(const el of [sheet,nx,st])resize.observe(el);
 on(st,'scroll',schedule,{passive:true});schedule();
 off.push(()=>{resize.disconnect();cancelAnimationFrame(tk)});

 /* steps */
 $$('.steps',st).forEach(f=>{const b=$$('.ls button',f),g=[...$('.sg0',f).children];let i=0,auto=!calm,vis=false,t0=0,raf=0,el=0;const T=()=>g[i].classList.contains('film')?6400:3300;
  const go=(k,u)=>{if(u){auto=false;b.forEach(x=>$('i',x).style.setProperty('--p',0))}if(k===i&&!u)return;b[i].removeAttribute('aria-current');g[i].classList.remove('on');$('i',b[i]).style.setProperty('--p',0);i=k;b[i].setAttribute('aria-current','step');g[i].classList.add('on');el=0;if(g[i].dataset.one)Q.replay(g[i]);if(u)$('i',b[i]).style.setProperty('--p',1);if(u)snd.ui('detent')};
  const run=t=>{raf=0;if(!vis||!auto)return;el+=Math.min(60,t-t0);t0=t;if(!document.hidden){$('i',b[i]).style.setProperty('--p',Math.min(1,el/T()));if(el>T())go((i+1)%b.length)}raf=requestAnimationFrame(run)};
  f._go=go;b.forEach((x,k)=>{x.onclick=()=>go(k,1);x.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(k+d+b.length)%b.length;b[n].focus();go(n,1)}}});
  seen(f,v=>{vis=v;if(v&&g[i].dataset.one&&!calm){el=0;Q.replay(g[i])}if(v&&!raf){t0=performance.now();raf=requestAnimationFrame(run)}});off.push(()=>cancelAnimationFrame(raf))});

 /* what I saw: each row opens the step that answers it */
 $$('.saw button',st).forEach(b=>b.onclick=()=>{const f=$('.steps',st);f._go(+b.dataset.k,1);const r=f.getBoundingClientRect();st.scrollTo({top:st.scrollTop+r.top-(st.clientHeight-r.height)/2,behavior:calm?'auto':'smooth'})});

 /* the event: scrolling down moves it sideways. A sideways swipe, a drag or the arrow keys do too */
 if(hz){const f=$('.strip',hz),t=$('.tr3',f),w=$('.tw3',f),p=$('.pg3 i',f),c=$$('.s3',w);let M=0,x=0,x0=null,s0=0,v=0,lx=0,lt=0,raf=0,last=0;
  const put=k=>{x=k*M;const z=t.clientWidth/w.scrollWidth;p.style.width=z*100+'%';p.style.left=k*(1-z)*100+'%';f.classList.toggle('a0',x<4);f.classList.toggle('a1',x>M-4);const n=Math.round(k*(c.length-1));if(n!==last){last=n;if(x0!==null)snd.ui('detent',undefined,.6)}};
  hz._sc=()=>{if(calm){put(M?t.scrollLeft/M:0);return}const r=hz.getBoundingClientRect(),k=cl((parseFloat(getComputedStyle(f.parentNode).top)-r.top-50)/Math.max(1,M));put(k);w.style.transform='translate3d('+-x+'px,0,0)'};
  const fit=()=>{M=Math.max(0,w.scrollWidth-t.clientWidth);if(!calm)hz.style.height=f.parentNode.offsetHeight+M+120+'px';hz._sc()};{const ro=new ResizeObserver(fit);ro.observe(t);ro.observe(w);off.push(()=>ro.disconnect())}
  if(calm)on(t,'scroll',hz._sc,{passive:true});else{
  on(t,'wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();st.scrollTop+=e.deltaX}},{passive:false});
  t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();st.scrollBy({top:d*(c[1].offsetLeft-c[0].offsetLeft),behavior:'smooth'})}};
  t.onpointerdown=e=>{if(e.button)return;x0=lx=e.clientX;s0=st.scrollTop;v=0;lt=e.timeStamp;cancelAnimationFrame(raf);if(e.pointerType==='mouse'){e.preventDefault();t.focus({preventScroll:true})}};
  on(window,'pointermove',e=>{if(x0===null)return;if(Math.abs(e.clientX-x0)>4)f.classList.add('dg');if(!f.classList.contains('dg'))return;st.scrollTop=s0-(e.clientX-x0);const d=Math.max(1,e.timeStamp-lt);v=.7*v+.3*(lx-e.clientX)/d;lx=e.clientX;lt=e.timeStamp});
  const up=e=>{if(x0===null)return;const g0=f.classList.contains('dg');x0=null;f.classList.remove('dg');if(!g0||e.type==='pointercancel'||e.timeStamp-lt>80)return;let q=performance.now(),y=st.scrollTop;const g=n=>{const d=Math.min(32,n-q);q=n;y+=v*d;st.scrollTop=y;v*=Math.exp(-d/260);if(Math.abs(v)>.02)raf=requestAnimationFrame(g)};raf=requestAnimationFrame(g)};
  on(window,'pointerup',up);on(window,'pointercancel',up);on(st,'wheel',()=>cancelAnimationFrame(raf),{passive:true})}
  off.push(()=>cancelAnimationFrame(raf))}

 /* pick a side: the room takes your team's colour */
 $$('.ipl',st).forEach(f=>{const b=$$('button',f),n=$('.ipn',f.parentNode),c=document.createElement('canvas'),A=[0,0];c.className='gl';c.setAttribute('aria-hidden','true');f.prepend(c);const sp=A.map((_,k)=>Q.spring(v=>A[k]=v,60,15));
  lights.push(Light.add(c,()=>({fields:[{pal:'kp',x:.5,y:.5,w:.62,h:.72,a:.7*(1-Math.min(1,Math.max(0,A[0])+Math.max(0,A[1]))),seed:4,sg:1},{pal:'mi',x:.5,y:.5,w:.78,h:.9,a:Math.max(0,A[0]),seed:6,sg:-1},{pal:'dc',x:.5,y:.5,w:.78,h:.9,a:Math.max(0,A[1]),seed:9,sg:1}],mx:.5,my:.5,push:0}),.4));
  b.forEach((x,k)=>x.onclick=e=>{e.stopPropagation();b.forEach((y,j)=>y.setAttribute('aria-pressed',j===k));sp.forEach((s,j)=>s.set(j===k?.95:0));n.textContent='You’re sweating for '+['Mumbai','Delhi'][k];(k?[67,71,74]:[72,76,79]).forEach((m,i)=>snd.key(NOTE(m),{g:.14,at:i*.06}))})});

 /* before and after: slides to the middle by itself, then it is yours */
 $$('.wipe',st).forEach(w=>{const r=$('input',w),l=$$('.ab2 span',w.closest('figure'));let mine=false,ed=0;const sp=Q.spring(v=>{w.style.setProperty('--x',v+'%');l.forEach((x,i)=>x.classList.toggle('on',i?v<=50:v>50))},210,27);sp.set(100,1);
  const to=v=>{sp.set(v);r.value=v;const e=v<=1?-1:v>=99?1:0;if(e!==ed){ed=e;if(e)snd.ui('detent')}};
  r.addEventListener('input',()=>{mine=true;to(+r.value)});w.addEventListener('pointerdown',()=>w.classList.add('dg'));['pointerup','pointercancel','pointerleave'].forEach(x=>w.addEventListener(x,()=>w.classList.remove('dg')));
  seen(w,v=>{if(v&&!mine)setTimeout(()=>mine||to(innerWidth<768?60:46),260)},.7)});

 /* switch */
 $$('.flip',st).forEach(f=>{const b=$$('.sw2 button',f),m=$$('.fr2 img',f),p=$('.sw2 i',f);let i=0,auto=!calm,vis=false;const go=(k,u)=>{i=k;b.forEach((x,j)=>x.setAttribute('aria-pressed',j===k));m.forEach((x,j)=>x.classList.toggle('on',j===k));p.style.width=b[k].offsetWidth+'px';p.style.transform='translateX('+b[k].offsetLeft+'px)';if(u){auto=false;snd.ui('detent')}};b.forEach((x,k)=>x.onclick=()=>go(k,1));$('.fr2',f).onclick=()=>go((i+1)%m.length,1);p.style.transition='none';go(0);requestAnimationFrame(()=>requestAnimationFrame(()=>p.style.transition=''));on(window,'resize',()=>go(i));
  seen(f,v=>vis=v);const t=setInterval(()=>{if(auto&&vis&&!document.hidden)go((i+1)%m.length)},f.classList.contains('rg')?4200:2600);off.push(()=>clearInterval(t))});

 /* shared images */
 $$('.fan',st).forEach(f=>{const b=$$('button',f);let o=[0,1,2];const put=()=>{const P=[['0px','0px','0deg',1,3],['58%','2%','5deg',.86,2],['-58%','2%','-5deg',.86,1]];o.forEach((k,j)=>{const s=b[k].style,p=P[j];s.setProperty('--tx',p[0]);s.setProperty('--ty',p[1]);s.setProperty('--ro',p[2]);s.setProperty('--sc',p[3]);s.setProperty('--z',p[4]);b[k].setAttribute('aria-pressed',!j)})};put();b.forEach((x,k)=>x.onclick=e=>{const j=o.indexOf(k);if(!j)return;e.stopPropagation();[o[0],o[j]]=[o[j],o[0]];put();snd.ui('detent')})});

 /* the bill: reads itself once, then follows the pointer */
 $$('.bill',st).forEach(f=>{const li=$$('.bl li',f),hl=$('.hl',f);let mine=false,done=false;const at=(x,u)=>{f.classList.toggle('act',!!x);li.forEach(l=>l.classList.toggle('on',l===x));if(x){hl.style.setProperty('--t',x.style.getPropertyValue('--y'));hl.style.setProperty('--h',x.style.getPropertyValue('--g'));if(u)snd.ui('detent')}};
  li.forEach(x=>{const h=()=>{mine=true;at(x,1)};if(fine)x.onpointerenter=h;x.onclick=h;x.onfocus=()=>x.matches(':focus-visible')&&h()});$('.bl',f).onpointerleave=()=>fine&&at(null);
  seen(f,async v=>{if(!v||done||calm)return;done=true;await wait(500);for(const x of li){if(mine||!f.isConnected)return;at(x);await wait(x===li[5]?1500:820)}if(!mine)at(null)},.6)});

 /* scratch */
 $$('.scr',st).forEach(f=>{const cd=$('.cd',f),cv=$('.ft',f),x=cv.getContext('2d'),pic=$('.pg>img',f),ag=$('.cap-b',f.closest('figure'));let last=null,won=false,n=0;const hit=new Set();
  const coat=()=>{const s=cd.clientWidth*2;if(!s)return;cv.width=cv.height=s;x.globalCompositeOperation='source-over';x.drawImage(pic,194,748,287,287,0,0,s,s);x.globalCompositeOperation='destination-out';x.lineCap=x.lineJoin='round';won=false;last=null;n=0;hit.clear();cd.classList.remove('won');ag.hidden=true};pic.addEventListener('load',coat);if(!pic.dataset.src&&pic.complete&&pic.naturalWidth)coat();
  const P=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.x)/r.width*cv.width,y:(e.clientY-r.y)/r.height*cv.height}};
  const rub=e=>{if(won)return;const p=P(e);if(last){x.lineWidth=cv.width*.17;x.beginPath();x.moveTo(last.x,last.y);x.lineTo(p.x,p.y);x.stroke();n+=Math.hypot(p.x-last.x,p.y-last.y);if(n>cv.width*.12){n=0;snd.ui('detent',e.clientX,.55)}const d=Math.max(1,Math.hypot(p.x-last.x,p.y-last.y)/(cv.width/12));for(let k=0;k<=d;k++){const a=(last.x+(p.x-last.x)*k/d)/cv.width*10|0,b=(last.y+(p.y-last.y)*k/d)/cv.height*10|0;for(const[i,j]of[[0,0],[0,-1],[0,1]])if(a>=0&&a<10&&b+j>=0&&b+j<10)hit.add(a+','+(b+j))}if(hit.size>58)win()}last=p};
  const win=()=>{won=true;cd.classList.add('won');ag.hidden=false;[72,76,79,84].forEach((m,i)=>snd.key(NOTE(m),{g:.16,at:i*.07}))};
  cd.onpointerdown=e=>{cd.setPointerCapture(e.pointerId);last=null;rub(e)};cd.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)rub(e)};cd.onpointerleave=()=>last=null;cd.onpointerup=()=>last=null;ag.onclick=coat});
});
Q.opts({layout});return{layout}})();
