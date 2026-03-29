# Ta7akum — Marketing & Campaigns

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Ta7akum serves as the marketing campaign management center for Syarah. Every promotional asset a customer sees — hero banners, themed collections, landing pages, popups, promo codes — is created and managed here. Changes take effect across all platforms: website, iOS app, and Android app.

---

## Marketing Capabilities Overview

```mermaid
graph TB
    subgraph "Marketing Assets Created in Ta7akum"
        H["Hero Banners<br/>(Homepage top)"]
        TC["Theme Campaigns<br/>(Curated collections)"]
        LP["Landing Pages<br/>(Shareable campaign pages)"]
        PU["Popup Campaigns<br/>(Promotional popups)"]
        PC["Promo Codes<br/>(Discount/warranty/delivery)"]
        US["USP Sliders<br/>(Value proposition cards)"]
        OC["Online Campaigns<br/>(Free registration/shipping)"]
        LB["Login/Signup Banners<br/>(7 trigger points)"]
        WA["WhatsApp Offers<br/>(Checkout offers)"]
    end

    H & TC & LP & PU & PC & US & OC & LB & WA -->|"Served via API"| API["Syarah API"]
    API --> W["Website"]
    API --> I["iOS App"]
    API --> A["Android App"]
```

---

## Hero Area Banners

**What customers see**: The large banner/slider at the very top of the Syarah homepage — the first visual a customer encounters.

### How It Works

| Setting | What It Controls |
|---------|-----------------|
| **Banner images** | Desktop and mobile versions, in Arabic and English (4 images per banner) |
| **Display order** | Rank 1–5 determines which banner shows first |
| **Visual styling** | Primary/secondary colors, gradient direction |
| **Call-to-action button** | Separate desktop and mobile CTA with custom text and color |
| **Click behavior** | What happens when a customer clicks the banner |

### Four Click Behaviors (Priority Order)

When a customer clicks a hero banner, one of these happens:

1. **Deal Search** → Opens a pre-saved deal search page
2. **Hand-Picked Cars** → Shows specific selected car listings
3. **Search Filters** → Opens search results matching criteria (make, model, price range)
4. **Custom URL** → Opens any external or internal page

### Business Rules

