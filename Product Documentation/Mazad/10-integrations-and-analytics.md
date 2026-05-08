# Mazad — Platform Integrations & Analytics

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `auction-system` repository)

---

## Overview

Beyond ERPNext (covered in Doc 09), Mazad integrates with three other key Syarah platform services and one external analytics tool. These integrations handle payments, notifications, and user behavior tracking. This document maps each integration, what data flows through it, and how the analytics event catalog works across the platform.

---

## Payment Service Integration

The Payment Service is Syarah's shared NestJS-based microservice that handles credit card processing for deposit payments. Mazad does not connect directly to payment gateways — all credit card transactions flow through this service.

### How It Works

```mermaid
sequenceDiagram
    participant U as User
    participant M as Mazad Frontend
    participant B as Mazad Backend
    participant PS as Payment Service
    participant PG as Payment Gateway<br/>(Moyasar / Checkout.com)

    U->>M: Selects "Pay by Card"
    M->>B: Create payment session request
    B->>PS: POST /payment-sessions
    PS->>PG: Create hosted payment page
    PG-->>PS: Session URL
    PS-->>B: Session URL + ID
    B-->>M: Redirect URL
    M->>PG: User redirected to gateway page
    U->>PG: Enters card details + submits
    PG-->>PS: Webhook: payment result
    PS-->>B: Webhook: deposit confirmed/failed
    PG-->>M: Redirect back to Mazad
    B->>B: Update deposit status
```

### Key Details

| Aspect | Detail |
|--------|--------|
| **Gateways supported** | Moyasar, Checkout.com |
| **Payment type** | Pre-authorized deposit hold |
| **Amount** | 2,000 SAR (configurable) |
| **Confirmation method** | Dual: redirect back + server-side webhook |
| **Refund processing** | Via Payment Service refund API |
| **Webhook reliability** | Ensures deposit is updated even if redirect fails |

The dual-confirmation approach (redirect + webhook) ensures reliability. Even if the user's browser crashes during redirect, the webhook still confirms the payment server-side.

---

## Notifications Service Integration

Mazad uses Syarah's shared Notifications Service (Laravel microservice) for two critical functions:

### 1. OTP Authentication

| Aspect | Detail |
|--------|--------|
| **Service** | Syarah Notifications Service |
| **Delivery method** | SMS |
| **OTP length** | 6 digits |
| **Rate limit** | 20 requests per minute |
| **Resend cooldown** | 39 seconds |
| **Verification** | Backend verifies OTP via Notifications Service API |

### 2. WhatsApp Notifications

| Aspect | Detail |
|--------|--------|
| **Service** | Syarah Notifications Service → Infobip WhatsApp Business API |
| **Template count** | 8 templates (see Doc 07 for full catalog) |
| **Delivery channel** | Custom Laravel notification channel (`SyarahInfoBipWhatsappChannel`) |
| **Media support** | Header images supported (car photos in bid and win notifications) |
| **Queuing** | All notifications are queued (`ShouldQueue`) for async processing |

### Communication Flow

```mermaid
graph LR
    subgraph "Mazad Backend"
        A1["Auth Controller<br/>(OTP send/verify)"]
        A2["Event Listeners<br/>(WhatsApp templates)"]
    end

    subgraph "Notifications Service"
        B1["OTP Module<br/>(send + verify)"]
        B2["WhatsApp Module<br/>(Infobip templates)"]
    end

    subgraph "Providers"
        C1["SMS Gateway"]
        C2["Infobip WhatsApp<br/>Business API"]
    end

    A1 -->|"Send OTP / Verify"| B1
    A2 -->|"Template + placeholders"| B2
    B1 -->|"SMS"| C1
    B2 -->|"WhatsApp API"| C2
    C1 -->|"SMS to phone"| D["User's Phone"]
    C2 -->|"WhatsApp message"| D
```

---

## Syarah.com Integration

The integration with Syarah.com is used during the car sync process (see Doc 09) to enrich car data.

| Function | How It Works |
|----------|-------------|
| **Post matching** | When a car in ERPNext has a `post_id`, the sync command fetches the corresponding listing from Syarah.com |
| **Data enrichment** | Syarah posts provide richer data: full specifications, gallery images, inspection reports, make/model metadata |
| **Batch fetching** | Multiple post IDs are fetched in a single API call for efficiency |
| **Ta7akum matching** | The `--recheck-without-posts` mode attempts to match ERP-only cars with Syarah listings retroactively |

---

## Microsoft Clarity (Analytics & Session Recordings)

Mazad uses Microsoft Clarity for behavioral analytics. Clarity provides session recordings (video replays of user sessions) and heatmaps (visual overlays showing where users click and scroll). It is integrated directly into the Next.js frontend.

| Aspect | Detail |
|--------|--------|
| **Tool** | Microsoft Clarity |
| **Integration** | Client-side script in the Next.js layout |
| **Features** | Session recordings, heatmaps, scroll maps |
| **Cost** | Free |
| **Data** | All user interactions are automatically captured |

---

## Analytics Event Catalog

Mazad tracks user interactions throughout the platform using a custom `useTracking` hook. Events are fired at key moments in the user journey and include contextual properties for analysis. Below is the complete event catalog, organized by journey stage.

### Registration & Authentication Events

| Event | When | Properties |
|-------|------|------------|
| `user_signup` | New user submits phone number | `referral_location`, `signup_status` (success/fail) |
| `user_login` | Existing user submits phone number | `referral_location`, `login_status` (success/fail), `failure_reason` |
| `otp_sent` | OTP dispatched successfully | — |
| `otp_verified` | OTP verified successfully | — |
| `otp_failed` | OTP verification failed | `failure_reason` |

