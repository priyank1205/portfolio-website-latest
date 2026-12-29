/* Retakes the pictures at the end of the CEDA studies and YouTube Summary. Each one is a photo of a real page, and pressing
   it turns it into that page, so the two have to match. Run it whenever the top of one of those pages changes:
   serve the site, then  node src/tools/ends.mjs http://localhost:8901   and build again. Needs Google Chrome.
   It also writes src/ends.json: where each piece sits in its picture, as a part of the picture's width. */
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const base=(process.argv[2]||'http://localhost:8901').replace(/\/$/,''),S=path.dirname(import.meta.dirname),W=1440,H=900;
// [what, how it lines up, the piece it sits inside, what moves in its place]. t: text from its left, c: text from its middle, b: a box
const STUDY=[['.hd h1','t'],['.hd .dek','t'],['.hd .fx','t'],['.lead','b'],['.lead .film','b',3]];
const PAGES={
 ag:['ag-study','/projects/ecometer-agrimarket.html',STUDY],
 sedp:['sedp-study','/projects/sedp-dashboard.html',STUDY],
 land:['yt-land','/projects/youtube-summary.html#landing-page',[['.lh h1','c'],['.lh p','c'],['.hero-actions','c'],['.lh small','c'],['.stg','b'],['.stg .moon img','b',4,'.stg .moon'],['.stg .pw','b',4]]],
};
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ends-')),wait=t=>new Promise(r=>setTimeout(r,t));
const chrome=spawn(process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','about:blank'],{stdio:'ignore'});
try{
 let tab;for(let i=0;i<100&&!tab;i++){await wait(150);try{const port=fs.readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0];tab=(await(await fetch('http://127.0.0.1:'+port+'/json')).json()).find(t=>t.type==='page')}catch{}}
 const ws=new WebSocket(tab.webSocketDebuggerUrl),asked=new Map();let n=0;await new Promise(r=>ws.onopen=r);
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(asked.has(d.id)){const[ok,no]=asked.get(d.id);asked.delete(d.id);d.error?no(Error(d.error.message)):ok(d.result)}};
 const send=(method,params={})=>new Promise((ok,no)=>{asked.set(++n,[ok,no]);ws.send(JSON.stringify({id:n,method,params}))});
 const run=async f=>{const r=await send('Runtime.evaluate',{expression:'('+f+')()',awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description);return r.result.value};
 await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1.25,mobile:false});
 // with less motion asked for, every product waits on its first screen, which is where the live one starts too
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 const out={};
 for(const[id,[name,url,list]]of Object.entries(PAGES)){
  await send('Page.navigate',{url:'about:blank'});await send('Page.navigate',{url:base+url});await wait(5000);
  // no scrollbar and no blur at the bottom edge. The light goes too: the live page's fades in after it has arrived
  out[id]=await run(`()=>{const at=${JSON.stringify(id==='land'?'#land':'.st')},page=document.querySelector(at);page.insertAdjacentHTML('beforeend','<style>.st :is(.gl,.gn),.st>.melt{visibility:hidden!important}.st{scrollbar-width:none;scrollbar-gutter:auto}</style>');
   const go=page.querySelector('.pp0 path');if(go)go.setAttribute('d','M4 2.500h3v11H4zM9.500 2.500h3v11h-3z');
   return ${JSON.stringify(list)}.map(([s,how,i,whole])=>{const e=page.querySelector(s),r=e.getBoundingClientRect(),z=v=>+(v/${W}).toFixed(5);
    return[s,how,z(r.x+(how==='c'?r.width/2:0)),z(r.y),how==='b'?z(r.width):z(parseFloat(getComputedStyle(e).fontSize)),...(i==null?[]:[i]),...(whole?[whole]:[])]})}`);
  await wait(400);
  fs.writeFileSync(S+'/../assets/site/img/'+name+'.webp',Buffer.from((await send('Page.captureScreenshot',{format:'webp',quality:86})).data,'base64'));
  console.log(name,out[id].length,'pieces');
  // the summary panel by itself, all of it, which holds the live one's place while it loads
  if(id==='land'){
   await send('Emulation.setDeviceMetricsOverride',{width:W,height:1400,deviceScaleFactor:2,mobile:false});await wait(1500);
   const c=await run(`()=>{const r=document.querySelector('.stg .ytp').getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,scale:1}}`);
   fs.writeFileSync(S+'/../assets/site/img/yt-land-panel.webp',Buffer.from((await send('Page.captureScreenshot',{format:'webp',quality:82,clip:c})).data,'base64'));
  }
 }
 fs.writeFileSync(S+'/ends.json','{\n'+Object.entries(out).map(([k,v])=>' "'+k+'":'+JSON.stringify(v)).join(',\n')+'\n}\n');
 ws.close();
}finally{chrome.kill();await new Promise(r=>chrome.once('exit',r));fs.rmSync(dir,{recursive:true,force:true,maxRetries:10,retryDelay:200})}
