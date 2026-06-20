# The Overseas Visa — Website

Production-ready Next.js 15 site for **The Overseas Visa**, a visa & immigration
consultancy in Karnal, Haryana led by Veer Singh.

Built with: Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
Three.js / React Three Fiber.

## Features

- 3D rotating globe hero (Three.js via `@react-three/fiber`) with pins on UK,
  USA, Canada, Australia, New Zealand and Schengen.
- Full one-page site: Hero, About, Countries We Serve, Visa Services, Premium
  Services, How It Works, Testimonials, FAQ, Contact, Footer.
- Lead capture form posting to `/api/lead`, which forwards to a webhook
  (Zapier / Make / Google Apps Script) you control — connect it to Google
  Sheets + email/WhatsApp notifications.
- Floating WhatsApp button + click-to-call, both tracked as GA4 events.
- Google Analytics 4 integration (set `NEXT_PUBLIC_GA_ID`).
- SEO: per-page metadata, Open Graph/Twitter cards, `LocalBusiness` JSON-LD
  schema, `sitemap.xml`, `robots.txt`, favicon + apple-touch-icon.
- Fully responsive, mobile-first, reduced-motion friendly.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your values
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID, e.g. `G-XXXXXXXXXX` |
| `LEAD_WEBHOOK_URL` | Webhook (Zapier/Make/Google Apps Script) that receives every form lead as JSON and can log it to Google Sheets + send email/WhatsApp alerts |

Without `LEAD_WEBHOOK_URL` set, leads are still accepted and logged to the
server console — set the webhook before going live so you don't lose leads.

### Setting up the lead webhook (Google Sheets + email)

1. Create a Google Sheet with columns: `timestamp, name, phone, email, country, visaType, message`.
2. In Apps Script (Extensions → Apps Script), add a `doPost(e)` function that
   parses `e.postData.contents` as JSON, appends a row, and sends an email via
   `MailApp.sendEmail()` to `theoverseasvisa@gmail.com`.
3. Deploy it as a Web App, copy the URL, and set it as `LEAD_WEBHOOK_URL` in
   Vercel project settings.
4. Optionally chain a WhatsApp Cloud API call in the same script to message
   +91 98960 08298 for every new lead.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Add the environment variables above in the Vercel project settings.
4. Deploy — Vercel auto-detects Next.js via `vercel.json`.
5. Point `theoverseasvisa.in` at the Vercel deployment, and redirect
   `www.theoverseasvisa.in` to the non-www domain in your DNS/hosting panel.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata, JSON-LD schema, GA4
  page.tsx           Assembles all homepage sections
  globals.css
  robots.ts           Generates /robots.txt
  sitemap.ts          Generates /sitemap.xml
  api/lead/route.ts   Lead capture API endpoint
components/
  Hero.tsx, Globe3D.tsx, Navbar.tsx, About.tsx, Countries.tsx,
  VisaServices.tsx, PremiumServices.tsx, HowItWorks.tsx,
  Testimonials.tsx, FAQ.tsx, Contact.tsx, Footer.tsx,
  GoogleAnalytics.tsx, WhatsAppFab.tsx, Reveal.tsx, SectionHeading.tsx
lib/
  site-data.ts        All business content/data in one place
public/
  favicon.ico, apple-touch-icon.png, og-image.jpg (placeholders — replace
  with real brand assets)
```

## Replacing placeholder assets

`public/favicon.ico`, `public/apple-touch-icon.png` and `public/og-image.jpg`
are simple navy/gold placeholders. Swap them for the real "One Click" /
The Overseas Visa logo assets before launch.

## Editing business content

Everything text-based (phone, address, countries, services, FAQs,
testimonials) lives in `lib/site-data.ts` — edit that one file to update
copy across the whole site.
