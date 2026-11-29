---
name: The Invoicing Shed
description: British road signage for getting paid. Sign colours carry invoice states, so the site reads at a glance like a junction.
colors:
  motorway: "#0b4ea2"
  motorway-deep: "#083c7d"
  route: "#00703c"
  route-deep: "#00562e"
  works: "#ffd200"
  warn: "#c8102e"
  plate: "#ffffff"
  plate-ink: "#111418"
  plate-muted: "#3a4148"
  lead-on-blue: "#e3ecf8"
  ground: "#eef0ee"
  surface: "#ffffff"
  ink: "#111418"
  muted: "#474f58"
  line: "#c9cec9"
  link: "#0b4ea2"
  verge: "#23272b"
  verge-text: "#d6dad6"
  bezel: "#0d1117"
  ground-dark: "#141618"
  surface-dark: "#1d2023"
  ink-dark: "#eceeec"
  muted-dark: "#b4bab4"
  line-dark: "#353a3e"
  link-dark: "#8fc0ff"
typography:
  display:
    fontFamily: "Overpass, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "clamp(2.3rem, 5.6vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "0"
  headline:
    fontFamily: "Overpass, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "clamp(1.6rem, 3.6vw, 2.2rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "0"
  headline-doc:
    fontFamily: "Overpass, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "clamp(2rem, 5vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0"
  title:
    fontFamily: "Overpass, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 800
    lineHeight: 1.2
  destination:
    fontFamily: "Overpass, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 2.2vw, 1.5rem)"
    fontWeight: 800
    lineHeight: 1.15
  body:
    fontFamily: "Overpass, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  label:
    fontFamily: "Overpass, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 800
    lineHeight: 1
rounded:
  patch: "4px"
  post: "6px"
  plate-sm: "8px"
  button: "10px"
  plate: "12px"
  sign: "14px"
spacing:
  gutter: "20px"
  section: "28px"
  band: "48px"
  sign-pad: "32px"
  sign-pad-mobile: "24px"
  keyline-inset: "10px"
components:
  button-primary:
    backgroundColor: "{colors.motorway}"
    textColor: "{colors.plate}"
    rounded: "{rounded.button}"
    padding: "13px 22px 11px"
  button-primary-hover:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.motorway}"
  button-primary-active:
    backgroundColor: "{colors.motorway-deep}"
    textColor: "{colors.plate}"
  button-on-works:
    backgroundColor: "{colors.plate-ink}"
    textColor: "{colors.works}"
    rounded: "{rounded.button}"
    padding: "13px 22px 11px"
  button-on-works-hover:
    backgroundColor: "{colors.works}"
    textColor: "{colors.plate-ink}"
  sign-blue:
    backgroundColor: "{colors.motorway}"
    textColor: "{colors.plate}"
    rounded: "{rounded.sign}"
    padding: "{spacing.sign-pad}"
  sign-green:
    backgroundColor: "{colors.route}"
    textColor: "{colors.plate}"
    rounded: "{rounded.sign}"
    padding: "{spacing.sign-pad}"
  sign-yellow:
    backgroundColor: "{colors.works}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.sign}"
    padding: "22px 32px"
  sign-white:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.sign}"
    padding: "{spacing.sign-pad}"
  patch:
    backgroundColor: "{colors.works}"
    textColor: "{colors.plate-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.patch}"
    padding: "6px 8px 4px"
  overdue-tag:
    backgroundColor: "{colors.warn}"
    textColor: "{colors.plate}"
    rounded: "{rounded.patch}"
    padding: "0 6px"
  faq-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.plate}"
    padding: "14px 18px 12px"
  site-header:
    backgroundColor: "{colors.motorway}"
    textColor: "{colors.plate}"
    height: "64px"
  site-footer:
    backgroundColor: "{colors.verge}"
    textColor: "{colors.verge-text}"
    padding: "28px 0 40px"
---

# Design System: The Invoicing Shed

## Overview

**Creative North Star: "The Junction"**

The site is a set of British road signs pointed at getting paid. Each block of content is a sign panel: a flat coloured plate with rounded corners and an inset white keyline, lettered in one highway face. The colours mean what they mean on the road: blue for the main route (the app and making invoices), green for the primary route to getting paid, yellow for temporary notices such as "Coming soon", red only for overdue money, and white local signs for help and plain facts. A visitor should read the page the way a driver reads a junction: at speed, by colour first, words second.

Density is low and the type is big. Content is written as sign rows (an arrow, a destination, a distance) rather than marketing cards. Proof is the real app in a phone frame, never illustration. The world replaced an older generic navy and amber look; nothing from that look carries over.

The display face is Overpass, an open stand-in for UK Transport lettering; the owner chose to keep it (29 Nov 2026) rather than license Transport. Tracking stays at 0 on headings, as on real signs.

