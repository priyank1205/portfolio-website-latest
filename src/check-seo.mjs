// Run after node src/build.mjs. Check the published markup without a JavaScript renderer.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const origin='https://priyank.design';
const home=read('index.html');
const links=new Set(['/',...Array.from(home.matchAll(/href="(\/(?:projects\/[^"]+|resume|made)\.html)"/g),m=>m[1])]);
const urls=Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]);
assert.equal(urls.length,links.size);
assert.deepEqual(new Set(urls),new Set([...links].map(path=>origin+path)));
assert(read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'));
const titles=new Set(),descriptions=new Set();
for(const url of urls){
 const path=new URL(url).pathname;
 const html=read(path==='/'?'index.html':path.slice(1));
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
 assert.equal(schema.url,url);
 assert(html.includes('<link rel="canonical" href="'+url+'">'),url);
 assert(html.includes('<meta property="og:url" content="'+url+'">'),url);
 assert(existsSync(new URL('..'+new URL(schema.image).pathname,import.meta.url)),schema.image);
 const markup=html.replace(/<script\b[^>]*>.*?<\/script>/gs,'');
 assert.equal(markup.match(/<h1\b/g)?.length,1,url);
 assert(markup.includes('<h2')&&markup.includes('<p'),url);
 assert(!/noindex|mega-poker-full/.test(markup),url);
 titles.add(markup.match(/<title>(.+?)<\/title>/)[1]);
 descriptions.add(markup.match(/<meta name="description" content="([^"]+)"/)[1]);
}
assert.equal(titles.size,urls.length);
assert.equal(descriptions.size,urls.length);
// The retired bookmark must stay out of the index of projects and serve
// the current case study, including its canonical URL and structured data.
const bookmark='projects/mega-poker-full.html';
assert(!urls.includes(origin+'/'+bookmark));
const alias=read(bookmark);
const update=alias.match(/<script>history\.replaceState\([^<]*"\/projects\/mega-poker\.html"[^<]*<\/script>/);
assert(update,'Missing Mega Poker address update');
assert.equal(alias.replace(update[0],''),read('projects/mega-poker.html'));
assert(read('404.html').includes('content="noindex"'));
console.log(urls.length+' unique pages linked from home with matching sitemap, canonical URLs and metadata.');
