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
const canonicalUrls = new Set();
const schemaEntities = new Map();
const schemaReferences = new Set();
const companyId = `${origin}/#organization`;

function collectSchemaReferences(value) {
  if (!value || typeof value !== 'object') return;
  if (value['@id'] && !value['@type']) schemaReferences.add(value['@id']);
  for (const child of Object.values(value)) collectSchemaReferences(child);
}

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
  canonicalUrls.add(canonical);
  assert(source.includes(`property="og:url" content="${canonical}"`), `${file}: inconsistent share URL`);
  assert(source.includes('name="robots" content="index,follow,max-image-preview:large"'), `${file}: missing indexable robots metadata`);
  assert(source.includes(`property="og:image" content="${origin}/assets/ai-lattice-share.jpg"`),`${file}: missing absolute share image`);
  assert(source.includes('name="twitter:card"'),`${file}: missing social card`);
  const schema = [...source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(schema.length, 1, `${file}: expected one structured data graph`);
  const data = JSON.parse(schema[0][1]);
  assert.equal(data['@context'], 'https://schema.org');
  const graph = data['@graph'];
  assert(Array.isArray(graph));
  for (const entity of graph) {
    assert(entity['@id']?.startsWith(`${origin}/`), `${file}: expected a canonical entity ID`);
    if (schemaEntities.has(entity['@id'])) assert.deepEqual(schemaEntities.get(entity['@id']), entity, `${file}: inconsistent entity definition`);
    schemaEntities.set(entity['@id'], entity);
    collectSchemaReferences(entity);
  }
  const page = graph.find(entity => entity['@type'] === 'WebPage');
  assert.equal(page?.url, canonical, `${file}: incorrect page entity URL`);
  if (file === 'index.html') {
    const company = graph.find(entity => entity['@id'] === companyId);
    const website = graph.find(entity => entity['@type'] === 'WebSite');
    const visibleContent = source.split('</head>')[1];
    assert(visibleContent.includes(company.description), 'Company description must appear in the visible homepage HTML');
    assert(title.startsWith(company.legalName), 'Homepage title must lead with the legal business name');
    assert.equal(website.name, company.name, 'Company and website names must agree');
    assert.equal(website.alternateName, company.alternateName, 'Company and website alternate names must agree');
    assert.equal(website.name, 'Orenthia');
    assert.equal(website.alternateName, 'Orenthia Technologies');
    assert(source.includes(`property="og:site_name" content="${website.name}"`), 'Search and social site names must agree');
    assert.equal(website.url, canonical);
    const pune = company.address;
    const puneOffice = visibleContent.match(/<a id="pune-office-address"[^>]*>([^<]+)<\/a>/)?.[1];
    const nandedLocation = visibleContent.match(/<span id="nanded-location">([^<]+)<\/span>/)?.[1];
    assert.equal(puneOffice, `${pune.streetAddress}, ${pune.addressLocality}, ${pune.addressRegion} ${pune.postalCode}`, 'Pune structured address must match the full visible contact address');
    assert.equal(nandedLocation, company.location.name, 'Nanded location must match the visible footer');
    assert.equal(page.mainEntity['@id'], companyId);
    assert.deepEqual(company.hasOfferCatalog.itemListElement.map(offer => offer.itemOffered['@id']), pages.slice(1).map(serviceFile => `${origin}/${serviceFile}#service`));
  } else {
    const service = graph.find(entity => entity['@type'] === 'Service');
    const breadcrumbs = graph.find(entity => entity['@type'] === 'BreadcrumbList');
    assert.equal(page.mainEntity['@id'], service?.['@id'], `${file}: page must identify its service`);
    assert.equal(service.provider['@id'], companyId, `${file}: wrong service provider`);
    assert(source.includes(service.description), `${file}: service description must appear on the page`);
    assert.equal(page.breadcrumb['@id'], breadcrumbs?.['@id'], `${file}: page must identify its breadcrumb`);
    assert.deepEqual(breadcrumbs.itemListElement.map(item => item.item), [`${origin}/`, canonical]);
  }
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
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(sitemapUrls, [...canonicalUrls], 'Sitemap must list each canonical content page once');
for (const id of schemaReferences) assert(schemaEntities.has(id), `Unresolved structured data reference: ${id}`);
const robots = fs.readFileSync(path.join(root,'robots.txt'),'utf8');
assert(robots.includes('User-agent: *\nAllow: /'), 'Public pages must be crawlable');
assert(robots.includes('User-agent: OAI-SearchBot\nAllow: /'), 'ChatGPT Search crawler must be allowed');
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'Missing robots sitemap');
for(const file of ['styles.css','content.css'])for(const [,asset] of fs.readFileSync(path.join(root,file),'utf8').matchAll(/url\(['"]?(\/[^)'"\s]+)['"]?\)/g))assert(fs.existsSync(path.join(root,asset)),`Missing CSS asset ${asset}`);
console.log('Passed: 4 pages; unique titles/descriptions; canonical URLs; JSON-LD; sitemap; internal links and anchors; image alternatives; contact details and assets.');
