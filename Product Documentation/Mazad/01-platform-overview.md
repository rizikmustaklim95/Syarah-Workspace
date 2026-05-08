# Mazad — Platform Overview & Architecture

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## What Is Mazad?

Mazad is Syarah's real-time online car auction platform, accessible at [mazad.syarah.com](https://mazad.syarah.com). It serves a very specific business purpose: turning aged inventory — cars that have been unsold on Syarah.com for extended periods (typically 80–90+ days) — into sales through competitive, time-limited bidding events. Rather than letting these cars sit in warehouses depreciating further, Mazad creates urgency and competition among buyers, ultimately improving inventory turnover and recovering value from slow-moving stock.

The platform operates independently from the main Syarah.com marketplace. It has its own website, its own user registration system, its own admin panel, and its own notification pipeline. However, it is deeply integrated with Syarah's backend systems — particularly ERPNext (which supplies the car inventory and handles Sadad payments) and the shared Notifications Service (which delivers OTP codes and WhatsApp messages).

---

## Platform Identity

Mazad is a fully bilingual platform built with an Arabic-first design philosophy. The interface defaults to Arabic but supports full English localization. The Arabic interface uses the Cairo font family, while the English interface uses Lato. The text direction flips automatically between right-to-left (Arabic) and left-to-right (English), and all content — car titles, specifications, navigation, error messages — is available in both languages.

The platform is a web-only application. There is no native mobile app for Mazad; however, the website is designed to be fully responsive, with dedicated mobile layouts including mobile-specific call-to-action buttons, touch-optimized carousels, and mobile-friendly modals.

