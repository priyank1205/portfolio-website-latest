(window.AppStudies||={}).body=(()=>{
// Two renders from the atlas, with the same camera and different layer settings.
function layer(name,cls){
 const small='compact-body-'+name;
 return `<picture><source media="(max-width:760px)" srcset="${Data.url(small)}">${Data.now('fit-body-'+name,cls,'fetchpriority="high"')}</picture>`;
}
function cutaway(){
 return `<figure><div class="pl lead lb-lead">
  <div class="lb-view">
   <div class="lb-scene" role="img" aria-label="A view of the chest with the lungs and heart visible on the left and the same rib cage on the right">
    ${layer('cutbones','lb-bones')}${layer('cutlayers','lb-chest')}
   </div>
   <div class="lb-key" aria-hidden="true"><span>Chest</span><span>Skeleton</span></div>
   <input type="range" min="0" max="100" value="58" aria-label="Reveal the chest over the skeleton" aria-describedby="lb-help">
   <div class="lb-divider" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7l-5 5 5 5m6-10 5 5-5 5"/></svg></div>
  </div>
 </div><figcaption id="lb-help">Drag the divider to see how the lungs sit inside the rib cage.</figcaption></figure>`;
}
const section=(title,copy)=>`<section class="sc" data-r><h2>${title}</h2><div class="bd"><p>${copy}</p></div></section>`;
function gallery(name,rows,caption){
 const pictures=rows.map(([id,,alt],i)=>{
  const m='body-mob'+id,d='body-desk'+id;
  return `<button type="button" data-zoom ${i?'hidden':''} aria-label="Enlarge image. ${alt}"><picture>
   <source media="(max-width:760px)" srcset="${Data.url(m)}" width="${Data.Z[m][0]}" height="${Data.Z[m][1]}">
   <img loading="lazy" src="${Data.url(d)}" alt="${alt}" width="${Data.Z[d][0]}" height="${Data.Z[d][1]}">
  </picture></button>`;
 }).join('');
 return `<figure data-r><div class="pl lb-gallery lb-${rows[0][0]}">
  <div class="lb-switch" role="group" aria-label="${name}">${rows.map(([,label],i)=>`<button type="button" aria-pressed="${!i}">${label}</button>`).join('')}</div>
  ${pictures}
 </div><figcaption>${caption}</figcaption></figure>`;
}
function page(){
 const app=Data.apps.find(a=>a.id==='body');
 return `<header class="hd"><div><h1>${app.title}</h1>
 <p class="dek">I could point to a lung on a diagram. I wanted to see where the oxygen went next. I built The Living Body, a 3D atlas with guided journeys through the body.</p></div>
 <dl class="fx"><div><dt>Role</dt><dd>Design and code, with AI</dd></div><div><dt>Project</dt><dd>Educational prototype</dd></div><div><dt>Platform</dt><dd>Web app</dd></div></dl></header>`
 +cutaway()
 +section('Finding your bearings','With all eleven layers on, it’s hard to pick out a single organ. I open the atlas with four layers visible and just a few landmarks. As you move in closer, the labels stay attached to the parts they name.')
 +gallery('Atlas views',[
  ['atlas','Whole body','The anatomy atlas with the trachea, lungs and diaphragm labelled'],
  ['angle','Chest','An angled view of the chest with the lungs visible through the ribs']
 ],'You can start The First Breath while the lungs are still in view.')
 +section('A change of scale','How do you show oxygen crossing the wall of an air sac? I put the 3D model away and drew two arrows moving in opposite directions. Each step tells you where you are, so you can follow the same breath all the way into a cell.')
 +gallery('Stages of The First Breath',[
  ['exchange','Air sac','Two arrows show gases crossing a thin barrier in opposite directions'],
  ['6','Blood cell','Oxygen travels with red blood cells through a capillary'],
  ['8','Inside a cell','A schematic of a mitochondrion and the last step of the journey']
 ],'Three of the eight stages in The First Breath. You can pause, replay a step or open its source.')
 +section('Why am I still out of breath?','I built a walking experiment around the few seconds after a walk ends. Start a brisk walk, then stop. The shaded strip on the chart ends the moment you stop walking. The three lines keep going, so you can see which ones settle first.')
 +gallery('Walking experiment',[
  ['rest','At rest','The walking experiment at rest, before the first step'],
  ['walk','Walking','The model’s response to a brisk walk'],
  ['recover','Recovery','The response curves continue after the walking interval ends']
 ],'<span>This simulation illustrates timing and relative changes. <a class="u" href="/assets/site/body-credits.txt">BodyParts3D credits and licences</a></span>');
}
document.addEventListener('q-paint',e=>{
 if(e.detail!=='body')return;
 const slider=document.querySelector('.lb-view input');
 function position(){
  slider.parentNode.style.setProperty('--split',slider.value+'%');
  slider.setAttribute('aria-valuetext',slider.value+'% chest, '+(100-slider.value)+'% skeleton');
 }
 slider.oninput=position;
 position();
 document.querySelectorAll('.lb-switch').forEach(group=>{
  const pictures=group.parentNode.querySelectorAll('[data-zoom]');
  const buttons=group.querySelectorAll('button');
  buttons.forEach((button,i)=>button.onclick=()=>{
   buttons.forEach((el,j)=>{
    el.setAttribute('aria-pressed',i===j);
    pictures[j].hidden=i!==j;
   });
  });
 });
});
return {page};
})();
