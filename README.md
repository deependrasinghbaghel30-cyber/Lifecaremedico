# Reusable Medical Store Website — Next.js 14 + TypeScript + Tailwind CSS

A production-ready, config-driven pharmacy/medical store website. To launch
it for a brand new store, you edit **one file** — everything else is
already wired up to read from it.

## Setup

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # run the production build
```

Add your images to `public/images/` (see `public/images/README.txt` for the
exact filenames the config expects: logo.png, hero.jpg, about.jpg,
gallery-1.jpg … gallery-4.jpg).

Deploy: push to GitHub → import in Vercel → done. No extra config needed.

## The one file you edit: `src/config/site.config.ts`

| Field | What it controls |
|---|---|
| `business.name/shortName/tagline/about` | Store name & copy everywhere |
| `business.logo/heroImage/aboutImage` | Image paths (files live in `public/images`) |
| `business.licenseNumber` | Drug license number shown in footer & Contact (builds trust, often legally required) |
| `business.areaServed` | Neighbourhoods used in local SEO structured data |
| `business.siteUrl` | Real production domain — used for metadata, sitemap, structured data |
| `business.seo` | Page title, meta description, keywords |
| `contact.*` | Phone, WhatsApp number, address, Maps embed/directions/reviews links |
| `whatsappMessages` | Pre-filled WhatsApp text per CTA (hero/delivery/contact/reviews) |
| `hours.schedule` | Opening hours — the "Open Now/Closed" badge computes itself from this |
| `theme` | 6 hex colors — swap the whole palette without touching any component |
| `categories` / `whyUs` | Icon + title + description arrays (icon names come from `src/lib/icons.ts`) |
| `googleRating` / `googleReviews` | Real Google star rating + a few real reviews |
| `testimonials` / `gallery` | Real customer quotes & real store photos |

Nothing in `src/components` or `src/app` needs to change for a new store.

## Architecture

```
src/
  config/site.config.ts     ← single source of truth (edit this)
  types/config.ts           ← TypeScript shape of the config
  lib/
    whatsapp.ts              helpers: getWhatsAppLink(), getTelLink()
    hours.ts                 open/closed logic, 12hr time formatting
    theme.ts                 hex → CSS variable conversion for the palette
    seo.ts                   Metadata + JSON-LD builders
    icons.ts                 icon-name → lucide-react component registry
  components/
    ui/                      Button, Container, SectionHeading, IconCard — generic, reused everywhere
    layout/                  Header, Footer, FloatingActionBar, FloatingButtons
    sections/                Hero, About, WhyChooseUs, ProductCategories, HomeDelivery,
                              GoogleReviews, Testimonials, Gallery, Contact, GoogleMap
  app/
    layout.tsx                fonts, theme injection, JSON-LD, floating widgets
    page.tsx                   assembles all sections in order
    sitemap.ts / robots.ts     SEO
