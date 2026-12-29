// Reuse the interactive layouts' prose and first screen for the initial paint.
// The layout factories register browser events, which aren't needed for static rendering.
export function readingCopy(Data,w,key,source){
 const render=new Function('Data','Q','document','window','innerWidth','Light','navigator',
  source+'\nreturn '+(key?'AppStudy':'Study.layout'));
 const layout=render(Data,{...Data,opts(){}},{addEventListener(){}},{},1280,{},{});
 const list=key?Data.apps:Data.W,next=list[(list.indexOf(w)+1)%list.length];
 const html=key?layout.page(w.id):layout(w,next);
 const intro=html.match(/<h1>.*?<\/h1>\s*<p class="dek">.*?<\/p>/s)?.[0];
 // The shared prose sections contain paragraphs and definition lists, never nested sections.
 const sections=html.match(/<section class="sc(?: [^"]*)?"[^>]*>.*?<\/section>/gs)||[];
 if(!intro||!sections.length||sections.length!==(html.match(/<h2>/g)||[]).length)
  throw Error('Check reading layout for '+w.name);
 // Match the final grid, typography and hero while the interaction code loads.
 const article=key?html:html.split('<article class="cs">')[1];
 const lead=article.slice(0,article.indexOf('<section')).replaceAll(' data-r','')
  .replace(/src="data:image[^"]+" data-src="([^"]+)" data-full/g,'src="$1" data-full');
 const utility=key==='utility'?' utility-study '+w.u:'';
 const top='<div class="top"><a href="/'+(key?'#own':'')+'">Back</a><div class="toc"><div class="pill"><span class="pt"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="6"/></svg><span class="now2"><span>'+w.name+'</span></span></span></div></div><a href="/projects/'+next.u+'.html">Next</a></div>';
 const copy='<main id="reading-copy" class="st open"><div class="pg0">'+top+'<article class="cs'+utility+'">'+lead+
  sections.join('').replaceAll(' data-r','')+'</article></div></main>';
 if(key!=='yt')return copy;
 // A hash URL is handled in the browser. Never fetch the tour or gallery here.
 const preview=layout.landing().split('<section')[0]+'</div>';
 return copy+'<script>if(location.hash==="#landing-page"){const el=document.getElementById("reading-copy");el.style.setProperty("--w","1240px");el.innerHTML='+
  JSON.stringify(preview).replaceAll('<','\\u003c')+'}</script>';
}
