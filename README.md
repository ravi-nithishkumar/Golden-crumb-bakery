# Golden Crumb Bakery

A responsive, independently built artisan bakery storefront crafted with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Designed around a warm **cream, espresso brown, and muted gold** visual palette, it includes signature product collections, a filterable daily menu, curated gift boxes, an oven schedule, customer testimonials, a validated contact form, and a simulated online order drawer.

> **Illustrative Demo Content:** Sample prices, testimonials, contact details, oven schedule, and checkout flow are illustrative frontend demonstrations. No real payments are charged and no API keys or environment secrets are required to run this project.

## Live Preview

- **Temporary Preview URL:** [https://louise-reviews-too-aspects.trycloudflare.com/bakery](https://louise-reviews-too-aspects.trycloudflare.com/bakery) *(Cloudflare quick tunnel — active while the local dev server and tunnel process remain running)*
- **Root App Preview:** [https://louise-reviews-too-aspects.trycloudflare.com/](https://louise-reviews-too-aspects.trycloudflare.com/)

## Features

- **Editorial Cream, Brown & Gold Theme:** Soft cream surfaces (`#faf6f0` / `#fffdf9`), warm linen bands (`#f2e9dc`), deep espresso contrast (`#2c1d14` / `#5c3824`), and muted gold accents (`#b8893f` / `#8f6724`).
- **Responsive Layout:** Desktop, tablet, and mobile navigation with a collapsible mobile drawer and keyboard `Escape` dismissal for overlays.
- **Signature Bakery Collections:** Four visual collection cards (*Hearth Sourdough*, *Butter Viennoiserie*, *Seasonal Tarts*, *Espresso & Pairings*) that smoothly scroll to and filter the menu.
- **Interactive Daily Menu:** 10 realistic bakery items with category tabs, allergen metadata, sample prices, and live `+` / `−` bag controls.
- **Curated Gift Boxes:** Dark espresso & gold feature band with one-click bundle add-to-bag buttons (*Morning Pastry Box* and *Weekend Brunch Table*).
- **Our Story & Daily Oven Schedule:** Bakery story pillars alongside a fresh-from-the-oven timeline (`7:00 AM` to `12:00 PM`).
- **Customer Testimonials:** Three clearly labeled sample review cards with 5-star gold ratings.
- **Validated Contact Form:** Inline validation for name, email, topic, and message with confirmation state.
- **Simulated Online Order Drawer:** Pickup/delivery toggle, pickup window selector, live subtotal/delivery/tax/total calculations, validation, and `GC-XXXX` demo order confirmation.
- **Static Export Ready:** Preconfigured with `output: "export"` for effortless hosting on Vercel, Netlify, or GitHub Pages.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, static export)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## Project Structure

```text
golden-crumb-bakery/
├── public/
│   ├── .nojekyll                        # Ensures _next assets load on GitHub Pages
│   └── images/bakery/                   # Local bakery photography
├── src/
│   ├── app/
│   │   ├── globals.css                  # Tailwind v4 & theme font variables
│   │   ├── layout.tsx                   # Page metadata & root layout
│   │   └── page.tsx                     # Renders Golden Crumb Bakery at /
│   ├── components/bakery/
│   │   └── bakery-site.tsx              # Main responsive storefront component
│   ├── lib/
│   │   ├── bakery-data.ts               # Menu, collections, schedule & basePath helper
│   │   └── utils.ts                     # Tailwind class merge helper
│   └── types/
│       └── css.d.ts
├── next.config.ts                       # Static export & optional basePath config
└── package.json
```

## Getting Started Locally

### Prerequisites
- Node.js 20+
- `pnpm` (or `npm` / `yarn`)

### Install & Run

```bash
git clone https://github.com/ravi-nithishkumar/golden-crumb-bakery.git
cd golden-crumb-bakery
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start the local Next.js development server |
| `pnpm typecheck` | Run TypeScript type checks (`tsc --noEmit`) |
| `pnpm lint` | Run ESLint checks |
| `pnpm build` | Build the static production site into `./out` |

## Deployment

### Option 1: Vercel (Recommended — Zero Config)
1. Import `https://github.com/ravi-nithishkumar/golden-crumb-bakery` into [Vercel](https://vercel.com/new).
2. Keep the default Next.js settings (`NEXT_PUBLIC_BASE_PATH` left unset).
3. Click **Deploy**.

### Option 2: Netlify
1. Connect the GitHub repository in [Netlify](https://app.netlify.com/).
2. Set **Build command** to `pnpm build` and **Publish directory** to `out`.
3. Click **Deploy site**.

### Option 3: GitHub Pages (Static Hosting)
1. In your GitHub repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Create `.github/workflows/deploy-pages.yml` in the GitHub web editor (Add file → Create new file) with:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - run: pnpm install --no-frozen-lockfile
      - run: pnpm build
        env:
          NEXT_PUBLIC_BASE_PATH: /golden-crumb-bakery
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

3. Commit the workflow file on `main`. Once the Action completes, your site will be live at `https://ravi-nithishkumar.github.io/golden-crumb-bakery/`.

## License & Notes

Built independently without copying external website builder source code. Replace the illustrative contact details, sample prices, and simulated checkout/contact handlers with your live backend (e.g., Stripe, Formspree, or Resend) before taking real customer orders.
