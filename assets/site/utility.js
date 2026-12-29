(window.AppStudies||={}).utility=(()=>{
const sc=(h,p)=>'<section class="sc" data-r><h2>'+h+'</h2><div class="bd"><p>'+p+'</p></div></section>';
function utilityPage(id){
 const wiz=id==='wiz',prefix=wiz?'wiz-':'pw-',app=Data.apps.find(b=>b.id===id);
 const panel=(key,alt,h=1944)=>'<button type="button" aria-label="Enlarge: '+alt+'"><img src="'+Data.src('fit-'+prefix+key)+'" data-full="'+Data.url(prefix+key)+'" alt="'+alt+'" width="'+(wiz?1280:1856)+'" height="'+(wiz?h:2192)+'"></button>';
 const plate=(style,...views)=>'<figure data-r><div class="pl '+style+'">'+views.join('')+'</div></figure>';
 const content=wiz?
 plate('lead',panel('colour-dark','Bedroom light set to blue at 51% brightness, with a colour wheel and eight swatches'))+
 sc('The phone can stay put','I wanted to dim the lights while working at my Mac without picking up my phone. I built WizBar to talk directly to my WiZ bulbs over Wi-Fi. I can change the light from the menu bar or use a keyboard shortcut from any app.')+
 plate('pair',panel('named-dark','Warm white at 2700 K in dark mode'),panel('daylight-light','Daylight at 4200 K in light mode'))+
 sc('Switching rooms','The bedroom bulb can change colour. The desk light can only dim. When I switch bulbs, the panel shows just the controls that work for that light, and the keyboard shortcuts follow along.')+
 plate('pair last',panel('bulb-picker-light','Bulb picker with the bedroom selected and desk and living room saved',1672),panel('dimmable-white-light','Desk light with brightness and a Night preset',1160)):
 plate('lead',panel('overview','PortWatch showing six local services with AnyChords selected on port 5288'))+
 sc('Which project is still running?','When I start a local server and get “address already in use”, the error gives me a port number. What I need is a project name. I built PortWatch so I can paste the error into a Mac menu bar app and see what’s running there.')+
 plate('pair',panel('hosts','Two projects using port 5288 on different addresses'),panel('details','AnyChords process details, uptime and memory use'))+
 sc('Two projects, one port','Here, AnyChords and First Principles both use port 5288 on different addresses. I can check the details before stopping AnyChords. PortWatch checks the port again and shows me what’s still running.')+
 plate('pair night',panel('confirm','Confirmation before stopping the AnyChords process'),panel('result','The other process is still listening on port 5288'))+
 plate('pair last',panel('empty','No service is listening on port 3000'),panel('watch','Waiting for port 3000 in the menu bar'));
 return '<header class="hd">'+Data.now(prefix+'icon')+'<div><h1>'+app.name+'</h1><p class="dek">'+app.line+'</p></div></header>'+content;
}
return {page:utilityPage};

})();

AppStudies.port=AppStudies.wiz=AppStudies.utility;
