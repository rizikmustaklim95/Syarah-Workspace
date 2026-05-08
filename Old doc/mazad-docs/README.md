# Mazad — Syarah Auction Platform

> Comprehensive documentation for [mazad.syarah.com](https://mazad.syarah.com) — Syarah's real-time car auction platform.
>
> **Sources**: [Confluence PRD](https://syarah.atlassian.net/wiki/x/AQBzzw), [`auction-system` codebase](https://bitbucket.org/syarah/auction-system), live website.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | **Laravel 12** + **Filament v4** admin panel |
| Frontend | **React 19** + **Vite** (Next.js migration in progress) |
| Real-Time | **Laravel Reverb** (WebSocket) + **Laravel Echo** |
| Auth | **JWT** (tymon/jwt-auth) for site users, Filament sessions for admin |
| Payments | **Moyasar / Checkout.com** (credit card) + **Sadad** (via ERP) |
| Notifications | **Infobip WhatsApp** templates |
| Analytics | **Microsoft Clarity** (session recording & heatmaps) |
| Storage | **Amazon S3** (car images, inspection PDFs) |
| Monitoring | **Laravel Telescope** |

## Documentation Structure

```
mazad-docs/
├── README.md                      ← You are here
│
├── 01-bidder-experience/          # Frontend user flows
│   ├── homepage-and-browsing.md   # Homepage, hero, filters, car cards
│   ├── registration-and-deposit.md  # Phone/OTP, dual payment (CC + Sadad)
│   ├── car-details.md             # Car detail page, gallery, specs
│   ├── bidding-flow.md            # Bid mechanics, soft-close, WebSocket
│   ├── my-bids-and-favorites.md   # Bid tracking, watchlist
│   ├── notifications-and-events.md  # WhatsApp (Infobip), Clarity analytics
│   └── profile-and-support.md     # Profile, deposit refund, support
│
├── 02-admin-panel/                # Filament v4 admin dashboard
│   └── admin-panel.md             # Auction CRUD, user/car mgmt, winner selection
│
├── 03-erp-integration/            # Backend ↔ ERP communication
│   └── erp-integration.md         # Webhooks, car sync, Sadad, winner notification
│
└── 04-technical/                  # Developer reference
    ├── technical-architecture.md   # DB schema, services, real-time, scheduled tasks
    └── api-reference.md           # Complete API endpoint catalog
```

## Business Objective

The Mazad auction platform enables Syarah to sell cars through **real-time online bidding**. It targets aged inventory (cars unsold for 80–90+ days) and aims to improve inventory turnover, increase customer engagement, and offer competitive pricing.

### Key Capabilities

- **Real-time WebSocket bidding** — live bid updates via Laravel Reverb
- **Soft-close anti-sniping** — auto-extends auctions by 5 min if bids come in the last 5 min
- **Dual deposit payment** — credit card (Moyasar/Checkout.com) or Sadad (via ERP)
- **Bilingual** — Arabic-first with English support
- **ERP integration** — hourly car sync, winner notification, Sadad payments
- **WhatsApp notifications** — 8 Infobip templates for auction lifecycle

## Quick Links

- **Live site**: [mazad.syarah.com](https://mazad.syarah.com)
- **Admin panel**: `auction-api.syarah.com/admin` (Filament v4)
- **Confluence PRD**: [Bidder Experience](https://syarah.atlassian.net/wiki/x/AQBzzw)
- **Figma**: [Mazad Syarah Designs](https://www.figma.com/design/GbSidhUrQsfXCV7RARtA68/Mazad-Syarah)
- **Repo**: `auction-system` on Bitbucket
