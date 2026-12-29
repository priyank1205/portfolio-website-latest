(window.AppStudies||={}).tank=(()=>{
// Adapted from Think Tank’s studio/pictures.js. The wing uses the lesson’s blue airflow lines.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t);
const night = '#0c0c0e';

// Potential flow around an inverted Joukowski aerofoil. Tone shows air speed.
function flow(g, w, h, d, u) {
  const a = .06 + .36 * u, cx = -.09, cy = -.075, R = Math.hypot(1 - cx, cy), K = 2 * R * Math.sin(a + Math.asin(cy / R)), s = 2,
    nx = Math.ceil(w / s) + 2, ny = Math.ceil(h / s) + 2, f = new Float32Array(nx * ny), k = 5.4 / w, ca = Math.cos(a), sa = Math.sin(a);
  for (let j = 0; j < ny; j++) for (let q = 0; q < nx; q++) {
    const x = (q * s - w * .5) * k, y = (h * .5 - j * s) * k, zx = x * ca - y * sa, zy = x * sa + y * ca, re = zx * zx - zy * zy - 4, im = 2 * zx * zy,
      m = Math.hypot(re, im), sr = Math.sqrt((m + re) / 2), si = (im < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (m - re) / 2));
    let X = (zx + sr) / 2 - cx, Y = (zy + si) / 2 - cy;
    const X2 = (zx - sr) / 2 - cx, Y2 = (zy - si) / 2 - cy;
    if (X2 * X2 + Y2 * Y2 > X * X + Y * Y) { X = X2; Y = Y2; }
    const r2 = X * X + Y * Y, r = Math.sqrt(r2);
    f[j * nx + q] = r < R * .6 ? NaN : (Y * ca - X * sa) * (1 - R * R / r2) + K * Math.log(r / R);
  }
  const o = document.createElement('canvas'); o.width = nx; o.height = ny;
  const og = o.getContext('2d'), im = og.createImageData(nx, ny);
  for (let j = 1; j < ny - 1; j++) for (let q = 1; q < nx - 1; q++) {
    const n = j * nx + q, v = Math.hypot(f[n + 1] - f[n - 1], f[n + nx] - f[n - nx]) / (2 * s * k), c = v === v ? clamp((v - .92) * .3) : 0, z = n * 4;
    im.data[z] = im.data[z + 1] = im.data[z + 2] = 255; im.data[z + 3] = c * 190;
  }
  og.putImageData(im, 0, 0);
  g.fillStyle = night; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high'; g.drawImage(o, 0, 0, nx * s, ny * s);
  g.lineWidth = 1.15;
  for (let l = -30; l <= 30; l++) {
    const lv = (l + .5) * .15;
    g.strokeStyle = `rgba(130,193,255,${clamp(.86 - Math.abs(l + .5) * .026, .16)})`; g.beginPath();
    for (let j = 0; j < ny - 1; j++) for (let q = 0; q < nx - 1; q++) {
      const A = f[j * nx + q], B = f[j * nx + q + 1], C = f[(j + 1) * nx + q + 1], E = f[(j + 1) * nx + q];
      if (A !== A || B !== B || C !== C || E !== E) continue;
      const p = [], t = (m, n) => (lv - m) / (n - m);
      if (A > lv !== B > lv) p.push(q + t(A, B), j);
      if (B > lv !== C > lv) p.push(q + 1, j + t(B, C));
      if (E > lv !== C > lv) p.push(q + t(E, C), j + 1);
      if (A > lv !== E > lv) p.push(q, j + t(A, E));
      if (p.length > 3) { g.moveTo(p[0] * s, p[1] * s); g.lineTo(p[2] * s, p[3] * s); }
    }
    g.stroke();
  }
  g.beginPath();
  for (let t = 0; t <= 240; t++) {
    const th = t / 120 * Math.PI, x = cx + R * Math.cos(th), y = cy + R * Math.sin(th), q = x * x + y * y, X = x + x / q, Y = y - y / q;
    g.lineTo(w * .5 + (X * ca + Y * sa) / k, h * .5 - (-X * sa + Y * ca) / k);
  }
  g.fillStyle = g.strokeStyle = '#f6f6f7'; g.fill(); g.lineWidth = 1.5; g.lineJoin = 'round'; g.stroke();
}

// A guitar's A string, plucked: only the part past the fretted point moves. Many instants of one swing, overlaid.
const fretOf = u => Math.round(clamp(u) * 12);
function string(g, w, h, d, u) {
  g.fillStyle = night; g.fillRect(0, 0, w, h);
  const x0 = w * .06, x1 = w * .94, at = n => x1 - (x1 - x0) / 2 ** (n / 12), my = h / 2, held = at(clamp(u) * 12), a = h * .3 * ((x1 - held) / (x1 - x0)) ** .6;
  for (let n = 0; n <= 12; n++) { g.fillStyle = `rgba(130,193,255,${n ? .13 : .4})`; g.fillRect(at(n), h * .17, n ? 1 : 2, h * .66); }
  for (let p = 0; p < 30; p++) {
    const ph = (p + .5) / 30 * Math.PI;
    g.strokeStyle = `rgba(130,193,255,${.16 + .5 * Math.abs(Math.cos(ph)) ** 3})`; g.lineWidth = .9; g.beginPath(); g.moveTo(x0, my); g.lineTo(held, my);
    for (let i = 0; i <= 90; i++) {
      const t = i / 90;
      let y = 0;
      for (let m = 1; m < 7; m++) y += Math.sin(m * Math.PI * .22) / (m * m) * Math.sin(m * Math.PI * t) * Math.cos(m * ph) * .92 ** m;
      g.lineTo(held + (x1 - held) * t, my - y * a * 1.35);
    }
    g.stroke();
  }
  g.fillStyle = '#f6f6f7'; g.beginPath(); g.arc(held, my, 5, 0, 7); g.fill();
  g.beginPath(); g.arc(x1, my, 2.5, 0, 7); g.fill();
}

// A cratered sphere, relit from any direction. The surface is worked out once.
let ground = null;
function moon(g, w, h, d, u) {
  const W = Math.round(w * d), H = Math.round(h * d), r = Math.min(W * .35, H * .4);
  if (ground?.W !== W || ground.H !== H) {
    const N = W * H, z = new Float32Array(N), ht = new Float32Array(N), al = new Float32Array(N), X = W / 2, Y = H / 2;
    const hash = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
    const noise = (x, y, q) => {
      const a = Math.floor(x), b = Math.floor(y), c = Math.floor(q), U = smooth(x - a), V = smooth(y - b), Q = smooth(q - c), l = (m, n, t) => m + (n - m) * t;
      return l(l(l(hash(a, b, c), hash(a + 1, b, c), U), l(hash(a, b + 1, c), hash(a + 1, b + 1, c), U), V), l(l(hash(a, b, c + 1), hash(a + 1, b, c + 1), U), l(hash(a, b + 1, c + 1), hash(a + 1, b + 1, c + 1), U), V), Q);
    };
    const craters = [];
    for (let k = 0; k < 420; k++) { const t = 2 * Math.PI * hash(k, 3, 1), q = .05 + .95 * hash(k, 7, 2), c = Math.sqrt(1 - q * q); craters.push([c * Math.cos(t), c * Math.sin(t), q, .012 + .085 * hash(k, 1, 9) ** 9]); }
    for (let j = 0; j < H; j++) for (let q = 0; q < W; q++) {
      const x = (q - X) / r, y = (j - Y) / r, m = x * x + y * y, n = j * W + q;
      if (m > 1) { z[n] = -1; continue; }
      const Z = Math.sqrt(1 - m); z[n] = Z;
      const sea = smooth(clamp((noise(x * 1.7 + 4.2, y * 1.7 + 8, Z * 1.7 + 2) * .72 + noise(x * 5 + 1, y * 5, Z * 5) * .28 - .4) / .2));
      let e = noise(x * 9, y * 9, Z * 9) * .01 + noise(x * 22, y * 22, Z * 22) * .0055 + noise(x * 48, y * 48, Z * 48) * .0028, b = 0;
      e *= .45 + .55 * sea;
      for (const c of craters) {
        if (Math.abs(x - c[0]) > 1.7 * c[3]) continue;
        const D = Math.hypot(x - c[0], y - c[1], Z - c[2]) / c[3];
        if (D < 1.7) { const R = c[3]; e += D < 1 ? R * .13 * (D * D - 1) + R * .045 : R * .045 * Math.exp(-((D - 1) ** 2) / .07); b += (D < 1 ? .05 : .03) * clamp(R * 25); }
      }
      ht[n] = e; al[n] = .5 + .42 * sea + (noise(x * 30, y * 30, Z * 30) - .5) * .09 + Math.min(.1, b);
    }
    ground = { W, H, z, ht, al };
  }
  const { z, ht, al } = ground, im = g.createImageData(W, H), t = 2.5 - 5 * u, lx = Math.sin(t), ly = -.1, lz = Math.cos(t);
  for (let j = 0; j < H; j++) for (let q = 0; q < W; q++) {
    const n = j * W + q, o = n * 4;
    let v = 0;
    if (z[n] >= 0) {
      const x = (q - W / 2) / r, y = (j - H / 2) / r, ok = z[n] > .12, a = x - (ok ? (ht[n + 1] - ht[n - 1]) * r * .9 : 0), b = y - (ok ? (ht[n + W] - ht[n - W]) * r * .9 : 0),
        L = (a * lx + b * ly + z[n] * lz) / Math.hypot(a, b, z[n]);
      v = (Math.max(0, L) ** .62 * al[n] * 1.02 + .012) * clamp((1 - Math.sqrt(x * x + y * y)) * r);
    }
    im.data[o] = 11 + v * 240; im.data[o + 1] = 11 + v * 238; im.data[o + 2] = 13 + v * 230; im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}

const pictures = {
  flow: { draw: flow, rest: .5, read: u => `Tilted ${Math.round((.06 + .36 * u) * 57.3)}°` },
  string: { draw: string, rest: .42, read: u => { const n = fretOf(u); return `${n ? 'Fret ' + n : 'Open'}, ${Math.round(110 * 2 ** (n / 12))} Hz`; } },
  moon: { draw: moon, rest: .3, read: u => { const t = 2.5 - 5 * u, a = Math.abs(t); return a < .28 ? 'Full moon' : (t > 0 ? ['Waxing gibbous', 'First quarter', 'Waxing crescent'] : ['Waning gibbous', 'Last quarter', 'Waning crescent'])[a < 1.4 ? 0 : a < 1.75 ? 1 : 2]; } },
};

const subjects = [
  ['flow','Wing','Wing tilt','How can a plane fly upside down?'],
  ['string','String','Fret','Why does each fret play a different note?'],
  ['moon','Moon','Phase','Why does the Moon change shape?']
];
const controls=(labels,name)=>'<div class="tt-switch" role="group" aria-label="'+name+'">'+labels.map((l,i)=>'<button type="button" aria-pressed="'+!i+'">'+l+'</button>').join('')+'</div>';
const instrument=()=>`<figure><div class="pl lead tt-stage">
 <div class="tt-instrument">
  <div class="tt-brand"><svg width="21" height="21" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M9.35 1.4a7 7 0 0 0 0 14zM10.65 4.6a7 7 0 0 1 0 14z"/></svg>Think Tank</div>
  <canvas role="img" aria-label="Air flowing around an inverted wing"></canvas>
  <div class="tt-dial"><label for="tt-value">Wing tilt</label><input type="range" id="tt-value" min="0" max="100" value="50"><output for="tt-value">14°</output></div>
 </div>
 ${controls(subjects.map(s=>s[1]),'Illustration')}
 </div><figcaption><span class="tt-question" aria-live="polite">${subjects[0][3]}</span><span>Drag the slider to explore.</span></figcaption></figure>`;
const screens={
 chat:'Group chat pauses after four sample replies from ChatGPT and Claude',
 jump:'A follow-up question from the reader with Claude chosen to speak next',
 first:'Two independent answers about inverted flight, side by side in Debate',
 draft:'ChatGPT combines the first answers into a shared draft',
 challenge:'Both models point out what the draft missed about the roll',
 final:'The revised answer separates the roll from sustained inverted flight',
 ask:'Choosing In depth and asking how a plane can fly upside down',
 answer:'The short answer at the start of the recorded flight lesson',
 roll:'The lesson asks which way the wing will be pushed after a roll',
 result:'Arrows show the air moving up and the wing being pushed down',
 tilt:'The inverted wing tilts and the push changes direction',
 proof:'How we know distinguishes a model, a finding and a calculation'
};
function gallery(rows,caption,dark=false){
 const pictures=rows.map(([key],i)=>`<button data-zoom type="button" ${i?'hidden':''} aria-label="Enlarge ${screens[key]}"><picture>
  <source media="(max-width:760px)" srcset="${Data.url('tank-m-'+key)}" width="${Data.Z['tank-m-'+key][0]}" height="${Data.Z['tank-m-'+key][1]}">
  <img loading="lazy" src="${Data.url('tank-d-'+key)}" width="2440" height="1640" alt="${screens[key]}">
 </picture></button>`).join('');
 return `<figure data-r><div data-series="${rows[0][0]}" class="pl tt-gallery ${dark?'tt-night':''}">${pictures}${rows.length>1?controls(rows.map(r=>r[1]),caption):''}</div><figcaption>${caption}</figcaption></figure>`;
}
const sc=(heading,copy)=>`<section class="sc" data-r><h2>${heading}</h2><div class="bd"><p>${copy}</p></div></section>`;
function page(){
 const app=Data.apps.find(a=>a.id==='tank');
 return `<header class="hd"><div><h1>${app.title}</h1><p class="dek">I built Think Tank to ask several AI models the same question, see where their answers differ and try the explanation for myself.</p></div>
 <dl class="fx"><div><dt>Role</dt><dd>Design and code, with AI</dd></div><div><dt>Runs</dt><dd>Locally in the browser</dd></div><div><dt>Platform</dt><dd>Web app</dd></div></dl></header>`
 +instrument()
 +sc('One question, four ways in','Sometimes I want a quick explanation. Sometimes I want to hear a few models talk it through, debate it or test competing answers in depth. I put that choice above the question. Before I send it, I can see who will take part and how many calls it could use.')
 +gallery([['ask','Question'],['answer','Short answer']],'A question about flight and the opening of a recorded lesson.')
 +sc('Group chat','I wanted to be able to interrupt. When Claude asks what happens just after the roll, I can jump in and ask which way the air moves. The controls beside my message let me choose who answers next and how many replies I want before the group pauses again.')
 +gallery([['chat','The conversation'],['jump','Jump in']],'In this sample conversation, I give Claude the next turn and ask for two replies.')
 +sc('Debate','A good challenge can change the answer. Here, the first draft explains how a plane stays upside down but skips the moment it rolls over. I designed the pauses between rounds so I can read the models’ independent answers, point out a gap and see what the writer changes.')
 +gallery([['first','Answers'],['draft','Draft'],['challenge','Challenges'],['final','Revision']],'An illustrative debate. The revision explains what the pilot has to change after the roll.')
 +sc('Make a prediction','If the curve on top of a wing is what keeps a plane up, how can it fly upside down? In the lesson, the plane rolls over and pauses. You pick which way the wing will be pushed. A gold line marks the original top edge so you can follow it through the roll.')
 +gallery([['roll','Predict'],['result','Roll over'],['tilt','Raise the nose']],'Follow the gold edge through three moments in the simulation.',true)
 +sc('What counts as evidence?','Two models can agree and still be wrong. I wanted readers to see the difference between a finding from the investigation, a calculation and a picture drawn to explain an idea. Each label opens a note about that claim. The full record stays within reach.')
 +gallery([['proof']],'How we know explains where the claims came from and what the model leaves out.');
}
function mount(stage){
 const c=stage.querySelector('.tt-instrument canvas'),input=stage.querySelector('input'),out=stage.querySelector('output');
 const ctx=c.getContext('2d');
 let key,frame;
 function paint(){
  frame=0;
  const u=input.valueAsNumber/+input.max, pic=pictures[key];
  const w=c.clientWidth,h=c.clientHeight;
  if(!w||!h)return;
  const d=Math.min(2,devicePixelRatio||1,key==='moon'?520/w:Infinity);
  const W=Math.round(w*d),H=Math.round(h*d);
  if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  ctx.setTransform(d,0,0,d,0,0);
  pic.draw(ctx,w,h,d,u);
  out.textContent=pic.read(u).replace('Tilted ','');
  input.setAttribute('aria-valuetext',out.textContent);
 }
 function queue(){if(!frame)frame=requestAnimationFrame(paint)}
 function select(i){
  const [id,,label,q]=subjects[i];key=id;
  c.parentElement.dataset.subject=key;
  stage.querySelector('label').textContent=label;
  stage.parentNode.querySelector('.tt-question').textContent=q;
  c.setAttribute('aria-label',['Air flowing around an inverted wing','A vibrating string held at a fret','The Moon illuminated from a changing angle'][i]);
  input.max=i===1?12:100;
  input.value=Math.round(pictures[key].rest*input.max);
  paint();
 }
 input.oninput=queue;
 const resize=new ResizeObserver(queue);resize.observe(c);
 select(0);
 return select;
}
document.addEventListener('q-paint',e=>{
 if(e.detail!=='tank')return;
 document.querySelectorAll('.tt-switch').forEach(group=>{
  const plate=group.parentNode;
  const select=plate.matches('.tt-stage')?mount(plate):i=>{
   plate.querySelectorAll('[data-zoom]').forEach((b,k)=>b.hidden=k!==i);
  };
  const buttons=[...group.querySelectorAll('button')];
  buttons.forEach((button,i)=>button.onclick=()=>{
   buttons.forEach(el=>el.setAttribute('aria-pressed',el===button));
   select(i);
  });
 });
});
return {page};
})();
