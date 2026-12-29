(window.AppStudies||={}).etymo=(()=>{
// These are the cards Etymo exports from its Share sheet.
const words=[
 ['Sugar','Sugar cane and cubes. A Sanskrit word for gravel also named something sweet.'],
 ['Coffee','Coffee cherries. In Ottoman Turkish, one word named both the drink and the café.'],
 ['Orange','Sweet orange. English named the fruit over a century before the colour.'],
 ['Tea','A cup and tea leaves. Tea once rhymed with pay.'],
 ['Shampoo','A glass bottle. The name on the bottle began as a Hindi command to knead.'],
 ['Jungle','Tropical forest. A Sanskrit ancestor of jungle described dry land with few trees.'],
 ['Avatar','Lotus flower. A player’s digital self takes its name from a deity’s descent to earth.']
];
const arrow=label=>`<button type="button" aria-label="${label} word"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10h13M11 4.5l5.5 5.5L11 15.5"/></svg></button>`;
const count=i=>`${words[i][0]} · ${i+1} of ${words.length}`;
const offset=(i,current)=>(i-current+words.length+3)%words.length-3;
function deck(){
 const cards=words.map(([word,desc],i)=>{
  const pos=offset(i,0),art=i?'etymo-'+word.toLowerCase():'app-etymo';
  const source=Math.abs(pos)<=1?`src="${Data.url('fit-'+art)}" data-full="${Data.url(art)}"`:`src="${Data.src(art)}" fetchpriority="low"`;
  return `<button class="ey-card" type="button" data-pos="${pos}" ${i?'tabindex="-1" aria-hidden="true"':'data-zoom'}>
   <img draggable="false" width="1080" height="1350" ${source} alt="${word}. ${desc}">
  </button>`;
 }).join('');
 return `<figure><div class="pl lead ey-deck" role="group" aria-label="Illustrated word cards">
  <div class="ey-stack">${cards}</div>
  <div class="ey-pager">${arrow('Previous')}<span aria-live="polite" aria-atomic="true">${count(0)}</span>${arrow('Next')}</div>
 </div><figcaption>Each entry folds into a card you can save or share.</figcaption></figure>`;
}
const screens={
 main:'The word sugar, its illustration and a timeline beginning with the Sanskrit śárkarā',
 map:'Seven stops from the Indian subcontinent to England on a map of the word’s journey',
 family:'The family tree connects sugar to Hindi śakkar, Spanish azúcar and English saccharine',
 latin:'The Etymonline timeline shows Medieval Latin succarum between Arabic and Old French',
 italian:'The Wiktionary timeline shows Old Italian zucchero between Arabic and Old French',
 universe:'Seven illustrated words connected through languages in the Word universe'
};
function plate(rows,caption){
 const pictures=rows.map(([key],i)=>{
  const m='etymo-m-'+key,d='etymo-d-'+key;
  return `<button type="button" data-zoom ${i?'hidden':''} aria-label="Enlarge image. ${screens[key]}"><picture>
   <source media="(max-width:760px)" srcset="${Data.url(m)}" width="${Data.Z[m][0]}" height="${Data.Z[m][1]}">
   <img loading="lazy" src="${Data.url(d)}" width="${Data.Z[d][0]}" height="${Data.Z[d][1]}" alt="${screens[key]}">
  </picture></button>`;
 }).join('');
 const options=rows.length===1?'':`<div class="ey-options" role="group" aria-label="${rows[0][0]==='map'?'View':'Source'}">${rows.map(([,label],i)=>`<button type="button" aria-pressed="${!i}">${label}</button>`).join('')}</div>`;
 return `<figure data-r><div class="pl ey-plate ey-${rows[0][0]}">${options}${pictures}</div><figcaption>${caption}</figcaption></figure>`;
}
const sc=(heading,copy)=>`<section class="sc" data-r><h2>${heading}</h2><div class="bd"><p>${copy}</p></div></section>`;
function page(){
 const app=Data.apps.find(a=>a.id==='etymo');
 return `<header class="hd"><div><h1>${app.title}</h1><p class="dek">I built Etymo, an illustrated dictionary that lets you follow a word from one language to the next and see where its story comes from.</p></div>
 <dl class="fx"><div><dt>Role</dt><dd>Design and code, with AI</dd></div><div><dt>Library</dt><dd>Seven illustrated entries</dd></div><div><dt>Platform</dt><dd>Web app</dd></div></dl></header>`
 +deck()
 +sc('What does sugar have in common with gravel?','Both come in little grains. In Sanskrit, śárkarā could mean either one. That’s the detail I’d want to tell a friend, so I gave it a place right under the timeline. I kept the original scripts above it so you can see the word change shape as you read.')
 +plate([['main']],'The first stop on the way to sugar. Each stop has a story, a note on what changed and its sources.')
 +sc('Where did it travel?','I could follow the changes in spelling and still have no sense of how far the word had travelled. I added a map for that question, and a family tree for the next one. How close is the sugar in my tea to the Hindi word śakkar?')
 +plate([['map','Map'],['family','Family tree']],'The map shows approximate regions. The tree follows the branches into other words.')
 +sc('Two routes into French','One source takes sugar through Medieval Latin. Another takes it through Old Italian. A single line would make that choice for the reader, so I let each source draw its own timeline. Switch between the two and watch the step before Old French.')
 +plate([['latin','Etymonline'],['italian','Wiktionary']],`<span>Adapted from <a class="u" href="https://www.etymonline.com/word/sugar">Etymonline</a> and <a class="u" href="https://en.wiktionary.org/wiki/sugar#English">Wiktionary contributors</a> (<a class="u" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>).</span>`)
 +sc('From sugar to coffee','The best part of looking up a word is stumbling across another one. I brought the illustrations back at the scale of the whole library. Follow the line from sugar to Arabic and you’ll find coffee a step away.')
 +plate([['universe']],'The Word universe connects entries through the languages they’ve passed through.');
}
function mount(lead){
 const cards=[...lead.querySelectorAll('.ey-card')],stack=lead.querySelector('.ey-stack');
 const [prev,next]=lead.querySelectorAll('.ey-pager button');
 let current=0,start;
 function show(index){
  const focused=cards.includes(document.activeElement);
  current=(index+cards.length)%cards.length;
  cards.forEach((card,i)=>{
   const active=i===current;
   card.dataset.pos=offset(i,current);
   if(Math.abs(card.dataset.pos)<=1)Q.fill(card.querySelector('img'),'high');
   card.tabIndex=active?0:-1;
   card.toggleAttribute('data-zoom',active);
   card.setAttribute('aria-hidden',!active);
  });
  if(focused)cards[current].focus({preventScroll:true});
  lead.querySelector('.ey-pager span').textContent=count(current);
 }
 prev.onclick=()=>show(current-1);
 next.onclick=()=>show(current+1);
 lead.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   show(current+(e.key==='ArrowLeft'?-1:1));
  }
 };
 cards.forEach((card,i)=>card.onclick=e=>{
  if(i!==current){e.stopPropagation();show(i)}
 });
 stack.onpointerdown=e=>{start=e.clientX};
 stack.onpointercancel=()=>{start=null};
 stack.onpointerup=e=>{
  if(start!=null&&Math.abs(e.clientX-start)>36){
   show(current+(e.clientX<start?1:-1));
   const suppress=e=>e.stopPropagation();
   stack.addEventListener('click',suppress,{capture:true,once:true});
   setTimeout(()=>stack.removeEventListener('click',suppress,true),300);
  }
  start=null;
 };
}
document.addEventListener('q-paint',e=>{
 if(e.detail!=='etymo')return;
 mount(document.querySelector('.ey-deck'));
 document.querySelectorAll('.ey-options').forEach(group=>{
  const buttons=[...group.querySelectorAll('button')];
  buttons.forEach((button,i)=>button.onclick=()=>{
   buttons.forEach(el=>el.setAttribute('aria-pressed',el===button));
   group.parentNode.querySelectorAll('[data-zoom]').forEach((el,k)=>el.hidden=i!==k);
  });
 });
});
return {page};
})();
