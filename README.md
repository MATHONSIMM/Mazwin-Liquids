# Mazwin Liquids Website

A premium, mobile-first, multi-page website for **Mazwin Liquids** — a purified water, purified ice, and fresh fruit smoothie brand. Built to feel like a national beverage brand: clean, modern, trustworthy, and fast.

> **Pure • Clean • Refreshing**

Mazwin Liquids is a South African (Rand pricing) purified water, purified ice, and fresh smoothie brand positioned as an affordable-but-premium everyday hydration company — think "corner-shop reliability with big-brand polish."

## Project Overview

This is a static, dependency-light marketing website covering the full customer journey: discovering the brand, browsing products and pricing, viewing a photo gallery, and getting in touch to place an order. It is built with hand-authored HTML5, CSS3 and vanilla JavaScript, styled on top of Bootstrap 5, using Font Awesome for icons, AOS for scroll animations, and Google Fonts (Poppins + Inter) for typography.

All product data (bottle sizes, pricing, smoothie flavours and add-ons) is sourced directly from Mazwin Liquids' official pricing poster and smoothie menu — no invented products or prices.

## Features

- **Home** — animated water-themed hero, featured products, brand intro, "Why Choose Us", testimonials, gallery preview, contact CTA
- **About** — company story, mission, vision, core values, quality commitment
- **Products** — tabbed catalog for Purified Water, Purified Ice, and Smoothies (11 flavours + add-ons), with official pricing
- **Gallery** — responsive grid with a custom-built, dependency-free lightbox (keyboard + click navigation)
- **Contact** — call/WhatsApp/Facebook quick-actions, validated contact form, business-hours table, and a clearly marked Google Maps placeholder
- Sticky, glassmorphic navigation with an animated hamburger menu and smooth scrolling
- Scroll-triggered animations (AOS), hover micro-interactions, floating WhatsApp button
- Full SEO: per-page meta descriptions/keywords, Open Graph + Twitter Card tags, JSON-LD structured data, `robots.txt`, `sitemap.xml`
- Accessibility: skip link, ARIA labels/roles, logical heading hierarchy, visible focus states, `prefers-reduced-motion` support
- Fully responsive across desktop, laptop, tablet and mobile

## Technology Stack

| Layer | Choice |
|---|---|
| Markup | HTML5 (semantic, per-page) |
| Styling | CSS3 + [Bootstrap 5](https://getbootstrap.com/) (grid, tabs, utilities) |
| Behaviour | Vanilla JavaScript (no framework) |
| Animation | [AOS – Animate On Scroll](https://michalsnik.github.io/aos/) |
| Icons | [Font Awesome 6](https://fontawesome.com/) |
| Fonts | [Google Fonts](https://fonts.google.com/) — Poppins (display), Inter (body) |

Bootstrap, Font Awesome and AOS are loaded via CDN — no build step, no `node_modules`, no bundler required.

## Folder Structure

```
Mazwin-Liquids-Website/
├── assets/
│   ├── css/
│   │   └── style.css          # design system: variables, layout, components, animations
│   ├── js/
│   │   └── main.js            # nav, hero bubbles, lightbox, form validation
│   ├── images/                # product photography, cropped from official brand posters
│   └── icons/                 # logo mark, favicon, touch icons
├── index.html                 # Home
├── about.html                 # About Us
├── products.html               # Products (Water / Ice / Smoothies)
├── gallery.html                # Gallery + lightbox
├── contact.html                # Contact + form + map placeholder
├── robots.txt
├── sitemap.xml
└── README.md
```

## Installation

No build tools or package managers are required.

```bash
git clone <your-repo-url>
cd Mazwin-Liquids-Website
```

Then simply open `index.html` in a browser, or serve it locally for a more realistic (CORS-safe) preview:

```bash
# Python
python -m http.server 8000

# Node (if you have npx available)
npx serve .
```

Visit `http://localhost:8000` (or the port `serve` prints).

## Deployment Guide (GitHub Pages)

1. Create a new GitHub repository (e.g. `Mazwin-Liquids`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Mazwin Liquids website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/Mazwin-Liquids.git
   git push -u origin main
   ```
3. In the repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then **Save**.
6. GitHub will publish the site at:
   `https://<your-username>.github.io/Mazwin-Liquids/`

Because every internal link uses relative paths (`about.html`, `assets/css/style.css`, etc.), the site works correctly both at a custom domain root and under a GitHub Pages project subpath.

## Content To Replace Before Launch

- **Contact page & footer**: physical address and business hours are placeholders (`[INSERT ADDRESS]`, `[INSERT HOURS]`) — update with real details.
- **Google Map**: replace the placeholder block in `contact.html` with a real Google Maps `<iframe>` embed once the address is confirmed.
- **Gallery**: the final three gallery tiles reuse existing poster artwork as placeholders — swap in real facility, delivery, or event photography (`assets/images/gallery-poster-*.jpg`).
- **Domain**: canonical URLs, Open Graph tags and `sitemap.xml` currently reference `https://www.mazwinliquids.co.za/` — update to your actual domain.
- **Social links**: Facebook link points to a placeholder profile URL — update with the real Mazwin Liquids Page URL.

## Future Improvements

- Wire the contact form to a real backend/email service (e.g. Formspree, Netlify Forms, or a serverless function) — it currently validates client-side only.
- Add an online ordering/cart flow if Mazwin Liquids moves beyond call/WhatsApp ordering.
- Replace cropped poster imagery with dedicated product photography for sharper detail.
- Add a blog/news section for recipes, hydration tips and promotions (SEO content growth).
- Add multi-language support if expanding beyond English-speaking markets.
- Introduce a lightweight image CDN or WebP/AVIF conversion for further performance gains.

---

Built for **Mazwin Liquids** — Pure • Clean • Refreshing.
