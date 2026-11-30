# Website verification

Verified on 30 November 2026. SEO origin confirmed by the owner: https://www.orenthia.in.

## Build and technical SEO

- `npm run build`: passed; generated three detailed service pages and SEO metadata for all four content pages.
- `npm run check`: passed JavaScript syntax and structural checks.
- Checked unique page titles and descriptions, one H1 per page, canonical URLs, absolute social preview images, JSON-LD parsing, unique HTML IDs, image alternative text, internal links, cross-page anchors, CSS image references, contact details and the correct company name.
- All four canonical URLs match the sitemap and the confirmed www.orenthia.in origin.
- Sitemap XML parsed successfully, containing four URLs.
- Organization and WebSite structured data are present on the homepage. Service and BreadcrumbList data are present on the service pages.
- The 404 page carries noindex. Static page content is delivered in HTML; the homepage includes a no-JavaScript fallback for the AI capability panels.

## HTTP checks

- `npm run test:http`: passed against the local preview.
- Verified 13 routes: homepage, all three service pages, CSS, JavaScript, logo, hero image, favicon, robots.txt, sitemap.xml and a deliberately missing page.
- Content pages and assets returned 200 with appropriate content types. The missing route returned 404.
- HEAD returned no response body. Unsupported POST returned 405.

## Browser and interaction checks

- Reviewed the homepage and all three service pages in the browser; no captured JavaScript console errors.
- Checked homepage layouts at 320, 768, 980 and 1440px widths without horizontal page overflow.
- Checked the AI service page at 320, 390, 768, 980 and 1440px widths without horizontal page overflow; also reviewed IT and Business Services on mobile.
- Verified the horizontal navigation and compact scrollable phone navigation remain in place.
- Verified AI tabs with mouse activation and ArrowRight keyboard navigation.
- Verified homepage and service FAQs expand; homepage FAQ also toggled with Enter.
- Verified service links and related-service links navigate between pages, and service contact CTAs return to the homepage contact section.
- Verified the privacy dialog opens and closes.
- Empty enquiry submission was blocked; an invalid email produced a validity error. Valid example fields passed browser validity checks. No email was sent.
- Careers email points to career@orenthia.in; the general contact and telephone links use the supplied details.
- Footer logo retains its original aspect ratio: approximately 175 × 58px on desktop and 165 × 55px on mobile.

## Deployment limits

The ready-to-upload website is in dist/. The existing Sites deployment remains owner-private; public-domain DNS and mailbox delivery have not been tested or changed. Search engines cannot index the private preview. Public hosting for www.orenthia.in and Search Console verification are still required for public search discovery.

The enquiry form opens a draft in the visitor's configured email app. It does not automatically send or store messages. Automated delivery needs a separate mail service/backend integration.

No Lighthouse score, Google Rich Results certification, production Core Web Vitals measurement or indexing/ranking guarantee is claimed. Metadata syntax and consistency were tested locally. Real hosting performance and search results depend on the final public deployment.
