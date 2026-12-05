# The Invoicing Shed website

The public website for The Invoicing Shed app: landing page, FAQ, contact, privacy policy, terms, account deletion, the email-confirmed page and the sign-in CAPTCHA page.

It is a plain static site (no build step). It is hosted on Cloudflare Pages at https://theinvoicingshed.co.uk. GitHub Pages (https://hcgx3.github.io/theinvoicingshed-legal) stays live during the move.

## Pages

- `index.html` landing page
- `join.html` + `join.js` "Join the list" form (launch list and Founding Testers). Saves to the `signups` table in Supabase. Add `?src=ig` (or fb, tiktok, li...) to links in posts to see which channel brought each sign-up.
- `faq.html` frequently asked questions
- `contact.html` support contact
- `privacy.html`, `terms.html`, `delete-account.html` policy pages
- `confirmed.html` shown after a user confirms their email (Supabase Site URL)
- `reset-password.html` where users choose a new password from the reset email (must be in Supabase Redirect URLs)
- `captcha.html` + `captcha.js` Cloudflare Turnstile page used by the app at sign-in. Keep the path unchanged.
- `404.html` not-found page
- `_headers` security headers for Cloudflare Pages
- `.assetsignore` keeps design notes off the live site

Shared look lives in `style.css` (home page extras in `home.css`). The design follows British road signs: see `DESIGN.md`. Fonts (Overpass) and images live in `assets/`.

`PRODUCT.md`, `DESIGN.md` and `.impeccable/` are design notes for developers. `.assetsignore` stops Cloudflare uploading them to the website.

## App Store launch

The home page shows a yellow "Coming soon" sign. When the app is live on the App Store, open `index.html`, change `<body>` to `<body class="live">` and commit. The green "Out now" sign with the App Store button then shows instead. The button links to `https://apps.apple.com/gb/app/id6839769887` (the app's Apple ID from App Store Connect).

## Cloudflare Pages setup

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, pick this repo.
2. Production branch `main`. Framework preset None. Build command empty. Output directory `/`.
3. Custom domains > add `theinvoicingshed.co.uk` (and `www.theinvoicingshed.co.uk`).
4. Turnstile > the app's widget > Hostnames > add `theinvoicingshed.co.uk`.
