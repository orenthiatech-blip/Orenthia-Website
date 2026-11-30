import assert from 'node:assert/strict';
const base=process.env.TEST_URL || 'http://127.0.0.1:4173';
const cases=[['/',200,'text/html'],['/ai-solutions.html',200,'text/html'],['/it-services.html',200,'text/html'],['/business-services.html',200,'text/html'],['/styles.css',200,'text/css'],['/content.css',200,'text/css'],['/app.js',200,'text/javascript'],['/assets/ai-lattice.webp',200,'image/webp'],['/assets/ai-lattice-768.webp',200,'image/webp'],['/assets/ai-lattice-share.jpg',200,'image/jpeg'],['/assets/orenthia-logo.png',200,'image/png'],['/favicon.svg',200,'image/svg+xml'],['/robots.txt',200,'text/plain'],['/sitemap.xml',200,'application/xml'],['/missing-page-verification',404,'text/html']];
for(const [route,status,type] of cases){const response=await fetch(base+route);assert.equal(response.status,status,`${route}: status`);assert(response.headers.get('content-type')?.startsWith(type),`${route}: content type`);const body=await response.arrayBuffer();assert(body.byteLength>0,`${route}: empty response`);}
const head=await fetch(base+'/',{method:'HEAD'});assert.equal(head.status,200);assert.equal((await head.arrayBuffer()).byteLength,0);
const post=await fetch(base+'/',{method:'POST'});assert.equal(post.status,405);
console.log(`Passed: ${cases.length} HTTP routes, assets and content types; missing-page 404; HEAD response; unsupported POST rejected.`);