```

Every section component imports `siteConfig` directly and renders from it —
no prop drilling, no risk of forgetting to pass a prop when reusing a
component elsewhere.

## What's built in
- **Floating Action Bar** (mobile): Call / WhatsApp / Directions / Home Delivery, always reachable
- **Floating Call + WhatsApp circles** (all screen sizes)
- Sticky header with mobile menu
- Live "Open Now / Closed" badge, computed client-side from `hours.schedule`
- Every WhatsApp CTA opens a **pre-filled, context-specific message**
- **FAQ section** with FAQPage structured data (answers doubts before they message, plus SEO rich-result eligibility)
- Scroll-in animations (`animate-fade-up`), respects `prefers-reduced-motion`
- Pharmacy/LocalBusiness JSON-LD with aggregate rating + area served, for local SEO
- **Web manifest** (`app/manifest.ts`) — installable "Add to Home Screen" support
- **Branded 404 page** — still shows Call/WhatsApp CTAs instead of a dead end
- **Privacy Policy + Terms pages** — baseline copy, required for Google/Meta Ads
- **Google Analytics 4 + Meta Pixel wiring** — add IDs in `site.config.ts.analytics`; scripts load only if IDs are present, so there's zero third-party cost by default
- `next/image` everywhere → automatic image optimization, lazy loading, correct `sizes`
- `next/font` self-hosted Google Fonts → no external font request, better Core Web Vitals
- Fully typed config (`SiteConfig`) — a typo or missing field fails at build time, not in production
- No dashboard, login, payment, inventory, or chatbot — pure marketing/lead-gen site

## Progressive Web App (PWA)

This site is fully installable on Android and desktop, and works offline
for previously visited pages.

**What's included:**
- `/manifest.json` — served from `src/app/manifest.json/route.ts`, built from `site.config.ts` (name, colors, icons stay in sync automatically)
- `public/sw.js` — hand-written service worker: network-first for pages (with `/offline.html` fallback), cache-first for hashed build assets, stale-while-revalidate for images/fonts
- `public/icons/` — 192×192, 512×512, maskable variants, and a 180×180 Apple touch icon, all generated from the logo
- **Native install prompt** — `InstallBanner` (top of page) triggers Chrome/Edge/Android's real install dialog when the browser supports it
- **Elegant manual guide** — on iOS Safari (which has no install-prompt API) or any other browser without native support, a step-by-step modal explains Share → Add to Home Screen (iOS) or the browser menu → Install app (Android/desktop)
- A permanent **"Install App"** link in the footer, for anyone who dismissed the banner earlier
- A **floating "Install App" pill** next to the Call/WhatsApp circles — always visible while the app isn't installed, disappears automatically the moment it is (or if already running as an installed app)
- `appleWebApp`, `mobile-web-app-capable`, and theme-color meta tags — set via `src/lib/seo.ts` and the `viewport` export in `src/app/layout.tsx`

**Regenerating icons after a real logo is provided:**
```bash
npm install          # installs sharp, used only by this script
npm run generate:icons
```
This reads `public/images/logo.png` and rewrites every icon size in `public/icons/`.

**Testing PWA behaviour:**
The service worker only registers in production builds (registering in dev
would cache stale hot-reloaded files). To test installability, offline mode,
and the Lighthouse PWA audit:
```bash
npm run build
npm run start
```
Then open Chrome DevTools → Lighthouse → run a PWA audit, or Application →
Manifest / Service Workers to inspect both directly.

**Note on HTTPS:** installability and service workers require HTTPS in
production (Vercel provides this automatically) — `localhost` is exempt for
local testing.

## Production Audit (latest pass)

A full audit was run using esbuild (real syntax verification across all 41
TS/TSX files), Node's `--check` (service worker syntax), a runtime test
suite (34 assertions against the actual config/lib logic — store-hours
boundary times, WhatsApp/tel link formats, structured data, icon mappings,
manifest fields), and computed WCAG contrast ratios for every text/background
color pair in the theme.

**Issues found and fixed:**
- **TypeScript error** — `InstallGuideModal.tsx` referenced `React.ReactNode`
  without importing React; would have failed the build. Fixed with a proper
  `ReactNode` type import.
- **Accessibility (contrast) — WhatsApp buttons** — white text on the
  original WhatsApp green (`#25D366`) measured **1.98:1**, well below the
  4.5:1 WCAG AA minimum for text. Replaced with WhatsApp's own darker brand
  green (`#075E54`, used in their desktop app header) — now **7.67:1**,
  still instantly recognizable as WhatsApp, and applied everywhere the
  button appears (header, hero, floating buttons, mobile action bar, footer).
- **Accessibility (contrast) — small text labels** — the "today" row in the
  store-hours table and the "Directions" label in the mobile action bar
  used `amberDark` text on white (**3.13:1**, fails for real text, amber is
  still fine for icons). Switched both to `pine` (**11.95:1**).
- **Missing placeholder photos** — `hero.jpg`, `about.jpg`, and the 4
  gallery photos didn't exist yet, which would have shown broken images on
  first run. Generated clear "Replace this image" placeholders so the site
  renders cleanly before real photos are uploaded.

**Verified clean (no issues found):**
- Every `@/...` import resolves to a real file and export
- Every internal anchor link (`#about`, `#delivery`, etc.) matches an actual
  section `id` — no broken in-page navigation
