# iampolio

Personal portfolio of Mochammad Ilham Maulana, Software Engineer and Platform Architect. Built with Vue 3, TypeScript, Vite, Tailwind CSS v4, and GSAP with Lenis smooth scrolling.

Live deployment: https://iampolio.pages.dev/

## Overview

The application is structured as a single-page portfolio highlighting enterprise software engineering, high-throughput microservices, and transactional platforms. It is designed to run reliably with or without an active backend API through an offline-first mock fallback layer.

## Architecture and Stack

- Framework: Vue 3 with Composition API (`<script setup lang="ts">`)
- Type System: TypeScript (strict mode) via `@vue/tsconfig` and `vue-tsc`
- Build Tool: Vite 6 with `@tailwindcss/vite`
- Styling: Tailwind CSS v4 with dark surface design tokens and CSS variables
- Animations: GSAP 3 with ScrollTrigger, synchronized with Lenis 1 smooth scrolling
- Routing: Vue Router 4 (HTML5 history mode)
- HTTP Client: Axios with resilient fallback to local mock data (`src/mock/`)
- Deployment Target: Cloudflare Pages

## Core Capabilities

- Interactive System Console: 3D perspective terminal on the homepage displaying microservice node topology, live telemetry traces, and latency/SLA metrics.
- Flagship Systems Showcase: Pinned scroll section cycling through production architectures for Bank BRI, Telkomsel, and IFG Life.
- Engineering Archive: Scannable project catalog with category filters, search by tech stack, eager/lazy image loading strategy, and architectural schematic fallbacks.
- Case Study Inspector: Accessible modal detailing business problems, architectural decisions, technical challenges, and validated impact metrics, with keyboard navigation (Esc, ArrowLeft, ArrowRight) and Lenis scroll isolation.
- Career Timeline: Interactive work history with subpixel-aligned milestone nodes across banking, consulting, and enterprise platforms.
- Client-Side SEO: Per-route dynamic title, meta description, canonical URL, and Open Graph tag management (`src/utils/seo.ts`).

## Project Structure

```text
src/
├── assets/            # SVG icons, illustrations, and logos
├── components/        # Atomic UI components (Button, Tabs, Cursor)
├── configs/           # Axios instance and route definitions
├── container/         # Domain-specific page section containers
│   ├── home/          #   Hero, About, Showcase, Window bento, Tech, Certifications, Awards
│   ├── works/         #   Project catalog and case study inspection modal
│   ├── experience/    #   Career timeline and milestone tracking
│   └── services/      #   Engineering and architecture offerings
├── directives/        # Custom Vue directives (v-reveal scroll blur-to-focus, v-spotlight)
├── layout/            # Shell components (Navbar, Hero, Footer, Layouts)
├── mock/              # Static JSON fallback data (works.json, experience.json)
├── pages/             # View route wrappers
├── service/           # Data access layer and canonical enrichment mapping
└── utils/             # GSAP and Lenis animation helpers, constants, and SEO utilities
public/
├── img/               # Production screenshots
├── robots.txt         # Crawler indexing rules
└── sitemap.xml        # Canonical URL index
```

## Getting Started

Prerequisites: Node.js 18+ and Yarn 1.22+.

```bash
# Install dependencies
yarn install

# Start local development server
yarn dev

# Type-check and production build
yarn build

# Preview the production build locally
yarn preview
```

## Deployment Notes

Static assets and client-side routing are configured for Cloudflare Pages.

If migrating to a custom domain, update the canonical URL in these four locations simultaneously:
1. `index.html` (default meta tags)
2. `public/robots.txt` (sitemap directive)
3. `public/sitemap.xml` (canonical URL definitions)
4. `src/utils/seo.ts` (`SITE_URL` constant)

## License

Copyright (c) Mochammad Ilham Maulana. All rights reserved.
