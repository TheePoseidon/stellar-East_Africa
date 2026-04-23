# Stellar East Africa

A multi-page website for **Stellar East Africa** — a regional initiative bringing open blockchain financial infrastructure to Kenya, Uganda, Tanzania, Rwanda, and beyond. Built following Stellar's official brand guidelines: black, white, yellow, and grey.

## Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Hero, audience cards, solutions, network stats, use cases, grants, newsletter |
| About | `about.html` | Mission, values, team, partners, contact form |
| Developers | `developers.html` | Quickstart, SDKs, Horizon API, Soroban smart contracts, grants |
| Ecosystem | `ecosystem.html` | Filterable directory of anchors, wallets, exchanges, DeFi, infrastructure |

## Project Structure

```
stellar-East_Africa/
├── index.html
├── about.html
├── developers.html
├── ecosystem.html
├── assets/
│   ├── css/
│   │   └── main.css       # Full design system
│   └── js/
│       └── main.js        # Interactions & animations
└── README.md
```

## Brand Colors

| Color | Hex | Usage |
|---|---|---|
| Black | `#000000` | Primary backgrounds, nav, footer |
| White | `#FFFFFF` | Page backgrounds, text on dark |
| Yellow | `#FFC220` | CTA buttons, accents, highlights, logo |
| Yellow Dark | `#E6A800` | Hover / pressed states |
| Grey 100 | `#F5F5F5` | Light section backgrounds |
| Grey 200 | `#EBEBEB` | Borders on light backgrounds |
| Grey 500 | `#737373` | Secondary text |

## Tech Stack

- **HTML5** — semantic markup, no framework
- **CSS3** — custom properties (design tokens), CSS Grid, Flexbox
- **Vanilla JS** — nav scroll, hero text rotation, ecosystem filter, scroll animations
- **Google Fonts** — Inter (sans-serif), JetBrains Mono (code blocks)

No build step, no dependencies. Open any `.html` file directly in a browser.

## Features

- Sticky navigation with scroll blur effect
- Rotating hero taglines (animated)
- Scroll-triggered fade-in animations
- Ecosystem directory with category filter (Anchors, Wallets, Exchanges, DeFi, Infrastructure)
- Mobile-responsive layout (breakpoints at 1024px, 768px, 480px)
- Mobile hamburger nav
- Newsletter and contact forms with toast feedback
- Animated map dots for East African city nodes

## Getting Started

No installation required. Clone the repo and open `index.html`:

```bash
git clone https://github.com/TheePoseidon/stellar-East_Africa.git
cd stellar-East_Africa
# Open index.html in your browser
```

Or serve locally with any static server:

```bash
npx serve .
# or
python -m http.server 8080
```

## Built On

This site is built on the [Stellar Network](https://stellar.org/) — the world's open financial infrastructure for fast, low-cost cross-border payments and asset tokenization.

## License

MIT © 2026 Stellar East Africa
