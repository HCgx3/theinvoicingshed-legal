# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

UK sole traders and small businesses who invoice from their phone, often between jobs or on site (for example tradespeople on a building site, cleaners, freelancers). They want to get paid, know who owes them, and hand their accountant the right figures without spreadsheets.

## Product Purpose

The Invoicing Shed is an iPhone invoicing app (iOS only at launch; Android later). It makes professional PDF invoices, tracks payments and overdue money, and produces totals, VAT and debtors reports. This website (theinvoicingshed.co.uk) explains the app, answers questions, and hosts the privacy policy, terms, account deletion page, email-confirmed page and the app's sign-in robot check page. Success: a sole trader understands it in seconds and downloads it when it is on the App Store.

## Positioning

- UK made and run by one person.
- Works fully offline, on the phone, with no account needed (for example on a building site with no signal). An optional free account backs up and syncs.
- Built for UK VAT (20%, 5%, 0%, reverse charge, no VAT).
- New features are being added regularly.

## Operating Context

Static HTML/CSS site, no build step, hosted on Cloudflare Pages at https://theinvoicingshed.co.uk (Cloudflare strips `.html` from URLs). Repo: hcgx3/theinvoicingshed-legal.

## Capabilities and Constraints

- `captcha.html` + `captcha.js` are used by the app's Cloudflare Turnstile sign-in check. Never break them or change their path. Opened outside the app they show "This page is used by The Invoicing Shed app. Open the app to sign in."
- `confirmed.html` is the Supabase email-confirmed page. Keep its path.
- Pricing: freemium. A number of invoices are free, then a monthly subscription. The free allowance and the price are **not decided**: do not state numbers or "no subscription".
- Ads: the app may show ads in the future. Do not promise "no ads" in marketing copy. (The privacy policy currently says no advertising; it must be updated before ads are added.)
- App not yet on the App Store: say "Coming soon to the App Store" until Harry gives the listing link.
- Support email for now: theinvoicingshed@gmail.com (may move to a domain address).

## Brand Commitments

- Name: The Invoicing Shed (home screen name "Invoicing Shed").
- Existing app icon: `assets/icon-512.png`, `assets/favicon-64.png`.
- Voice: plain, friendly British English, short sentences, no jargon.

## Evidence on Hand

- Real app screenshots: `assets/screen-home.webp`, `assets/screen-invoices-dark.webp`, `assets/screen-reports.webp`.
- No testimonials, customer numbers, reviews or press yet. Do not invent any.

## Product Principles

1. Plain words over clever ones: a sole trader should never need to look anything up.
2. Show the real app doing the job rather than describing it.
3. Never promise what is not decided (price, ads, Android date).
4. Respect people's time: the site is short and gets to the point.

## Accessibility & Inclusion

Readable on small phones in bright daylight; good contrast; works without JavaScript.