**Key Characteristics:**
- Flat coloured sign plates with a 3px inset keyline, 10px in from a 14px rounded edge.
- Colour carries meaning; it is never decoration.
- One face, Overpass, hierarchy by size and weight only.
- One drawn SVG arrow, rotated for every direction.
- Sign colours stay fixed in dark mode; only the page around them changes.
- Content as rows on a sign, separated by 2px white rules.

## Colors

A fixed, saturated road-sign palette on a pale grey-green verge, with neutrals that flip for dark mode.

### Primary
- **Motorway Blue** (motorway): the main sign colour. Hero sign, "Make the invoice" route sign, site header, primary buttons, links on white plates, the bars on countdown posts. Motorway Deep (motorway-deep) is the pressed state only.

### Secondary
- **Primary Route Green** (route): getting paid. Used for the "Get paid" route sign and nothing else on the home page. Route Deep (route-deep) is reserved as its pressed or dark partner.

### Tertiary
- **Temporary Sign Yellow** (works): temporary and attention. The "Coming soon" launch sign, route-number patches, the active nav underline, text selection and the focus ring.
- **Warning Red** (warn): overdue money and warnings only. Appears as a small inline tag on the word "overdue".

### Neutral
- **Plate White** (plate) and **Plate Ink** (plate-ink): the white local sign and its black lettering and keyline. Fixed in both themes.
- **Plate Muted** (plate-muted): secondary text on a white plate.
- **Lead on Blue** (lead-on-blue): the lead paragraph on the blue hero sign, a softened white.
- **Verge** (ground): the page background around the signs. Flips to ground-dark.
- **Surface** (surface), **Ink** (ink), **Muted** (muted), **Line** (line), **Link** (link): page text and structure. Each has a `-dark` partner applied under `prefers-color-scheme: dark`.
- **Hard Shoulder** (verge) with **Verge Text** (verge-text): the dark footer band in both themes.
- **Bezel** (bezel): the phone frame around app screenshots.

### Named Rules
**The Colour Is Law Rule.** Every sign colour keeps its road meaning. Blue is the app's main route, green is getting paid, yellow is temporary or coming soon, white is local help. A colour is never picked because it looks nice in a spot.

**The Red Means Overdue Rule.** Warning red marks overdue money or a genuine warning, and nothing else. It never fills a panel or a button.

**The Signs Don't Change at Night Rule.** Sign plates (motorway, route, works, warn, plate, plate-ink) keep their values in dark mode. Only ground, surface, ink, muted, line and link flip. A white local sign stays white on a dark page.

## Typography

**Display Font:** Overpass (with -apple-system, Segoe UI, Roboto, Arial)
**Body Font:** Overpass (same stack)

**Character:** One highway face across the whole site, self-hosted as a variable woff2 (100 to 900). Hierarchy comes from size and weight, as on a sign, never from a second family, italics or tracking.

### Hierarchy
- **Display** (800, clamp 2.3rem to 4.1rem, 1.04): the hero headline on the blue sign, max 13ch.
- **Headline** (800, clamp 1.6rem to 2.2rem, 1.15): home section headings. Text pages use **Headline Doc** (800, clamp 2rem to 2.6rem, 1.1) for the page h1 and 1.35rem/800 for h2.
- **Title** (800, 1.7rem): the heading on a route sign. Row and plate titles step down to 1.15rem/800.
- **Destination** (800, clamp 1.15rem to 1.5rem, 1.15): arrowed destination rows; the distance beside it is 600 at 0.72em.
- **Body** (400, 17px, 1.6): all running text, tabular numerals on, max 68ch on text pages. Lead text on signs is 1.18rem/1.5, max 40ch.
- **Label** (800, 0.82rem, 1): route-number patches and caption plates, mixed case.
- **Announcement** (900, clamp 1.8rem to 2.6rem): "Coming soon" on the yellow sign, the only use of 900.

### Named Rules
**The One Face Rule.** Overpass is the only typeface. Do not add a serif, a mono or a second sans.

**The Zero Tracking Rule.** Headings, labels and patches use letter-spacing 0 and mixed case, as road signs do. No uppercase tracked labels.

## Layout

Content sits in a 1120px container with a 20px side gutter. Text pages use a 760px reading column (padding 40px 20px 72px). Home sections stack with 28px vertical padding and a 48px top on each band after the hero. Sign panels pad at about 30 to 32px (44px 48px on the hero), dropping to 24px under 820px.

The hero is one full-width blue sign: a 1.25fr text column with destination rows and a 0.75fr column holding the phone screenshot, bottom-aligned so the phone rises out of the sign's lower edge. Under 820px it becomes one column and the phone is hidden; the screenshots stay available further down. Route signs sit two-up, the white facts plate is four columns (two at 900px, one at 820px, dividers turning from vertical to horizontal), and the screenshot row becomes a horizontal scroll-snap strip on phones at 72% width per frame.