- Every `<Image>` has `alt` text; every icon-only button has `aria-label`
- Heading hierarchy is correct (one `<h1>` per page, `<h2>` per section,
  `<h3>` for card titles)
- No forms anywhere (by design — WhatsApp/Call is the only lead-capture path)
- Store-hours open/closed logic tested against exact boundary minutes
  (opens-at, closes-at, one-minute-before, one-minute-after)
- `manifest.json` output validated: has 192/512/maskable icons, valid hex
  theme colors, `display: standalone`, valid JSON
- Structured data (JSON-LD) is valid and matches the config

**Known, intentional placeholders (not bugs) — replace before real launch:**
- `business.siteUrl`, `contact.googleReviewsUrl` — marked with real values pending
- **`business.shortName` is 17 characters ("Life Care Medico")** — Android/iOS
  home-screen labels typically truncate after ~12–15 characters. Consider a
  shorter version (e.g. "Life Care") if the full name gets cut off with an
  ellipsis on the installed app icon — this is a one-line change in
  `site.config.ts`, not a bug, and is left as-is pending your decision.

**Limitation of this audit:** this sandbox has no network access, so a real
`npm install` + `next build` could not be executed here — dependency
resolution, version conflicts, and Next.js's own build-time checks can only
be confirmed by running `npm install && npm run build` after upload (Vercel
does this automatically on every deploy). Everything checkable without
installing packages — syntax, logic, links, accessibility, contrast, config
integrity — has been verified as described above.

## Before handing this to a client
- [ ] Real images in `public/images/` (see checklist in that folder)
- [ ] Real phone, WhatsApp number, address, Maps links, drug license number
- [ ] Real `business.siteUrl` (their actual domain) — used in metadata, sitemap, structured data
- [ ] Replace `public/images/logo.png` with the real logo, then run `npm run generate:icons` to regenerate all PWA icon sizes automatically
- [ ] Test installability on a real Android phone and iPhone before handing off (Chrome install banner, Safari "Add to Home Screen" guide)
- [ ] Add their GA4 / Meta Pixel IDs in `site.config.ts.analytics` if they're running ads
- [ ] Have the Privacy Policy / Terms text reviewed if the client wants it legally airtight (current copy is a reasonable baseline, not a lawyer-drafted document)

## What's intentionally NOT included (worth a follow-up project, not this one)
- Multi-language toggle (Hindi/English) — relevant for this market, but changes the whole content model
- Enquiry form as a WhatsApp fallback for the rare visitor without WhatsApp installed
- Click-event tracking on individual Call/WhatsApp buttons (currently tracks pageviews only — button-level conversion tracking needs a small client-side wrapper around Button)
- Blog / health-tips section for ongoing SEO content
- Multi-tenant setup (one config → many live sites via environment variables) if you start reselling this at scale

## Business-owner review — changes made before shipping

Reviewing this as the store owner, three things mattered most: **can a
worried customer reach me in one tap, do I look credible enough to trust
with medicines, and does anything slow them down before they message me.**

- **WhatsApp is the primary CTA everywhere**, not "Contact Us" — it's
  the lowest-friction path from "I need medicine" to an actual message,
  and it's pre-filled so the customer doesn't have to type context.
- **Drug license number is now visible** (footer + Contact section) —
  for a pharmacy specifically, this is a real trust signal Indian
  customers look for and one competitors often skip.
- **Open/Closed badge sits above the fold in the hero**, not buried in a
  contact section — it answers "can I even order right now" before the
  customer scrolls.
- **Google rating is shown as a number + stars near the top of Reviews**,
  not just a list of quotes — a 4.8 with a real review count is what
  actually moves trust, quotes alone don't.
- **Kept the delivery process to 4 concrete steps** instead of vague
  "fast and easy" copy — specific steps reduce the "will this actually
  work" doubt that stops people from messaging in the first place.
- **Images are optimized via `next/image`** — for a mobile-first,
  3G/4G audience, load speed directly affects whether someone waits
  around to see the WhatsApp button at all.
