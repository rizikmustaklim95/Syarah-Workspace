# SEO — Technical Implementation

> **How Syarah.com achieves search engine visibility** from a technical perspective.

---

## Server-Side Rendering (SSR)

Syarah uses **Razzle** (not Next.js) for SSR:
- Every page is **server-rendered** — Google crawlers receive fully rendered HTML
- Critical pages have `getFullPageData` — data fetched on the server before rendering
- `getSeoData` function generates meta tags per page
- `getHeaderTags` provides custom header elements

---

## URL Architecture

| URL Pattern | Page | SEO Value |
|-------------|------|-----------|
| `/` | Homepage | Brand keywords |
| `/autos` | All cars | Category page |
| `/autos/new-cars` | New cars | "new cars Saudi Arabia" |
| `/autos/used-cars` | Used cars | "used cars Saudi Arabia" |
| `/autos/:make` | Brand page | "Toyota cars Saudi Arabia" |
| `/autos/:make/:model` | Model page | "Toyota Camry Saudi Arabia" |
| `/autos/:make/:model/:year` | Year page | "Toyota Camry 2024" |
| `/years/:year` | Year all makes | "2024 cars" |
| `/car-prices` | Price guide | "car prices Saudi Arabia" |
| `/car-prices/:make/:model` | Model pricing | "Toyota Camry price" |
| `/financing` | Finance landing | "car financing Saudi Arabia" |

---

## Structured Data

| Schema Type | Where | Purpose |
|-------------|-------|---------|
| **WebSite** | Homepage | Enables Google sitelinks search box |
| **SearchAction** | Homepage | Google search-within-site feature |
| **BreadcrumbList** | All pages | Breadcrumb trail in search results |
| **Product** | Car detail | Price, availability in rich results |

---

## Meta Tags

Each page generates via `seoData`:
- `metaTitle` — browser tab + search result title
- `metaDescription` — search result description
- `canonical` — prevents duplicate content
- `openGraph` — Facebook/Twitter/LinkedIn sharing
- `robots` — index/noindex control
- `alternateLanguages` — hreflang for AR/EN

---

## Preload Strategy

Hero images are **preloaded via SSR** — separate images for mobile and desktop are added as `<link rel="preload">` tags to prevent layout shift and improve Core Web Vitals.

---

## Robots & Indexing

The `robotsIndexFollow` function controls per-page indexing:
- Query-parameter pages may get `noindex` to prevent thin content
- Main pages are `index, follow`

---

> **Parent**: [← SEO](../README.md)