Breakpoints: 900px and 820px.

## Elevation & Depth

Signs are flat. Depth comes from colour plates sitting on the verge, not from shadows. The only shadows in the system sit under the real phone screenshots, so the app reads as a physical object held up to the sign.

### Shadow Vocabulary
- **Phone lift** (`box-shadow: 0 14px 34px rgba(17, 22, 29, 0.18)`): under screenshot frames in the showcase.
- **Phone rise** (`box-shadow: 0 -4px 30px rgba(0, 0, 0, 0.25)`): under the hero phone where it rises from the sign.

### Named Rules
**The Flat Sign Rule.** Sign panels, plates, buttons and patches never carry a drop shadow. Only phone screenshots do.

## Shapes

Every sign has softly rounded corners (14px) and a 3px keyline drawn 10px inside its edge: white on blue and green, black on yellow and white. White plates used as content containers (summary box, FAQ items, captions) use a solid 3px black border instead, at 12px or 8px radius. Small parts step down: buttons 10px, countdown posts 6px, patches and tags 4px. Phone frames are a 8 to 9px bezel at 30 to 34px radius.

Arrows come from one SVG symbol, a solid road-sign arrow, rotated 0, 90, -90 or 180 degrees. Countdown posts are white posts with skewed blue bars (3, 2, 1), like the marker posts before a motorway exit.

### Named Rules
**The Inset Keyline Rule.** A coloured panel that is a sign carries the inset keyline. A panel without it is not a sign and should not borrow sign colours.

## Components

### Buttons
- **Shape:** gently rounded (10px), 3px inset ring in the fill colour so hover can swap fill and keep the edge.
- **Primary:** Motorway Blue with white 800 text, padding 13px 22px 11px, optional trailing arrow.
- **Hover / Active:** hover inverts to white with blue text; active is Motorway Deep. Transitions 160ms on `cubic-bezier(0.16, 1, 0.3, 1)`.
- **On yellow:** inside the yellow sign the button is Plate Ink with yellow text, inverting to yellow on hover.

### Sign panel
The core container. Blue, green, yellow or white plate, 14px radius, inset keyline. Link colour inherits the sign's lettering.

### Destination rows
Arrow, destination, optional distance, separated by 2px rules (white at 85% on colour, ink on white). Each row is one link. On hover the destination underlines and the arrow nudges 3px in its own direction (260ms).

### Route rows and patches
Rows on a route sign: a bold title, a short line, and a route-number patch naming the app tab. Patches are yellow with ink text, or outlined white (2px inset) when they sit on a coloured sign. The overdue tag is Warning Red with white 700 text, 4px radius, inline with body text.

### Cards / Containers (white plates)
- **Corner Style:** 12px (FAQ, summary at 14px), captions 8px.
- **Background:** Plate White in both themes.
- **Border:** solid 3px Plate Ink.
- **Internal Padding:** 14px 18px 12px for FAQ items.

### FAQ item
A native disclosure styled as a small white local sign. A drawn plus mark (two 3px bars) turns into a minus when open; no glyph icon.

### Navigation
Motorway Blue header bar, at least 64px tall, logo (34px icon with 2px white keyline) and 800-weight name on the left. Links are white 600; hover shows a translucent white 3px underline, the current page a yellow 3px underline. Wraps on small screens. Footer is the dark Hard Shoulder band with white links. Focus everywhere is a 3px yellow outline at 3px offset with a 6px ink halo, so it reads on every sign colour.

### Countdown post (signature)
A 46px by 120px white post with skewed blue bars counting 3, 2, 1 beside each setup step.

## Do's and Don'ts

### Do:
- **Do** put every content block on a sign plate with the inset keyline (3px at 10px inset, 14px radius).
- **Do** choose a sign colour by meaning: blue for the app and invoicing, green for getting paid, yellow for temporary notices, white for help and facts.
- **Do** write features as sign rows with arrows and patches, separated by 2px rules.
- **Do** use only the one drawn SVG arrow, rotated, for direction.
- **Do** show the real app in a phone bezel, labelled as sample data.
- **Do** keep Overpass at letter-spacing 0, mixed case, hierarchy by size and weight.
- **Do** keep sign colours unchanged in dark mode.

### Don't:
- **Don't** use Warning Red for anything except overdue money or a real warning.
- **Don't** lay features out as a grid of floating cards; they are rows on a sign.
- **Don't** add drop shadows to signs, plates or buttons.
- **Don't** add a second typeface, uppercase tracked labels or small eyebrow text above headings.
- **Don't** use emoji or icon-font glyphs; drawn SVG only.
- **Don't** use gradients or tinted glass on sign plates; plates are flat colour.
