import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('dist');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML IDs');
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id), `Missing anchor #${id}`);
for (const [, target] of html.matchAll(/(?:src|href)="(\/(?!\/)[^"#?]+)"/g)) assert(fs.existsSync(path.join(root, target)), `Missing local asset ${target}`);
for (const [, candidates] of html.matchAll(/srcset="([^"]+)"/g)) {
  for (const candidate of candidates.split(',')) {
    const [asset] = candidate.trim().split(/\s+/);
    assert(fs.existsSync(path.join(root, asset)), `Missing responsive image ${asset}`);
  }
}
for (const value of ['Orenthia Technologies Private Limited', 'contact@orenthia.in', 'career@orenthia.in', 'tel:+919021966476', 'Powering business', 'with <span>AI</span>', 'https://www.linkedin.com/company/orenthia-techonologies-private-limited', 'https://www.facebook.com/profile.php?id=61596853030106', 'https://www.instagram.com/orenthia_technologies']) assert(html.includes(value), `Missing required content: ${value}`);
assert(!html.includes('Orenthia Technology Private Limited'), 'Old company name found');
const origin = new URL(process.env.SITE_URL || JSON.parse(fs.readFileSync('site.config.json','utf8')).siteUrl).origin;
const pages = ['index.html','ai-solutions.html','it-services.html','business-services.html'];
const titles = new Set();
const descriptions = new Set();
for (const file of pages) {
  const source = fs.readFileSync(path.join(root,file),'utf8');
  const pageIds = [...source.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(pageIds).size,pageIds.length,`${file}: duplicate IDs`);
  assert.equal((source.match(/<h1\b/g)||[]).length,1,`${file}: expected one H1`);
  assert(source.includes('<html lang="en">'),`${file}: missing language`);
  const title=source.match(/<title>(.*?)<\/title>/s)?.[1];
  const description=source.match(/<meta name="description" content="([^"]+)"/s)?.[1];
  assert(title && title.length<=75,`${file}: missing or excessive title`);
  assert(description && description.length>=80 && description.length<=180,`${file}: missing or excessive description`);
  assert(!titles.has(title),`${file}: duplicate title`); titles.add(title);
  assert(!descriptions.has(description),`${file}: duplicate description`); descriptions.add(description);
  const canonical = source.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical,origin+(file==='index.html'?'/':`/${file}`),`${file}: incorrect canonical`);
  assert.equal((source.match(/rel="canonical"/g)||[]).length,1,`${file}: duplicate canonical`);
  assert(source.includes(`property="og:image" content="${origin}/assets/ai-lattice-share.jpg"`),`${file}: missing absolute share image`);
  assert(source.includes('name="twitter:card"'),`${file}: missing social card`);
  const schema = [...source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert(schema.length,`${file}: missing structured data`);
  for(const [,json] of schema){const data=JSON.parse(json);assert.equal(data['@context'],'https://schema.org');assert(Array.isArray(data['@graph']));}
  for(const [,href] of source.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(!href.startsWith('/')&&!href.startsWith('#'))continue;
    const target=new URL(href,origin+(file==='index.html'?'/':`/${file}`));
    const targetFile=target.pathname==='/'?'index.html':decodeURIComponent(target.pathname.slice(1));
    assert(fs.existsSync(path.join(root,targetFile)),`${file}: broken local reference ${href}`);
    if(target.hash){const targetSource=fs.readFileSync(path.join(root,targetFile),'utf8');assert(targetSource.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`),`${file}: missing target ${href}`);}
  }
  for(const [image] of source.matchAll(/<img\b[^>]*>/g))assert(/\balt="[^"]*"/.test(image),`${file}: image without alt text`);
  assert(!source.includes('Orenthia Technology Private Limited'),`${file}: obsolete company name`);
}
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
for(const file of pages)assert(sitemap.includes(`<loc>${origin}${file==='index.html'?'/':`/${file}`}</loc>`),`Missing sitemap entry ${file}`);
assert(fs.readFileSync(path.join(root,'robots.txt'),'utf8').includes(`Sitemap: ${origin}/sitemap.xml`),'Missing robots sitemap');
for(const file of ['styles.css','content.css'])for(const [,asset] of fs.readFileSync(path.join(root,file),'utf8').matchAll(/url\(['"]?(\/[^)'"\s]+)['"]?\)/g))assert(fs.existsSync(path.join(root,asset)),`Missing CSS image ${asset}`);
console.log('Passed: 4 pages; unique titles/descriptions; canonical URLs; JSON-LD; sitemap; internal links and anchors; image alternatives; contact details and assets.');
