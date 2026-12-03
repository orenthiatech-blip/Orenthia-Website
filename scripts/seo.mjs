import fs from 'node:fs';
import { servicePages } from './service-content.mjs';

const config = JSON.parse(fs.readFileSync('site.config.json', 'utf8'));
const site = new URL(process.env.SITE_URL || config.siteUrl);
if (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash || site.username || site.password) {
  throw new Error('SITE_URL must be a bare HTTPS website origin, for example https://www.orenthia.in');
}

const origin = site.origin;
const brand = 'Orenthia';
const alternateBrand = 'Orenthia Technologies';
const company = `${alternateBrand} Private Limited`;
const companySummary = `${brand} is the brand of ${company}, an AI automation, software development, IT consulting and non-IT business services company with locations in Pune and Nanded, Maharashtra.`;
const home = new URL('/', origin).href;
const organizationId = `${home}#organization`;
const websiteId = `${home}#website`;
const serviceUrl = slug => new URL(`/${slug}.html`, origin).href;
const shareImage = {
  '@type': 'ImageObject',
  url: `${origin}/assets/ai-lattice-share.jpg`,
  width: 1200,
  height: 800,
  caption: 'Silver lattice sculpture with blue connections',
};
const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: brand,
  alternateName: alternateBrand,
  legalName: company,
  description: companySummary,
  url: home,
  logo: {
    '@type': 'ImageObject',
    url: `${origin}/assets/orenthia-logo.png`,
    width: 660,
    height: 221,
  },
  email: 'contact@orenthia.in',
  telephone: '+919021966476',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '502, 4th Floor, Dangat Patil Empire, near Navale Bridge, Vadgaon Budruk',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411041',
    addressCountry: 'IN',
  },
  location: {
    '@type': 'Place',
    name: 'Nanded, Maharashtra',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nanded',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
  },
  sameAs: [
    'https://www.linkedin.com/company/orenthia-techonologies-private-limited',
    'https://www.facebook.com/profile.php?id=61596853030106',
    'https://www.instagram.com/orenthia_technologies',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Orenthia Technologies services',
    itemListElement: servicePages.map(({ slug }) => ({
      '@type': 'Offer',
      itemOffered: { '@id': `${serviceUrl(slug)}#service` },
    })),
  },
};
const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: home,
  name: brand,
  alternateName: alternateBrand,
  inLanguage: 'en',
  publisher: { '@id': organizationId },
};

const websitePages = [
  {
    file: 'index.html',
    url: home,
    title: `${company} | AI & IT Services`,
    description: `${company} provides AI automation, software development, IT consulting and non-IT business support from Pune and Nanded, Maharashtra.`,
  },
  ...servicePages.map(service => ({
    file: `${service.slug}.html`,
    url: serviceUrl(service.slug),
    title: service.title,
    description: service.description,
    service,
  })),
];

function serviceEntity(service, url) {
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    url,
    name: service.label,
    description: service.intro,
    provider: { '@id': organizationId },
  };
}

function structuredData({ url, title, description, service }) {
  const page = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
  };

  if (!service) {
    page.mainEntity = { '@id': organizationId };
    page.primaryImageOfPage = shareImage;
    return [page, organization, website, ...servicePages.map(item => serviceEntity(item, serviceUrl(item.slug)))];
  }

  page.mainEntity = { '@id': `${url}#service` };
  page.breadcrumb = { '@id': `${url}#breadcrumb` };
  return [page, serviceEntity(service, url), {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: home },
      { '@type': 'ListItem', position: 2, name: service.label, item: url },
    ],
  }];
}

const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const meta = (attribute, entries) => Object.entries(entries).map(([key, value]) =>
  `<meta ${attribute}="${key}" content="${escapeHtml(value)}">`
);

for (const page of websitePages) {
  const { file, url, title, description } = page;
  const filename = `dist/${file}`;
  const html = fs.readFileSync(filename, 'utf8')
    .replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->\s*/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(description)}">`);
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': structuredData(page) }).replaceAll('<', '\\u003c');
  const tags = [
    '<!-- SEO:START -->',
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    ...meta('name', { robots: 'index,follow,max-image-preview:large' }),
    ...meta('property', {
      'og:site_name': brand,
      'og:locale': 'en_IN',
      'og:type': 'website',
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:image': shareImage.url,
      'og:image:type': 'image/jpeg',
      'og:image:width': shareImage.width,
      'og:image:height': shareImage.height,
      'og:image:alt': shareImage.caption,
    }),
    ...meta('name', {
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': shareImage.url,
      'twitter:image:alt': shareImage.caption,
    }),
    `<script type="application/ld+json">${json}</script>`,
    '<!-- SEO:END -->',
    '',
  ].join('\n');
  fs.writeFileSync(filename, html.replace('</head>', tags + '</head>'));
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...websitePages.map(({ url }) => `  <url><loc>${escapeHtml(url)}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync('dist/sitemap.xml', sitemap);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`SEO metadata and sitemap generated for ${origin}.`);
