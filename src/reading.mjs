// Reuse the interactive layouts' prose without instantiating demos or loading their media.
// The layout factories register browser events, which aren't needed for static rendering.
export function readingCopy(Data,w,key,source){
 const render=new Function('Data','Q','document','window','innerWidth','Light','navigator',
  source+'\nreturn '+(key?'AppStudy.page':'Study.layout'));
 const layout=render(Data,{...Data,opts(){}},{addEventListener(){}},{},1280,{},{});
 const list=key?Data.apps:Data.W,next=list[(list.indexOf(w)+1)%list.length];
 const html=key?layout(w.id):layout(w,next);
 const intro=html.match(/<h1>.*?<\/h1>\s*<p class="dek">.*?<\/p>/s)?.[0];
 // The shared prose sections contain paragraphs and definition lists, never nested sections.
 const sections=html.match(/<section class="sc(?: [^"]*)?"[^>]*>.*?<\/section>/gs)||[];
 if(!intro||!sections.length||sections.length!==(html.match(/<h2>/g)||[]).length)
  throw Error('Check reading layout for '+w.name);
 return '<main id="reading-copy"><a href="/">Priyank Agarwal</a><article><p>'+w.name+'</p>'+intro+
  sections.join('').replace(/<section [^>]+>/g,'<section>')+
  '</article><a href="/projects/'+next.u+'.html">Next project: '+next.name+'</a></main>';
}
