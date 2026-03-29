# Ta7akum — Platform Overview

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## What Is Ta7akum?

Ta7akum (ta7akum.com) is **Syarah's central operations and administration platform**. It is the internal control center where Syarah's business teams manage everything that powers the customer-facing experience on Syarah.com and the mobile apps.

Think of it as the **back-office brain** — while customers browse and buy cars on Syarah.com, everything they see (listings, prices, campaigns, content) is created, configured, and managed through Ta7akum.

---

## Who Uses Ta7akum?

| Team | What They Do in Ta7akum |
|------|------------------------|
| **Operations Team** | Manage car listings, process orders, handle returns |
| **Content Team** | Review photos, manage car descriptions, approve listings for publication |
| **Marketing Team** | Create campaigns, banners, landing pages, popup ads, referral programs |
| **Finance Team** | Configure pricing rules, manage finance applications, set up payment settings |
| **Customer Service** | View customer accounts, track orders, manage support escalations |
| **Sales Agents** | Handle assigned tasks (cash orders, finance orders), communicate with customers |
| **Operations Managers** | Monitor team performance, configure auto-assignment rules, review dashboards |
| **System Administrators** | Manage admin users, permissions, menus, integrations, and platform settings |

---

## Where Ta7akum Fits in the Syarah Ecosystem

```mermaid
graph LR
    subgraph "Customer-Facing"
        SY["Syarah.com<br/>(Website & Apps)"]
        MZ["Mazad<br/>(Auctions)"]
    end

    subgraph "Operations Hub"
        TA["Ta7akum<br/>(Admin Panel)"]
    end

    subgraph "Back-Office"
        ERP["ERPNext<br/>(Inventory, Finance,<br/>Shipping, Workshop)"]
    end

    subgraph "Field Operations"
        OPS["Syarah Ops<br/>(Mobile App)"]
    end

    TA -->|"Listings, pricing,<br/>campaigns, config"| SY
    TA -->|"Order management,<br/>listing control"| MZ
    TA <-->|"Orders, inventory,<br/>inspections via<br/>SingleView API"| ERP
    OPS -->|"Inspection reports,<br/>photos"| ERP
    ERP -->|"Car data, order<br/>updates"| TA
```

### Ta7akum's Role by Business Function

| Business Function | Ta7akum's Responsibility | Depends On / Feeds Into |
|-------------------|-------------------------|------------------------|
| **Car Listings** | Create, edit, approve, publish, deactivate car listings | Published to Syarah.com and Mazad |
| **Order Processing** | Track and manage all cash and finance orders | Orders originate from Syarah.com/Mazad; financial data flows to ERPNext |
| **Pricing** | Set pricing rules, fees, finance calculator parameters | Pricing displayed on Syarah.com |
| **Marketing** | Create banners, campaigns, landing pages, popups | Content displayed on Syarah.com and mobile apps |
| **Content Quality** | Review photos, manage car details, verify specs | Photos come from Syarah Ops; published to Syarah.com |
| **Configuration** | Feature flags, site settings, messaging rules | Controls behavior of Syarah.com and mobile apps |
| **Inspection Config** | Define inspection categories, grading, damage types | Consumed by Syarah Ops app and ERPNext |
| **Reporting** | Dashboards, data exports, activity logs | Data from all platforms |

---

## Key Business Concepts

### The Car Lifecycle Through Ta7akum

```mermaid
graph TD
    A["Car Sourced<br/>(from dealer, individual,<br/>or auction)"] --> B["Inspected & Photographed<br/>(via Syarah Ops)"]
    B --> C["Car Data Arrives in Ta7akum<br/>(from ERPNext)"]
    C --> D["Content Team Reviews<br/>(photos, specs, description)"]
    D --> E{"Approved?"}
    E -->|Yes| F["Published on Syarah.com"]
    E -->|No| G["Rejected with Reason<br/>(sent back for fixes)"]
    G --> D
    F --> H["Customer Places Order"]
    H --> I["Sales Agent Manages Order<br/>(in Ta7akum)"]
    I --> J["Order Sent to ERPNext<br/>(for shipping & delivery)"]
    J --> K["Car Delivered"]
    K --> L["After-Sales<br/>(warranty, returns)"]
```

### Order Types

Ta7akum handles two fundamentally different purchase flows:

| Order Type | Description | Process |
|-----------|-------------|---------|
| **Cash Order** | Customer pays the full car price upfront | Customer pays → Sales agent processes → Delivery arranged |
| **Finance Order** | Customer applies for car financing (installments) | Customer applies → Finance documents gathered → Bank reviews → Approved/Rejected → Contract signed → Delivery |

### Agent Assignment

Orders are automatically assigned to sales agents based on configurable rules:

| Assignment Type | Description |
|----------------|-------------|
| Cash New Car | Auto-assigned to agents handling new car cash sales |
| Cash Used Car | Auto-assigned to agents handling used car cash sales |
| Finance New Car | Auto-assigned to finance agents for new cars |
| Finance Used Car | Auto-assigned to finance agents for used cars |
| Business Orders | Auto-assigned to business sales agents |
| Back-office & Aftersales | Auto-assigned to support and post-sales agents |

---

## What Ta7akum Controls on Syarah.com

Almost everything a customer sees on Syarah.com is managed through Ta7akum:

| What the Customer Sees | Where It's Managed in Ta7akum |
|------------------------|------------------------------|
| Car listings (photos, specs, prices) | Online Cars Admin |
| Hero banners on the homepage | Marketing → Theme Campaigns / Hero Area |
| Promotional popup ads | Site Settings → Popup Campaigns |
| Landing pages for campaigns | Marketing → Landing Pages |
| Finance calculator estimates | Settings → Finance Config |
| Warranty options during checkout | Settings → Warranty Configuration |
| Roadside assistance add-ons | Settings → Road Service Configuration |
| FAQ section | Online Cars Admin → FAQs |
| Footer navigation links | Site Settings → Footer Links |
| Search results ranking | Online Cars Admin → Car Ranking |
| Customer support phone numbers | Site Settings → Support Numbers |
| SEO metadata and structured data | Site Settings → Meta Data / Structured Data |

---

## Platform Scale

Ta7akum manages a significant operational volume:

| Metric | Description |
|--------|-------------|
| **Car Listings** | Thousands of active listings across new and used cars |
| **Orders** | Hundreds of cash and finance orders processed monthly |
| **Agents** | Multiple sales, finance, and support agents with auto-assignment |
| **Marketing Assets** | Hero banners (up to 5 active), theme campaigns (up to 3 displayed), landing pages, popup campaigns |
| **Content Pipeline** | Daily flow of inspection photos, car details review, and publication approvals |
| **Integrations** | Connected to 15+ external services (payment gateways, communications, government services) |
