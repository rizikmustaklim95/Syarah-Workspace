# Mazad Auction Platform — Overview

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## What Is Mazad?

Mazad ([mazad.syarah.com](https://mazad.syarah.com)) is Syarah's **real-time online car auction platform**. It targets aged inventory — cars that have been unsold for 80–90+ days — and offers them through time-limited bidding events. The goal is to improve inventory turnover, increase customer engagement, and provide competitive pricing through auction dynamics.

| Attribute | Details |
|-----------|---------|
| **Live Site** | [mazad.syarah.com](https://mazad.syarah.com) |
| **Languages** | Arabic-first with English support |
| **Payment Methods** | Credit Card (Moyasar / Checkout.com) + Sadad (bank transfer via ERP) |
| **Notifications** | WhatsApp (via Infobip) — sole notification channel |
| **Analytics** | Microsoft Clarity (session recording & heatmaps) |

---

## Key Capabilities

| Capability | How It Works |
|-----------|-------------|
| **Real-time bidding** | WebSocket-powered live bid updates — all watchers see bids instantly |
| **Anti-sniping (Soft-close)** | Auto-extends auction by 5 minutes if a bid lands in the last 5 minutes |
| **Dual deposit payment** | Pay by credit card (instant) or Sadad bank transfer (async) |
| **Bilingual** | Full Arabic/English UI with locale-based content |
| **Cars from ERP** | Aged inventory synced hourly from ERPNext |
| **WhatsApp lifecycle** | 8 WhatsApp notification templates covering the full auction journey |
| **Guest browsing** | Anonymous users can browse and filter without registering |

---

## User Journey

```mermaid
graph TD
    A["Visit mazad.syarah.com<br/>(anonymous browsing)"] --> B["Browse auctions<br/>and filter cars"]
    B --> C{"Want to bid?"}
    C -->|"No"| B
    C -->|"Yes"| D["Register with<br/>phone number + OTP"]
    D --> E["Pay deposit<br/>(2,000 SAR)"]
    E --> F{"Payment method"}
    F -->|"Credit Card"| G["Redirect to<br/>payment gateway"]
    F -->|"Sadad"| H["Receive bank<br/>invoice via SMS"]
    G --> I["Deposit confirmed"]
    H --> I
    I --> J["Browse live auctions"]
    J --> K["Place bid<br/>(real-time)"]
    K --> L{"Outbid?"}
    L -->|"Yes"| M["WhatsApp alert:<br/>'You've been outbid'"]
    M --> K
    L -->|"No"| N["Auction ends"]
    N --> O{"Admin selects<br/>winner"}
    O -->|"You win"| P["WhatsApp:<br/>'You won!'"]
    O -->|"Not selected"| Q["Can request<br/>deposit refund"]
```

---

## User Types

| User Type | Access | Can Browse | Can Bid |
|-----------|--------|-----------|---------|
| **Anonymous visitor** | Automatic guest access | ✅ | ❌ |
| **Registered (no deposit)** | Phone + OTP login | ✅ | ❌ |
| **Registered (deposit paid)** | Active deposit | ✅ | ✅ |
| **Suspended** | Admin-blocked | ❌ | ❌ |

---

## Where Mazad Fits in the Ecosystem

```mermaid
graph LR
    subgraph "Customer-Facing"
        MZ["🏷️ Mazad<br/>(Auction Platform)"]
    end

    subgraph "Backend Systems"
        ERP["ERPNext<br/>(Car inventory,<br/>Sadad payments)"]
        PS["Payment Service<br/>(Credit card<br/>processing)"]
        NS["Notifications<br/>Service<br/>(OTP + WhatsApp)"]
    end

    subgraph "Connected Platforms"
        SY["Syarah.com<br/>(Post matching)"]
        TA7["Ta7akum<br/>(Car data)"]
    end

    MZ <-->|"Car sync<br/>Sadad<br/>Winner notify"| ERP
    MZ <-->|"CC deposits<br/>Refunds"| PS
    MZ <-->|"OTP<br/>WhatsApp"| NS
    ERP <-->|"Inventory"| SY
    SY <-->|"Post IDs"| TA7
```

### Data Flow Summary

| From → To | What Flows |
|-----------|-----------|
| **ERPNext → Mazad** | Eligible car data (aged inventory), Sadad payment confirmations, car-sold delisting |
| **Mazad → ERPNext** | Sadad invoice requests, winner selection notifications |
| **Payment Service ↔ Mazad** | Credit card sessions, payment webhooks, refund processing |
| **Notifications Service ↔ Mazad** | OTP send/verify, WhatsApp template messages |

---

## Documentation Index

| # | Document | Covers |
|---|----------|--------|
| 01 | [Platform Overview](01-platform-overview.md) | ← You are here |
| 02 | [Registration & Deposit](02-registration-and-deposit.md) | Phone/OTP signup, dual payment, deposit lifecycle |
| 03 | [Browsing & Car Details](03-browsing-and-car-details.md) | Homepage, filtering, car specs, gallery, inspection reports |
| 04 | [Bidding & Auctions](04-bidding-and-auctions.md) | Real-time bidding, soft-close, bid rules, winner selection |
| 05 | [My Bids, Favorites & Profile](05-bids-favorites-profile.md) | Bid tracking, watchlist, profile, refund, support |
| 06 | [Notifications & Analytics](06-notifications-and-analytics.md) | WhatsApp templates, scheduled alerts, real-time events, Clarity |
| 07 | [Admin Panel](07-admin-panel.md) | Auction CRUD, car management, user management, winner selection |
| 08 | [Platform Integrations](08-platform-integrations.md) | ERPNext, Payment Service, Notifications Service |
