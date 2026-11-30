# Orenthia Technologies Private Limited

Deploy-ready static website based on the approved silver lattice design. AI is the main offering, followed by IT and non-IT business services. Includes a detailed homepage, three service pages, company information, delivery approach, illustrative use cases, careers, FAQs, contact details and privacy notice. Navigation stays horizontal, with a compact scrollable row on phones.

## Preview and validate

Requires Node.js 20 or later. No dependency installation is needed.

    npm run build
    npm run check
    npm run dev

Open http://127.0.0.1:4173. In another terminal run `npm run test:http`. Stop the server with Ctrl+C.

## Deploy

The ready-to-upload website is in `dist/`. Upload its contents to your website document root, preserving `assets/`. No Node runtime is required in production. On Cloudflare Pages, Netlify or similar static hosts, use `npm run build` and output directory `dist`. On cPanel/shared hosting, extract `orenthia-public-html.zip` into the domain's document root, commonly `public_html`.

The canonical origin is https://www.orenthia.in. At verification, the domain resolved over HTTPS and served a Hostinger parking page. Upload the site to the document root for that domain in your hosting account and verify that `/` and `/sitemap.xml` serve the new files. The Sites preview remains private and requires sign-in.

## Domain, SEO and AI search

`site.config.json` contains the confirmed public origin. `npm run build` regenerates canonical URLs, social metadata, structured data, robots.txt and sitemap.xml for that domain. For a future domain change, edit the setting and rebuild. The optional `SITE_URL` build environment variable overrides the setting. Use a bare HTTPS origin without a path or query.

The homepage explains how to choose between AI, IT and non-IT support. Each service page starts with a direct summary and includes a labelled example and relevant FAQs. The content is available in the initial HTML. Search metadata includes unique titles and descriptions, canonical URLs, social sharing cards, and structured data connecting the company and each service to its page. `robots.txt` and the sitemap use the public domain.

After public deployment, verify the domain in Google Search Console and Bing Webmaster Tools, then submit `https://www.orenthia.in/sitemap.xml`. Check that the public pages return HTTP 200, the sitemap serves XML, and the site's content is visible without sign-in. Search Console, Bing Webmaster Tools, and search indexing have not been configured from this workspace. See [Google's AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Editing

- `dist/index.html`: homepage and shared header/footer/privacy markup.
- `scripts/service-content.mjs`: service copy, examples, FAQs, page titles and descriptions.
- `scripts/pages.mjs`: shared template that generates the three service HTML files.
- `scripts/seo.mjs`: titles, descriptions, schema, sitemap and social previews.
- `site.config.json`: canonical website origin.
- `dist/styles.css`: main visual styles and responsive header.
- `dist/content.css`: expanded content, FAQ and service-page layouts.
- `dist/app.js`: accessible AI tabs, email-draft form and privacy dialog.
- `dist/assets/`: supplied brand logo and generated hero artwork.

Run `npm run build` and `npm run check` after content changes. The production output in the delivery ZIP is already built.

## Contact behaviour

Phone: +91 9021966476. General enquiries: contact@orenthia.in. Careers: career@orenthia.in.

The contact form validates fields and opens a prepared draft in the visitor's email app. It does not automatically send or store submissions. Automatic delivery requires an SMTP/API/backend integration. Careers accepts expressions of interest without inventing current vacancies. Email delivery and mailbox ownership have not been independently tested.

LinkedIn and Instagram URLs match those supplied. Facebook uses the supplied profile ID with edit/tracking parameters removed. No email was sent during verification.

## Performance and privacy

All service content is static HTML, available without client rendering. The homepage hero is a responsive HTML image with two lightweight WebP sizes, a JPEG fallback, and high fetch priority. Explicit dimensions preserve layout and logo proportions. The existing DM Sans and Manrope typefaces are served as local Latin variable WOFF2 files with swap behaviour and system fallbacks. Their SIL Open Font Licenses are included in dist/assets/.

Production Core Web Vitals depend on hosting and visitor network conditions. No Lighthouse score or search-ranking claim is made. The original logo is owner-supplied; the hero artwork was created with the built-in imagegen tool. Its brief is in `ASSET-PROMPT.txt`.

See `VERIFICATION.md` for executed checks and remaining deployment requirements. The `.openai/hosting.json` manifest belongs to the existing Sites project and is not needed on standard hosting. Do not upload Git metadata or credentials.
