# Website verification

Verified on 30 November 2026 using https://www.orenthia.in as the canonical origin.

## Build and technical SEO

- `npm run build`: passed; generated three detailed service pages and SEO metadata for all four content pages.
- `npm run check`: passed JavaScript syntax and structural checks.
- Checked unique page titles and descriptions, one H1 per page, canonical URLs, absolute social preview images, JSON-LD parsing, unique HTML IDs, image alternative text, internal links, cross-page anchors, CSS image references, contact details and the correct company name.
- All four canonical URLs match the sitemap and the confirmed www.orenthia.in origin.
- Sitemap XML parsed successfully, containing four URLs.
- Organization and WebSite structured data are present on the homepage. Service and BreadcrumbList data are present on the service pages.
- Verified canonical IDs and references across the company catalog, pages, breadcrumbs and service providers. Each service definition uses the visible service-page summary, and the homepage states the company description shown in its structured data. Canonical URLs, social share URLs and sitemap entries agree.
- Each service page has a descriptive heading, summary and labelled illustrative example. The homepage includes a service-selection FAQ with links to all three guides.
- The 404 page carries noindex. Static page content is delivered in HTML; the homepage includes a no-JavaScript fallback for the AI capability panels.
- The hero uses an HTML picture element with descriptive alt text, a high priority image request, responsive WebP sizes, and a JPEG fallback. The homepage structured data identifies the preferred image. Social metadata includes the absolute JPEG URL, dimensions, and alternative text.
- The previous 1,998,301-byte hero is replaced by a 45,382-byte mobile WebP or a 138,642-byte desktop WebP. The logo was reduced from 658,754 to 73,603 bytes. These figures are file sizes, not timing measurements.

## HTTP checks

- `npm run test:http`: passed against the local preview.
- Verified 17 routes covering all four pages, CSS, JavaScript, both WOFF2 fonts, logo, both WebP image variants, JPEG share image, favicon, robots.txt, sitemap.xml and a deliberately missing page.
- Content pages and assets returned 200 with appropriate content types. The missing route returned 404.
- HEAD returned no response body. Unsupported POST returned 405.

## Browser and interaction checks

- Checked all four pages at 320, 390, 768 and 1440px without horizontal overflow. Verified that the homepage used the smaller WebP on mobile and the larger WebP at 1440px.
- Verified the homepage navigation links and contact CTA. Reviewed the desktop and mobile hero and the scrollable phone navigation in the browser.
- Verified AI tabs with mouse activation and ArrowRight keyboard navigation.
- Opened an FAQ on every service page and tested the new homepage service-selection FAQ with Enter. Verified a service contact CTA returns to the homepage contact section. No console errors were captured during the interaction checks.
- Verified that each of the three homepage Explore controls expands with a click and toggles with Enter. Each expanded card links to its highlighted service section. Checked the expanded operational support card at 390px without horizontal overflow.
- Verified the privacy dialog opens and closes with Escape. Confirmed the footer shows two contact links and three social icons on all four pages.
- Verified empty fields, whitespace-only names and messages, and invalid email addresses are blocked. Corrected data passes browser validation. Tested draft generation separately with a stubbed navigation target, including the recipient, special characters, multiline text, trimmed values, and optional company field. No email was sent.
- Checked the careers link points to career@orenthia.in.
- Checked that mobile keyboard navigation reaches Careers, and followed each Explore card to its exact service anchor, opened a service FAQ, and followed the service CTA back to Contact.
- Opened all four pages on the existing private preview and checked the canonical URLs, footer contact links and the knowledge assistant Explore control.
- Replaced the external font stylesheet with local Latin variable WOFF2 files totalling 61,464 bytes. Verified the production HTML and CSS contain no Google Fonts request and the local server returns the font MIME type. Both font licences are bundled.

## 3 December 2026 search visibility release

- Verified that the homepage title leads with the legal company name and the organization and website structured data share the preferred name Orenthia and alternate name Orenthia Technologies.
- Verified the full Pune address in the website contact section and organization data, the short Pune address and Nanded location in the shared footer, and the IT consulting deep link.
- Checked all four pages at 320, 768 and 1440px with no horizontal page overflow. The build, structural checks and 17 HTTP route checks passed.
- Verified that the four sitemap URLs use the public canonical origin and that the crawler rules allow OAI-SearchBot. Compared every file in the 20-file Hostinger ZIP against the release build.

## Deployment limits

The ready-to-upload website is in `dist/`. This release is packaged for upload to the existing Hostinger site for www.orenthia.in. Google Search Console successfully read the existing sitemap and accepted the homepage indexing request on 30 November 2026. Mailbox delivery, indexing status, rankings, and AI citations for this release are outside the local verification.

The enquiry form opens a draft in the visitor's configured email app. It does not automatically send or store messages. Automated delivery needs a separate mail service/backend integration.

No Lighthouse score, Google Rich Results certification, production Core Web Vitals measurement or indexing/ranking guarantee is claimed. Metadata syntax and consistency were tested locally. Real hosting performance and search results depend on the final public deployment.