| Attribute | Details |
|-----------|---------|
| **Live URL** | [mazad.syarah.com](https://mazad.syarah.com) |
| **Languages** | Arabic (default) + English |
| **Arabic Font** | Cairo |
| **English Font** | Lato |
| **Platform** | Web-only (responsive mobile design) |
| **Framework** | Next.js (frontend) + Laravel (backend) |
| **Notifications** | WhatsApp (via Infobip) as primary channel |
| **Analytics** | Microsoft Clarity (session recordings + heatmaps) |
| **Payment Methods** | Credit Card (Moyasar / Checkout.com) + Sadad bank transfer (via ERPNext) |

---

## Technology Stack

Mazad is built as a monorepo containing three applications under the `auction-system` repository:

The **frontend** is a Next.js application using server-side rendering (SSR) for initial page loads. This means the homepage loads with pre-rendered auction car data, improving both performance and SEO. The frontend uses Zustand for state management (notably for the filter system), next-intl for internationalization, and connects to the backend via REST APIs and WebSocket channels for real-time bid updates.

The **backend** is a Laravel PHP application that handles all business logic: bidding rules, auction lifecycle, user authentication, payment processing, and integrations with ERPNext and other services. It uses Laravel's broadcasting system (via Pusher/WebSocket) to push real-time updates to all connected clients.

The **admin panel** is built with Laravel Filament, a full-featured admin framework that provides CRUD interfaces, custom wizards, and audit logging. It runs as part of the backend application but with separate authentication — admin accounts are completely separate from bidder accounts.

A legacy React/Vite frontend (`frontend/` directory) still exists in the repository but is being phased out in favor of the Next.js version.

---

## User Types

Mazad has four distinct user types, each with different levels of access. The platform is designed so that anyone can browse and discover auction cars without registering, but placing bids requires both registration and a paid deposit.

| User Type | How They Get Here | Can Browse | Can Bid | What They See |
|-----------|-------------------|:----------:|:-------:|---------------|
| **Anonymous Visitor** | Visits mazad.syarah.com directly | ✅ | ❌ | Full car listings, filters, car details — but bid button triggers login |
| **Registered (No Deposit)** | Completed phone/OTP registration | ✅ | ❌ | Everything above + prompted to pay deposit when trying to bid |
| **Registered (Deposit Paid)** | Paid 2,000 SAR refundable deposit | ✅ | ✅ | Full access — can browse, bid, track bids, manage favorites |
| **Suspended** | Admin-blocked account | ❌ | ❌ | Force-logged out, cannot access the platform |

The transition between these states is seamless. When an anonymous visitor taps the "Start Bidding" button on the homepage, they are shown a login modal. After logging in, if they haven't paid a deposit yet, they are guided to the deposit payment flow. Only after completing both steps can they place their first bid.

---

## Navigation Structure

The platform uses a persistent navigation bar at the top of every page. The navigation adapts based on the user's authentication state and screen size.

| Element | Description | Requires Login |
|---------|-------------|:--------------:|
| **Home (الرئيسية)** | Main auction listings page with hero banner and filters | ❌ |
| **My Bids (مزايداتي)** | Bid history — all bids, active bids, won cars | ✅ |
| **Favorites (المفضلة)** | Saved cars watchlist | ✅ |
| **Support (الدعم)** | Phone + WhatsApp support contact | ❌ |
| **Login / Profile** | Registration modal or profile access | — |
| **Language Toggle** | Switch between Arabic and English | ❌ |

Protected routes (`/user/profile`, `/user/favorites`, `/user/bidding-history`) are enforced at the server level. If an unauthenticated user tries to access these pages directly via URL, they are redirected to the login page with a `from` parameter that brings them back after successful authentication.

---

## The Dual-Token System

Mazad uses a sophisticated two-token authentication system that allows both anonymous browsing and authenticated bidding within the same session. This is managed entirely through HTTP-only cookies and server-side middleware.

When any user first visits the site, the system automatically issues a **guest token**. This token allows the user to browse cars, view details, and use filters without registering. The guest token has an expiration time, and when it expires, the Next.js middleware automatically refreshes it server-side before the page loads — the user never sees any interruption.

When a user registers and completes OTP verification, they receive a **user token** that grants full access including bidding. This token also auto-refreshes via the same middleware mechanism. The system always checks the user token first; if no user token exists, it falls back to the guest token.

Both tokens are stored as HTTP-only cookies (`userToken`, `userTokenExpiry`, `guestToken`, `guestTokenExpiry`), which means they cannot be accessed by JavaScript — a security measure that protects against token theft.

---

## Where Mazad Fits in the Ecosystem

Mazad does not operate in isolation. It is deeply connected to Syarah's broader technology ecosystem through four primary integrations:

**ERPNext** is the most critical integration. All cars on Mazad come from ERPNext — they are synced hourly through an automated job that fetches aged inventory matching specific criteria (age, origin country, sales status). ERPNext also handles Sadad bank transfer payments for deposits and receives winner notifications when auctions conclude.

**Payment Service** is the shared Syarah microservice (NestJS-based) that processes credit card payments through Moyasar and Checkout.com. It handles payment session creation, gateway redirects, webhook confirmations, and refund processing for deposit payments.

**Notifications Service** is the shared Laravel microservice that handles two critical functions: sending and verifying OTP codes during registration (via SMS), and delivering WhatsApp notification templates throughout the auction lifecycle (via Infobip).

**Syarah.com** is referenced during the car sync process to match auction cars with their corresponding listings on the main marketplace via post IDs. This enriches car data and maintains cross-platform consistency.

```mermaid
graph TB
    subgraph "Customer-Facing"
        MZ["🏷️ Mazad<br/>(mazad.syarah.com)"]
    end

    subgraph "Backend Systems"
        ERP["ERPNext<br/>(Car inventory,<br/>Sadad, Winners)"]
        PS["Payment Service<br/>(CC deposits<br/>& refunds)"]
        NS["Notifications<br/>Service<br/>(OTP + WhatsApp)"]
    end

    subgraph "Connected Platforms"
        SY["Syarah.com<br/>(Post matching)"]
    end

    MZ <-->|"Hourly car sync<br/>Sadad invoices<br/>Winner notifications"| ERP
    MZ <-->|"CC sessions<br/>Payment webhooks<br/>Refund processing"| PS
    MZ <-->|"OTP send/verify<br/>WhatsApp templates"| NS
    MZ -->|"Post ID matching"| SY
```

---

## Syarah Labs (Internal Testing Tool)

Syarah Labs is an internal developer and QA tool built directly into the Mazad frontend. It appears as a floating black button with a lab flask icon in the bottom-right corner of the screen. This tool is available to everyone who visits the site, but it is only useful for development and testing purposes.

When opened, Syarah Labs presents a panel with 12 configurable test flags that modify the platform's behavior for debugging purposes. Each flag can be set to "Default" (normal behavior), "Yes" (enabled), or "No" (disabled). These settings are stored in browser cookies and persist between sessions.

| Flag | What It Does |
|------|-------------|
| **Delay API 3s/10s/60s** | Simulates slow network by adding artificial delay to all API responses |
| **401 API** | Simulates unauthorized responses from the API |
| **500 API** | Simulates server errors from the API |
| **Show Data Layer** | Displays analytics data layer events in the browser console |
| **Debug i18n** | Enables internationalization debugging features |
| **Force EN / Force AR** | Forces the application to a specific language regardless of user preference |
| **Show Auction Car Debug** | Shows debug information on car cards |
| **Show Full User Info** | Displays complete user data in the console |
| **Redux Dev Tools** | Enables state management debugging tools |

The panel includes a search bar to quickly find flags by name or description, a "Reset All" button to return everything to defaults, and an "Apply Changes" button to save the configuration.

---

## Documentation Index

| # | Document | Covers |
|---|----------|--------|
| 01 | [Platform Overview & Architecture](01-platform-overview.md) | ← You are here |
| 02 | [Registration, Login & Deposit](02-registration-login-deposit.md) | Phone/OTP flow, dual-token system, deposit lifecycle |
| 03 | [Homepage, Browsing & Filtering](03-homepage-browsing-filtering.md) | Hero banner, car cards, filters, upcoming auctions |
| 04 | [Car Detail Page](04-car-detail-page.md) | Gallery, specs, inspection, bidding interface, recommended |
| 05 | [Bidding & Auction Mechanics](05-bidding-and-auctions.md) | Bid rules, soft-close, WebSocket, auction lifecycle, winners |
| 06 | [My Bids, Favorites & Profile](06-bids-favorites-profile.md) | Bid tracking, watchlist, profile, refund, account states |
| 07 | [Notifications & Real-Time Events](07-notifications-and-events.md) | WhatsApp templates, scheduled jobs, WebSocket broadcasts |
| 08 | [Admin Panel & Operations](08-admin-panel.md) | Auction CRUD, car wizard, user management, winner selection |
| 09 | [ERP Integration & Car Sync](09-erp-integration.md) | Car sync jobs, Sadad, winners, image/inspection downloads |
| 10 | [Platform Integrations & Analytics](10-integrations-and-analytics.md) | Payment Service, Notifications, Clarity, analytics events |
