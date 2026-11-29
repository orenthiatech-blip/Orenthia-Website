# Verification

- `npm run check`: passed JavaScript syntax, local assets, unique IDs, internal anchors, company name, contact details and social URLs.
- `npm run build`: passed. Static production output is `dist/`.
- Local HTTP requests to the homepage and hero artwork returned 200.
- Browser desktop review: homepage and AI detail section rendered successfully; no captured console warnings or errors.
- Browser responsive review at a 390 × 844 viewport: mobile hero, contact form and menu rendered without horizontal page overflow.
- AI tabs: mouse activation and keyboard ArrowRight selection both changed the active panel.
- Header update: removed the expandable mobile menu. Verified horizontal links at 980px and the compact scrollable navigation at 390px; selecting Careers reached its section without page overflow or JavaScript errors.
- Careers email link confirmed as `mailto:career@orenthia.in`.
- Privacy notice: opened and closed successfully.
- Form: empty submission blocked by required-field validation. No enquiry or career email was sent during verification.

Delivery through a visitor's email app depends on their local email configuration. The website does not contain a submission backend. Public-domain DNS and mailbox delivery were not tested.