- Maximum **5 active banners** at any time
- Each rank position (1–5) is **unique**
- All banners are **bilingual** (Arabic and English served by customer's language setting)
- The system **automatically generates deep links** so the same CTA works on both website and mobile app

---

## Marketing Theme Campaigns

**What customers see**: Themed collection pages like "Ramadan Deals", "Best SUVs Under 50K", "New Year Special Offers"

### Campaign Types

| Type | Target Use Case |
|------|----------------|
| **Cash** | Cash purchase promotions |
| **Finance** | Financing/installment promotions |

### Three Ways to Select Cars for a Campaign

| Method | How It Works | Best For |
|--------|-------------|----------|
| **Search Filters** | Auto-includes all cars matching criteria (make, model, year, price) | Dynamic campaigns that grow as new matching cars are listed |
| **Hand-Picked Cars** | Manually select specific car listings by ID | Curated collections with exact control |
| **Deal Search** | Link to a pre-saved deal search configuration | Reusing existing deal setups |

### Scheduling & Automation

- Campaigns support **time-based scheduling** — set a start and end date
- When a campaign starts, the car list is **automatically synced**
- When a campaign ends, the car list is **automatically cleared**
- A background job periodically keeps car lists current (adding new matches, removing sold cars)

### Business Rules

- Maximum **3 campaigns** can be displayed in the customer-facing filter bar simultaneously
- Each filter bar position (1–3) is unique
- Deactivating a campaign **clears its car associations**
- Real-time car count available to preview how many cars match the filters

---

## Marketing Landing Pages

**What customers see**: Dedicated promotional pages at `syarah.com/online-lp/{url-slug}` — custom pages created for specific campaigns.

### Landing Page Features

| Feature | Business Purpose |
|---------|-----------------|
| **Custom URL slug** | SEO-friendly shareable link (e.g., `ramadan-deals-2026`) |
| **Header message** | Promotional headline in Arabic and English |
| **Content message** | Detailed campaign description |
| **Desktop + mobile banner** | Separate images optimized for each screen |
| **Video support** | Upload video or paste YouTube link (auto-embedded) |
| **Countdown timer** | Configurable end date creates urgency |
| **Car display** | Show cars via search filters OR hand-picked list |

### Distribution Channels

Each landing page URL can be shared via:
- Social media ads (Facebook, Instagram, Twitter/X, Snapchat)
- Email campaigns
- SMS marketing
- QR codes
- Influencer partnerships

### Business Rules

- Either search filters OR hand-picked cars — **not both** on the same page
- Each language version gets its own content (auto-served based on customer preference)

---

## Popup Campaigns

**What customers see**: A promotional popup that appears when visiting Syarah.com or opening the app.

### Popup Features

| Feature | Purpose |
|---------|---------|
| **Title & description** | The promotional message |
| **Desktop + mobile images** | Full-screen promotional visuals |
| **CTA button** | Customizable button text and color → clicks open a filtered car search |
| **Sticky bar** | Optional persistent message strip that stays visible after the popup is dismissed |

### Business Rules

- Only the **most recent active popup** is shown to customers
- Popup serves on **all three platforms** (web, iOS, Android)
- Button click opens a **pre-filtered car search** (by make, model, and condition)

---

## Personalized Promo Codes

**What it does**: Generates unique discount codes tied to specific cars to incentivize purchases of aging inventory.

### Three Promo Types

| Type | Customer Benefit |
|------|-----------------|
| **Discount** | Fixed SAR amount off the car price |
| **Extended Warranty** | Additional warranty months at no cost |
| **Free Delivery** | Waived delivery/shipping charges |

### Car Eligibility

A car qualifies for promo codes when **all** of these are true:
- Car is **active** (listed and live)
- Car is **used** (not new)
- Car has been on the platform for **90+ days** (aging inventory)
- Optionally: car is **Syarah-owned** (not dealer-listed)

### Anti-Abuse Controls

| Control | What It Prevents |
|---------|-----------------|
| **One active promo per customer** | Customer can only hold one unexpired code |
| **Cooldown period** | After using or expiring a code, customer must wait before getting another |
| **Eligibility toggle** | Admin can mark specific cars as eligible or ineligible |

### Trackier Affiliate Integration

Promo codes integrate with **Trackier**, Syarah's affiliate marketing platform:
- Referral codes can be generated in bulk with affiliate partner IDs
- When an order completes with a referral code, a **conversion postback** is sent to Trackier
- This enables tracking affiliate-driven sales and calculating partner commissions

---

## Additional Marketing Features

### USP Sliders (Homepage)

Visual slider cards highlighting Syarah's key benefits (e.g., "200-Point Inspection", "10-Day Return Policy"):
- Separate sliders for New Cars and Used Cars
- Maximum 2 active sliders per car type
- Supports Arabic and English image variants
- Drag-and-drop image reordering

### Online Campaigns (Free Registration/Shipping)

Time-bound promotional campaigns offering:
- **Free registration** — waived registration fees
- **Free shipping** — waived delivery charges
- Or both

**Rules**: At least one benefit must be selected. No date overlaps between campaigns for the same car type. System auto-activates and auto-deactivates based on dates.

### Login/Signup Banners

Promotional banners displayed at **7 different customer interaction points**:

| # | Trigger Point | When Shown |
|---|--------------|------------|
| 1 | Finance Application | Customer starts financing |
| 2 | Cash Order | Customer starts a cash purchase |
| 3 | Order Tracking | Customer tracks an order |
| 4 | My Account | Customer accesses their account |
| 5 | Favorites | Customer saves a favorite (not logged in) |
| 6 | First Launch | First time opening the app |
| 7 | Inspection Report | Customer views an inspection report |

### WhatsApp Offers

Promotional offers sent via WhatsApp, integrated with the checkout flow — customers can opt-in to WhatsApp marketing during payment.

### URL Shortener

Create compact tracking links for SMS and marketing materials:
- Short URL format (e.g., `sy.rah/abc123`)
- Click tracking per link
- Campaign attribution
- Optional expiry dates

---

## Referral & Reward Programs

### How Referrals Work

```mermaid
graph LR
    A["Customer A<br/>(Referrer) shares<br/>referral code"] --> B["Customer B<br/>(Buyer) uses code<br/>during purchase"]
    B --> C["Purchase completes"]
    C --> D["Referrer receives<br/>reward (SAR)"]
    C --> E["Buyer receives<br/>reward (SAR)"]
```

### Reward Configuration

Rewards are set separately for each order type:

| Order Type | Can Set Different Amounts For |
|-----------|------------------------------|
| Cash | All cash orders, or separate new vs. used |
| Finance | All finance orders, or separate new vs. used |

Each order type can have:
- **Status**: Active or disabled (toggle rewards on/off per type)
- **Buyer amount**: How much the buyer receives (SAR)
- **Referrer amount**: How much the person who referred receives (SAR)

### Reward Claims Management

Operations team can:
- View all pending and processed reward claims
- Review submitted documents (bank details, ID verification)
- Approve or reject individual reward claims

---

## Notification System

### Three Notification Types

| Type | How It Works | Example |
|------|-------------|---------|
| **Trigger** | Fires when a specific event occurs | "Your order has been shipped!" |
| **Reminder** | Scheduled based on time rules | "Your inspection is due in 3 days" |
| **Push** | Manual or scheduled broadcast | "Flash sale — 20% off today only!" |

### Notification Templates

Each notification uses a pre-configured template with:
- Template name and message content
- Target application (customer app, inspection app, etc.)
- Active/inactive status
- Variables for personalization (customer name, car details, etc.)

---

## Background Automation

| Automated Job | What It Does |
|--------------|-------------|
| **Campaign car sync** | Keeps theme campaign car lists current by re-running search filters |
| **Campaign make/model update** | Updates make/model data in campaign records |
| **Notification reminders** | Sends scheduled reminder notifications based on configured rules |
| **Push notifications** | Delivers scheduled push notifications |
| **Campaign auto-activation** | Activates/deactivates online campaigns based on date ranges |
