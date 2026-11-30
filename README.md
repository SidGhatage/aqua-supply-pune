# Aqua Supply Pune — Bulk Bottled Water Website

Responsive React + Vite website starter for a multi-brand packaged drinking water reseller/distributor serving Pune. Catalogue brands currently include Bisleri, Clear and Campa Sure; enquiry flow is WhatsApp-first (no payment checkout or backend).

## Features
- Responsive landing page, mobile navigation, brand filters and product cards
- Customer segments: offices, events/concerts, weddings/functions, retailers
- Interactive event guest/bottle estimate
- Bulk quotation form that prepares a WhatsApp message
- FAQ accordion, contact CTAs, SEO description
- Simple config for business name, WhatsApp number, service area and phone

## Run locally
Requirements: Node.js 18+.

```bash
npm install
npm run dev
```

Vite will show a local development URL, typically `http://localhost:5173`.

## Build and preview
```bash
npm run build
npm run preview
```

## Before publishing — important checklist
1. Open `src/main.jsx` and replace the placeholder `BUSINESS.whatsapp` with your WhatsApp number, in international format without `+` (India: `91` + number).
2. Replace the business display name, phone, service-area wording and email.
3. Confirm which brands, sizes and case pack quantities you can actually supply. The current product list is illustrative.
4. Update images to approved/accurate brand product imagery. Current photo assets are illustrative remote Unsplash images; images need internet to load.
5. Add your final delivery coverage, minimum quantities, delivery fee policy, payment terms, returns/breakage process, business registration details and privacy policy.
6. Test WhatsApp links from mobile and desktop before launch.

## Hosting
This is a static frontend and can be deployed to Netlify, Vercel, Cloudflare Pages or any static hosting provider. No backend is required for the current enquiry-only workflow.

## Structure
```
aqua-supply-pune/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    └── styles.css
```

## Notes
- The event estimator is a planning tool only and not a consumption recommendation.
- No prices, stock levels, delivery promises or brand authorizations are claimed by this template.
- This template does not accept payment or save form data; it opens WhatsApp with a draft enquiry for the customer to review and send.
