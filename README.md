# Aura Dental Studio — Conversion-Focused Dental Clinic Website

A mobile-first small business website built as a freelance portfolio demo for dental and aesthetic clinics. Designed around upfront pricing transparency and frictionless mobile conversion, featuring a live **Treatment Cost Estimator**, **Date & Time Slot Picker**, and **pre-filled WhatsApp Booking** flow.

- **Live Demo:** https://aura-dental.nitant-dev.workers.dev/
- **Tech Stack:** HTML5, Tailwind CSS v4 CLI, Vanilla JavaScript (ES Modules), Cloudflare Workers Static Assets

---

## Key Features

- **Interactive Treatment Cost Estimator:** Multi-select dental procedures and optional diagnostic/priority add-ons with instant `min–max` INR range calculation and one-click selection straight from the Treatments grid.
- **Smart Date & Time Slot Picker:** Automatically generates the next 6 open clinic days (skipping Sundays) with Morning, Afternoon, and Evening slots and live booking summary updates.
- **Pre-Filled WhatsApp Booking & Fallback Copy:** Validates patient details client-side and opens a formatted `wa.me` appointment request containing selected treatments, estimated range, and preferred slot—plus a one-click clipboard copy button for desktop visitors.
- **5-Minute Client Reskin Architecture:** All clinic branding, currency (`₹` / `$`), treatments, pricing ranges, doctor profiles, reviews, and WhatsApp details live in a single data module (`public/js/data.js`).
- **Mobile-First Performance & UX:** Production-minified Tailwind CSS v4 stylesheet, accessible mobile navigation drawer, sticky bottom `Call` + `WhatsApp` action bar on mobile, and explicit UTF-8 response headers via Cloudflare `_headers`.

---

## Project Structure

```text
aura-dental-studio/
├── package.json              # Tailwind v4 watch/build & Wrangler dev/deploy scripts
├── wrangler.jsonc            # Cloudflare Workers Static Assets config
├── src/
│   └── input.css             # Tailwind v4 entry + @theme brand tokens
└── public/                   # Deployed static assets directory
    ├── _headers              # Explicit UTF-8 Content-Type headers for Cloudflare
    ├── index.html            # Semantic mobile-first landing page
    ├── css/
    │   └── output.css        # Minified production CSS
    ├── js/
    │   ├── data.js           # Single source of truth for clinic data & pricing
    │   ├── estimator.js      # Live multi-select cost range calculator
    │   ├── booking.js        # Slot picker, validation & WhatsApp URL builder
    │   └── app.js            # Dynamic section rendering & mobile drawer
    └── assets/
        └── images/
            └── hero-clinic.webp
```

---

## Local Development

```bash
npm install
```

Run Tailwind v4 watch mode and the local Cloudflare preview server in two terminals:

```bash
# Terminal 1: Watch and compile Tailwind CSS v4
npm run dev:css

# Terminal 2: Start local Cloudflare Workers preview server
npm run preview
```

Open `http://127.0.0.1:8787` in your browser.

---

## Production Build & Deploy

```bash
npm run deploy
```

This runs `npm run build:css` (minified Tailwind v4 output) followed by `npx wrangler deploy` to publish `public/` to Cloudflare Workers Static Assets.

---

## Author

Built by **[Nitant](https://github.com/Nitant06)** as part of a full-stack web development freelance portfolio.