### Deposit Events

| Event | When | Properties |
|-------|------|------------|
| `deposit_screen_viewed` | Deposit payment screen shown | `referral_location` |
| `deposit_skipped` | User closes modal without paying | `referral_location` |
| `sadad_option_clicked` | User selects Sadad payment | `referral_location` |
| `cc_option_clicked` | User selects credit card | `referral_location` |
| `generate_invoice_clicked` | User requests Sadad invoice | `referral_location`, `status` |
| `invoice_generated` | Sadad invoice created | `referral_location` |
| `invoice_viewed` | User views invoice details | `referral_location` |
| `cc_payment_submit` | Credit card form submitted | `referral_location`, `payment_gateway`, `payment_amount` |
| `cc_payment_response` | Payment result received | `payment_gateway`, `amount`, `status`, `failure_reason` |
| `deposit_refund_requested` | User requests deposit refund | — |

### Browsing & Discovery Events

| Event | When | Properties |
|-------|------|------------|
| `hero_cta_clicked` | Homepage "Start Bidding" button | — |
| `filter_search` | User applies or changes filters | Selected make, model, year, accidents |

### Car Detail & Inspection Events

| Event | When | Properties |
|-------|------|------------|
| `inspection_report_viewed` | User opens inspection PDF | `auctionCar` (full car context) |
| `contact_agent_clicked` | User taps agent phone number | `auctionCar` |
| `onsite_location_viewed` | User taps location map link | `auctionCar` |

### Bidding Events

| Event | When | Properties |
|-------|------|------------|
| `bid_submit` | User taps "Place Bid" | `auctionCar`, `user_bid`, `auction_time_remaining` |
| `bid_successful` | Bid confirmed by backend | `auctionCar`, `user_bid`, `auction_time_remaining` |
| `bid_failed` | Bid rejected | `auctionCar`, `user_bid`, `auction_time_remaining`, `failure_reason` |

### Referral Location Values

The `referral_location` property tracks where the user's action originated. This is critical for understanding which touchpoints drive the most conversions.

| Value | Meaning |
|-------|---------|
| `hero_cta` | Homepage hero banner "Start Bidding" button |
| `bid_button` | Car detail page bid interface |
| `favorite` | Heart icon on car card |
| `signup_flow` | Registration modal flow |
| `profile` | Profile page deposit/invoice interactions |

---

## Background Jobs Summary

Mazad runs several categories of background operations:

### Scheduled Commands (Cron)

| Command | Schedule | Purpose |
|---------|----------|---------|
| `fetch:cars` | Hourly | Sync aged inventory from ERPNext |
| `UpdateUpcomingToActive` | Every minute | Auto-start auctions at scheduled time |
| `UpdateActiveToEnded` | Every minute | Auto-end auctions at scheduled time |
| `UpdateActiveToUpcoming` | Every minute | Safety revert for rescheduled auctions |
| `notifications:one-day-reminder-before-mazad-starts` | Daily | WhatsApp reminder 1 day before auction start |
| `notifications:one-day-before-mazad-closing-reminder` | Daily | WhatsApp reminder 1 day before auction end |

### Queued Jobs (Event-Driven)

| Job | Trigger | Purpose |
|-----|---------|---------|
| `DownloadCarImagesJob` | Car sync runs | Downloads gallery photos from Syarah CDN or ERP storage |
| `DownloadSyarahInspectionReportJob` | Car sync runs | Downloads inspection PDF from Syarah CDN |
| `DownloadInspectionNotesJob` | Car sync runs | Downloads inspection notes from ERP storage |
| `ProcessNewBidAdded` | New bid event | Sends outbid WhatsApp + WebSocket broadcast |
| `ProcessWinnerSelected` | Winner selected | Sends "You Won" WhatsApp to winner |
| `ProcessAuctionGotExtended` | Soft-close triggers | Sends extension WhatsApp + WebSocket broadcast |

---

## Integration Health Monitoring

The admin panel provides operational visibility into integration health through:

| Monitoring Point | What It Shows |
|-----------------|--------------|
| **Command Execution records** | Whether `fetch:cars` is running, succeeding, or failing |
| **Queue monitoring** | Whether background jobs are processing or backed up |
| **Payment request logs** | Payment Service communication status |
| **Audit log** | Admin actions and their outcomes |

---

## Integration Architecture Map

```mermaid
graph TB
    subgraph "Mazad Platform"
        FE["Frontend<br/>(Next.js)"]
        BE["Backend<br/>(Laravel)"]
        AD["Admin Panel<br/>(Filament)"]
        Q["Job Queue<br/>(Background)"]
    end

    subgraph "Syarah Services"
        PS["Payment Service<br/>(NestJS)"]
        NS["Notifications<br/>Service (Laravel)"]
        SY["Syarah.com<br/>(API)"]
    end

    subgraph "External"
        ERP["ERPNext"]
        IB["Infobip<br/>(WhatsApp)"]
        MO["Moyasar /<br/>Checkout.com"]
        CL["Microsoft<br/>Clarity"]
    end

    FE <-->|"REST + WebSocket"| BE
    FE -->|"Session recordings"| CL
    BE <-->|"Deposit payments"| PS
    BE <-->|"OTP + WhatsApp"| NS
    BE <-->|"Car sync + Sadad + Winners"| ERP
    BE -->|"Post enrichment"| SY
    PS <-->|"Card processing"| MO
    NS <-->|"WhatsApp templates"| IB
    BE --> Q
    Q -->|"Image downloads"| SY
    Q -->|"Notifications"| NS
```
