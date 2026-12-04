# PranaFlow — Yoga for Stress Relief

A lightweight, customer-facing web platform for selling and delivering **Yoga for Stress Relief** (a 5-day guided yoga, breathwork, and relaxation program, 45 minutes/day, `₹399` one-time payment with 90-day access).

Built with **Next.js (App Router)** via **`vinext`** and deployed on **Cloudflare Workers**.

## Features (Stage 1)
- **Course Landing Page (`/`)**: Hero, pricing summary (`₹399`), benefits, 5-day curriculum breakdown, instructor bio, collapsible FAQ accordions, and a sticky mobile bottom CTA.
- **Checkout Flow (`/checkout`, `/confirmation`)**: Customer enrollment form (name, email, mobile) with mobile-first order summary and enrollment confirmation.
- **Student Access & Course Player (`/login`, `/watch`)**: Dedicated 2-column video player with an interactive 5-day session playlist, Previous/Next day navigation, and per-day completion tracking.
- **Brand & SEO / AI Discovery**: Custom PranaFlow lotus SVG logo (`public/logo.svg`, `app/icon.svg`), OpenGraph/Twitter metadata, `Course` & `FAQPage` JSON-LD structured data, `/sitemap.xml`, `/robots.txt` (configured for search & AI crawlers), and `/llms.txt`.
- **Cloudflare Workers Compatibility**: Web Crypto (`crypto.subtle`) HMAC-SHA256 helper (`lib/crypto.ts`) and `/api/poc-check` endpoint verified in `workerd`.

## Tech Stack
- **Frontend / SSR**: Next.js App Router (`vinext`) + React + Tailwind CSS
- **Hosting**: Cloudflare Workers (`@vinext/cloudflare` + `cf`)
- **Planned Integrations (Stages 2–4)**: Supabase (Database & Auth), Razorpay (Payments), Bunny Stream (Signed Video Playback), Resend (Email)

## Project Structure
- `app/page.tsx` — Course landing page + JSON-LD structured data
- `app/checkout/page.tsx` — Customer details & order summary
- `app/confirmation/page.tsx` — Enrollment confirmation
- `app/login/page.tsx` — Returning student login
- `app/watch/page.tsx` & `app/watch/CoursePlayer.tsx` — 5-day course player & playlist
- `app/robots.ts` & `app/sitemap.ts` — Dynamic SEO & AI crawler routes
- `public/llms.txt` & `public/logo.svg` — AI discovery summary & brand logo
- `lib/course.ts` — Centralized course title, pricing, instructor, 5-day curriculum, and FAQs
- `lib/crypto.ts` — Web Crypto HMAC-SHA256 signing & verification utilities

## Local Development

```bash
npm install
npm run dev
```

Preview the production Cloudflare Worker bundle locally:

```bash
npm run build
npm run start
```

Deploy to Cloudflare Workers:

```bash
npm run deploy
```

## Environment Variables
Copy `.env.example` to `.env.local` (or configure secrets in Cloudflare Workers) when enabling Stage 2–3 integrations. Set `NEXT_PUBLIC_SITE_URL` to your production domain for canonical URLs and sitemaps.
