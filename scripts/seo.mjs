import fs from 'node:fs';
const defaultOrigin='https://orenthia-technologies.notablepumpkin6.chatgpt.site';
const config=JSON.parse(fs.readFileSync('site.config.json','utf8'));
const parsed=new URL(process.env.SITE_URL || config.siteUrl || defaultOrigin);
if(!['https:','http:'].includes(parsed.protocol)||parsed.pathname!=='/'||parsed.search||parsed.hash||parsed.username||parsed.password) throw new Error('SITE_URL must be a bare website origin, for example https://orenthia.in');
const origin=parsed.origin;
const shareImage = {
  '@type': 'ImageObject',
  url: `${origin}/assets/ai-lattice-share.jpg`,
  width: 1200,
  height: 800,
  caption: 'Silver lattice sculpture with blue connections',
};
const metadata={
 'index.html':['AI, IT & Business Services | Orenthia Technologies','AI solutions, intelligent automation, IT services and non-IT business support from Orenthia Technologies Private Limited. Discuss your next project.'],
 'ai-solutions.html':['AI & Automation Services | Orenthia Technologies','Explore tailored AI solutions, knowledge assistants, intelligent automation and AI integration from Orenthia Technologies Private Limited.'],
 'it-services.html':['IT Services & Application Development | Orenthia Technologies','Explore web and application development, systems integration, modernisation and technology support from Orenthia Technologies Private Limited.'],
 'business-services.html':['Non-IT Business Support Services | Orenthia Technologies','Discover operational assistance, documentation, administrative coordination and non-IT business support from Orenthia Technologies Private Limited.']
};
const escape=text=>text.replaceAll('&','&amp;').replaceAll('"','&quot;');
const org={ '@type':'Organization','@id':`${origin}/#organization`,name:'Orenthia Technologies Private Limited',url:`${origin}/`,logo:{'@type':'ImageObject',url:`${origin}/assets/orenthia-logo.png`,width:660,height:221},email:'contact@orenthia.in',telephone:'+919021966476',sameAs:['https://www.linkedin.com/company/orenthia-techonologies-private-limited','https://www.facebook.com/profile.php?id=61596853030106','https://www.instagram.com/orenthia_technologies']};
const urls=[];
for(const [file,[title,description]] of Object.entries(metadata)){
 const route=file==='index.html'?'/':`/${file}`; const url=origin+route; urls.push(url);
 let html=fs.readFileSync(`dist/${file}`,'utf8');
 html=html.replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->\s*/g,'').replace(/<meta property="og:[^"]+"[^>]*>\s*/g,'').replace(/<title>[\s\S]*?<\/title>/,`<title>${escape(title)}</title>`).replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(description)}">`);
 const graph=[{'@type':'WebPage','@id':`${url}#webpage`,url,name:title,description,inLanguage:'en',isPartOf:{'@id':`${origin}/#website`},about:{'@id':`${origin}/#organization`}}];
 if(file==='index.html') {
  graph[0].primaryImageOfPage = shareImage;
  graph.push(org,{'@type':'WebSite','@id':`${origin}/#website`,url:`${origin}/`,name:'Orenthia Technologies',publisher:{'@id':`${origin}/#organization`}});
 }
 else {const label=file==='ai-solutions.html'?'AI & Automation':file==='it-services.html'?'IT Services':'Non-IT Business Services'; graph.push({'@type':'Service',name:label,description,url,provider:{'@id':`${origin}/#organization`}},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:`${origin}/`},{'@type':'ListItem',position:2,name:label,item:url}]});}
 const tags=`<!-- SEO:START -->\n<link rel="canonical" href="${url}">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<meta property="og:site_name" content="Orenthia Technologies">\n<meta property="og:locale" content="en_IN">\n<meta property="og:type" content="website">\n<meta property="og:title" content="${escape(title)}">\n<meta property="og:description" content="${escape(description)}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${shareImage.url}">\n<meta property="og:image:type" content="image/jpeg">\n<meta property="og:image:width" content="${shareImage.width}">\n<meta property="og:image:height" content="${shareImage.height}">\n<meta property="og:image:alt" content="${shareImage.caption}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${escape(title)}">\n<meta name="twitter:description" content="${escape(description)}">\n<meta name="twitter:image" content="${shareImage.url}">\n<meta name="twitter:image:alt" content="${shareImage.caption}">\n<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>\n<!-- SEO:END -->\n`;
 html=html.replace('</head>',tags+'</head>'); fs.writeFileSync(`dist/${file}`,html);
}
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`SEO metadata and sitemap generated for ${origin}.`);
