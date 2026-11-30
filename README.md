# 💧 Aqua Supply Pune

A responsive, business-focused website concept for a multi-brand packaged drinking water reseller and bulk supplier serving Pune, India.

> **Business model:** Source established bottled-water brands from suppliers and resell/supply them to offices, event organizers, venues, retailers and other customers. This project is a reseller/supply website concept—not a water manufacturing brand.

## Website Preview

Add your own screenshots captured from the running website into the `screenshots/` folder, using these filenames. The image links below will display once the images have been added and pushed to GitHub.

| Preview | Screenshot filename |
|---|---|
| Homepage | `screenshots/homepage.png` |
| Product catalogue | `screenshots/products.png` |
| Bulk enquiry / event calculator | `screenshots/bulk-order.png` |
| Mobile layout | `screenshots/mobile-view.png` |

<!-- Uncomment the image previews after adding the screenshot files:
### Homepage
![Homepage](screenshots/homepage.png)
### Product Catalogue
![Product catalogue](screenshots/products.png)
### Bulk Enquiry
![Bulk enquiry and estimator](screenshots/bulk-order.png)
### Mobile View
![Mobile responsive view](screenshots/mobile-view.png)
-->

## Features

- Responsive layout for desktop and mobile
- Multi-brand product catalogue and brand filtering
- Bulk supply information for offices, events, weddings, retailers and businesses
- Interactive event bottle estimate calculator
- Bulk quotation enquiry form
- WhatsApp-first enquiry flow
- FAQ section and contact calls to action
- SEO page metadata

## Brands shown in the illustrative catalogue

- Bisleri
- Clear
- Campa Sure

Product listings, images, availability, sizes and pack quantities are illustrative and should be verified with suppliers before publishing.

## Technology

- React
- JavaScript
- Vite
- CSS

## Run locally

### Prerequisites

Install Node.js (LTS recommended). npm is included with Node.js.

### Install and start

```bash
npm install
npm run dev
```

Open the local address printed by Vite (typically `http://localhost:5173`). On Windows PowerShell, if script execution policy blocks `npm`, use `npm.cmd install` and `npm.cmd run dev` instead.

### Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
aqua-supply-pune/
├── screenshots/           # Add captured website screenshots here
├── src/
│   ├── main.jsx           # React application
│   └── styles.css         # Styles and responsive layout
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Intended customers

- Offices and corporate facilities
- Event organizers and concerts
- Weddings and functions
- Restaurants, cafés and venues
- Retail shops and resellers
- Gyms and sports facilities
- Construction sites and other business customers

## Business details to configure before launch

- Replace the WhatsApp placeholder with the real business number
- Set the correct business name, phone, email and service-area details
- Confirm supplier availability, product sizes, case quantities and pricing
- Verify product images and any brand usage permissions
- Add accurate delivery coverage, minimum order, delivery fee, payment and return/breakage terms
- Test the enquiry and WhatsApp flow on desktop and mobile

## Roadmap ideas

- Backend enquiry/order management
- Admin dashboard and inventory tracking
- Customer order history and recurring orders
- Delivery zone and logistics management
- Live product availability and quotation pricing
- Online payment integration (if appropriate)

## Disclaimer

This is a website concept for a multi-brand packaged drinking water resale/supply business. It does not imply ownership, manufacturing, sponsorship, endorsement or authorization by any listed water brand. Product availability, prices, stock, delivery terms and service coverage must be confirmed by the business. The current site is an enquiry frontend and does not process payments or persist orders in a backend.

---

Built with React + JavaScript + Vite.
