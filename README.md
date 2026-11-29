# Orenthia Technologies Private Limited

Responsive, static corporate website based on the approved silver lattice design. AI is the primary offering, followed by IT and non-IT business services. Includes service details, keyboard-accessible AI tabs, company information, careers, contact, social links and a privacy notice. Header navigation stays inline on desktop/tablet and uses a compact horizontal scroll row on phones, with no expandable menu.

## Preview

Requires Node.js 20 or later. No dependency installation is needed.

    npm run dev

Open http://127.0.0.1:4173. Stop with Ctrl+C.

## Validate

    npm run check
    npm run build

The production files are already in `dist/`. There is no compilation step and no runtime package dependency.

## Deploy

Upload the contents of `dist/` to any static web host. For Cloudflare Pages, Netlify or similar hosts, use `npm run build` as the build command and `dist` as the output directory. For cPanel/shared hosting, upload the contents of `dist/` into the website document root. Include the assets folder. This site does not need a Node server in production.

The `.openai/hosting.json` manifest is for the associated Sites preview. A private Sites deployment is separate from deploying to a publicly accessible custom domain.

## Contact behaviour

- Phone: +91 9021966476.
- General enquiries: contact@orenthia.in.
- Careers: career@orenthia.in.
- Contact form validates required fields and opens an email draft in the visitor's configured email app. It does not send or store submissions. An SMTP/API/backend integration would be needed for automatic delivery.
- Careers is an expression of interest, with no invented vacancies. Applications use the careers email link.
- Social links use the supplied LinkedIn and Instagram addresses. Facebook uses the supplied profile ID with editor/tracking parameters removed.

## Editing

- Content: `dist/index.html`.
- Styling/responsive layouts: `dist/styles.css`.
- Navigation, tabs, enquiry draft and privacy dialog: `dist/app.js`.
- Images: `dist/assets/`.
- Browser fonts are requested from Google Fonts; system-font fallbacks work without that request. No analytics or advertising scripts are installed.
- Service descriptions are proposed website copy and can be adjusted to your exact offering. Review them before public launch.
- After attaching the final public domain, add its canonical URL, sitemap and absolute social preview image URL. No unverified public-domain claim has been added.

## Assets

Original Orenthia logo supplied by the owner. Lattice hero artwork generated with the built-in imagegen tool to match the selected website reference. The favicon is a simplified web-native orbital mark. See `ASSET-PROMPT.txt` for the artwork brief.
