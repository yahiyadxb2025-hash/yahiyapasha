# Yahiyapasha.com

**Official Digital Repository of Hazrat Syed Mohammed Yahiya Pasha RH** — a premium, shrine-inspired spiritual heritage website built with Next.js, Tailwind CSS, and Framer Motion.

The design language (deep emerald, shrine gold, ivory, Islamic geometric ornaments, immersive hero, layered cards, refined motion) is inspired by imamali.net, recreated with original code and visuals — no copyrighted assets are used. All imagery is built from CSS gradients and inline SVG, so nothing can break or fail to load.

---

## What's included

**Pages / routes**

| Route | Description |
|-------|-------------|
| `/` | Full homepage (12 sections) |
| `/biography` | Life & journey |
| `/teachings` | Irshadat & teachings |
| `/legacy` | Continuing legacy + four sons + mission |
| `/media` | Media & heritage archive (tabbed gallery) |
| `/contact` | Visit & connect |
| `/books` | Books & publications library |
| `/urs` | 75th Urs Mubarak programme |
| `/sons/[slug]` | Individual son profiles (4) |

**Homepage sections:** Header, Hero, Spotlight, Introduction, Teachings, Legacy, Four Sons, Mission Today, Works & Teachings, Media & Heritage, Visit & Connect, Footer.

**Features**
- Sticky header — transparent over the hero, turns to glass on scroll, animated mobile menu, active-link highlight.
- Language switcher (English / Roman Urdu) in the desktop header and mobile menu, with preference saved in the browser.
- Framer Motion micro-interactions: hero reveal & slow zoom, floating light dust, scroll-progress bar, staggered card reveals, timeline draw, gallery mask sweep, gold shimmer badges.
- Fully responsive, mobile-first, SEO metadata, reduced-motion friendly.

---

## How to edit the content

Almost all text lives in two files — no need to touch the components:

- **`lib/content.js`** — every section's headings, paragraphs, buttons, and the Roman Urdu translations. English is the source of truth; Roman Urdu (the `ur` object) only overrides what you translate and falls back to English for the rest.
- **`lib/data.js`** — the four sons (names, roles, notes), the books list, and the media gallery tiles.

To add real Roman Urdu later, just fill in more fields inside the `ur` object in `lib/content.js`.

---

## Deploying to Vercel (recommended — no terminal needed long-term)

You don't have Node.js installed locally, and that's fine — Vercel builds the site for you in the cloud. Here is the click-by-click path.

### Step 1 — Put the project on GitHub
1. Create a free account at **https://github.com** (skip if you have one).
2. Click the **+** (top-right) → **New repository**. Name it `yahiyapasha` → **Create repository**.
3. On the next screen click **uploading an existing file**.
4. Open the project folder on your Mac:
   `Documents/Yahiyapasha.com`
   Select **everything inside it** and drag the files into the GitHub upload box.
   - ⚠️ Do **not** upload the `node_modules` or `.next` folders if they exist (they don't yet — good).
5. Scroll down → **Commit changes**.

### Step 2 — Deploy with Vercel
1. Go to **https://vercel.com** → **Sign up** → **Continue with GitHub**.
2. Click **Add New… → Project**.
3. Find your `yahiyapasha` repository → **Import**.
4. Vercel auto-detects **Next.js** — leave every setting as-is.
5. Click **Deploy** and wait ~1–2 minutes.
6. You get a live URL like `yahiyapasha.vercel.app`. 🎉

### Step 3 — Connect your real domain (yahiyapasha.com)
1. In the Vercel project → **Settings → Domains**.
2. Type `yahiyapasha.com` → **Add**, and follow the DNS instructions Vercel shows (you set these at wherever you bought the domain).

After this, **any future edit you make on GitHub auto-redeploys the live site** — no terminal ever again.

---

## Running it locally (optional, only if you want to preview on your Mac first)

You would need Node.js once:

1. Install Node.js LTS from **https://nodejs.org** (the big green button).
2. Open the **Terminal** app, then run:
   ```bash
   cd ~/Documents/Yahiyapasha.com
   npm install
   npm run dev
   ```
3. Open **http://localhost:3000** in your browser.

To create a production build: `npm run build` then `npm run start`.

---

## Tech stack
- **Next.js 14** (App Router)
- **Tailwind CSS 3**
- **Framer Motion 11**
- **next/font** (Cinzel, Cormorant Garamond, Inter)

## Project structure
```
app/                 # routes (each folder = a page)
  layout.jsx         # global shell: fonts, header, footer, providers
  page.jsx           # homepage
  globals.css        # design system (colors, buttons, textures)
  biography/ teachings/ legacy/ media/ contact/ books/ urs/ sons/[slug]/
components/
  Header, Footer, ScrollProgress, LanguageProvider, LanguageSwitcher
  sections/          # the 10 homepage sections
  ui/                # Icons, Ornaments, Reveal, SectionHeading, PageHero
lib/
  content.js         # all text + Roman Urdu translations
  data.js            # sons, books, gallery data
tailwind.config.js   # theme: emerald/gold/ivory palette, animations
```
