# Changelog

All notable changes to **PranaFlow** are documented in this file.

## [0.1.0] - 2026-12-04

### Added
- Scaffolded Next.js App Router project with `vinext` targeting Cloudflare Workers (`cloudflare.config.ts`, `vite.config.ts`).
- Built customer-facing pages: `/` (landing), `/checkout`, `/confirmation`, `/login`, and `/watch`.
- Configured **Yoga for Stress Relief** as a **5-Day Program (45 mins/day)** at `₹399` with 90-day access in `lib/course.ts`.
- Designed dedicated 2-column course player (`/watch`) with interactive Day 1–5 playlist, Previous/Next navigation, and completion progress tracking.
- Created custom PranaFlow lotus SVG logo (`app/components/Logo.tsx`, `public/logo.svg`, `app/icon.svg`).
- Added SEO & AI-crawler support: OpenGraph/Twitter metadata, `Course` + `FAQPage` JSON-LD, `app/sitemap.ts`, `app/robots.ts` (including AI crawler rules), and `public/llms.txt`.
- Added Web Crypto HMAC-SHA256 helper (`lib/crypto.ts`) and `/api/poc-check` for Cloudflare Workers compatibility verification.
- Mobile UX enhancements: fixed `/watch` player spacing at `375px`, added sticky bottom mobile CTA and `<details>` FAQ accordions on `/`, and prioritized Order Summary on mobile `/checkout`.
