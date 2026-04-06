# 🚗 Syarah — Product Documentation

> **What is Syarah?** Saudi Arabia's leading online car marketplace — customers browse, buy (cash, finance, or BNPL), and sell used & new cars entirely online with doorstep delivery and a 10-day free trial.
>
> **Last Updated**: April 2026

---

## Start Here

If you're new to Syarah, read these **two documents first**:

1. **[How It All Connects](00-how-it-all-connects.md)** — A visual, high-level overview of how all Syarah platforms work together, with the full car lifecycle from sourcing to after-sales
2. **[Teams & Organization](syarah-teams.md)** — Who does what, which platforms each team uses, and how departments are structured

Then dive into the platform docs relevant to your role (see guide below).

---

## The Syarah Ecosystem — 8 Platforms

| # | Platform | What It Does | Audience | Docs |
|:-:|----------|-------------|----------|:----:|
| 1 | **[Syarah.com](Syarah.com%20Frontend/)** | Customer-facing website — browse, buy, sell, finance cars | Product, Marketing, Engineering | 13 docs |
| 2 | **[KMP Mobile App](KMP%20Mobile%20App/)** | iOS/Android app — same journey as web, native experience | Product, Engineering, Marketing | 10 docs |
| 3 | **[Mazad](Mazad/)** | Auction platform — live bidding, deposits, winner selection | Product, Operations, Engineering | 8 docs |
| 4 | **[Ta7akum](Ta7akum/)** | Internal admin dashboard — inventory, orders, marketing, content, config | Operations, CS, Marketing, Sales | 11 docs |
| 5 | **[ERPNext](ERPNext/)** | ERP system — procurement, accounting, shipping, workshop, CRM | Finance, Warehouse, Logistics, Workshop | 10 docs |
| 6 | **[Syarah Ops](Syarah%20Ops/)** | Mobile app for field teams — inspections, photography, warehouse | Inspectors, Photographers, Warehouse | 6 docs |
| 7 | **[Microservices](Microservices/)** | 10 standalone services — payments, notifications, insurance, search, etc. | Engineering, Product | 14 docs |
| 8 | **[Moaqib](Moaqib/)** | External partner portal for vehicle ownership transfers | Operations, Legal | 1 doc |

**Total**: 78+ verified, code-referenced documents across all platforms.

---

## Which Docs Should I Read?

### By Role

| Your Role | Start With | Then Read |
|-----------|-----------|-----------|
| **New Employee (any role)** | [How It All Connects](00-how-it-all-connects.md) → [Teams](syarah-teams.md) | The platform(s) your team uses |
| **Product Manager** | All platform overviews (`01-platform-overview.md` in each folder) | Deep-dive into your assigned platforms |
| **Engineer** | Your platform's full doc set + [Microservices](Microservices/) | [Platform Integrations](Syarah.com%20Frontend/12-platform-integrations.md) for cross-platform flows |
| **Marketing** | [Syarah.com Frontend](Syarah.com%20Frontend/) → [Analytics](Syarah.com%20Frontend/10-analytics-and-conversion-tracking.md) | [Marketing & Campaigns](Ta7akum/06-marketing-and-campaigns.md) in Ta7akum |
| **Sales Agent** | [Ta7akum — Orders](Ta7akum/04-order-management.md) | [Pricing & Finance](Ta7akum/05-pricing-and-finance.md) |
| **Operations** | [Ta7akum](Ta7akum/) → [ERPNext](ERPNext/) | [Syarah Ops](Syarah%20Ops/) for field operations |
| **Finance / Accounting** | [ERPNext — Finance](ERPNext/05-finance-and-accounting.md) | [ERPNext — Sales](ERPNext/04-sales-and-order-management.md) |
| **Warehouse / Logistics** | [ERPNext — Shipping](ERPNext/07-shipping-and-logistics.md) | [Syarah Ops — Warehouse](Syarah%20Ops/04-warehouse-and-inventory.md) |
| **Customer Service** | [Ta7akum — Customer Management](Ta7akum/08-customer-and-dealer-management.md) | [ERPNext — CRM](ERPNext/08-crm-and-customer-support.md) |
| **Inspector / Photographer** | [Syarah Ops](Syarah%20Ops/) (all 6 docs) | — |

### By Question

| I need to understand... | Read this |
|------------------------|-----------|
| How all platforms connect | [How It All Connects](00-how-it-all-connects.md) |
| How a customer buys a car | [Cash Purchase](Syarah.com%20Frontend/04-cash-purchase-journey.md) or [Finance Purchase](Syarah.com%20Frontend/05-finance-purchase-journey.md) |
| How a customer sells their car | [Sell & Trade-In](Syarah.com%20Frontend/07-sell-and-trade-in.md) |
| How auctions work | [Mazad — Bidding & Auctions](Mazad/04-bidding-and-auctions.md) |
| How a car goes from purchase to listing | [ERPNext — Inventory Pipeline](ERPNext/03-inventory-and-car-pipeline.md) |
| How inspections work | [Syarah Ops — Inspections](Syarah%20Ops/02-car-inspections.md) |
| How payments are processed | [Microservices — Payment Service](Microservices/02-payment-service.md) |
| How notifications (SMS/WhatsApp) work | [Microservices — Notifications](Microservices/03-notifications-service.md) |
| Who manages what in the admin | [Ta7akum — Roles & Access](Ta7akum/02-user-roles-and-access.md) |
| What analytics events we track | [Frontend Analytics](Syarah.com%20Frontend/10-analytics-and-conversion-tracking.md) or [Mixpanel](Syarah.com%20Frontend/13-mixpanel-integration.md) |

---

## How Each Platform's Docs Are Organized

Every platform folder follows a consistent structure:

```
[Platform]/
├── 01-platform-overview.md        ← Start here: what it is, who uses it
├── 02-[core-feature].md           ← Core features and workflows
├── ...                            ← Feature-specific docs (numbered)
├── [N-1]-[analytics/reporting].md ← Analytics events or reporting
└── [N]-platform-integrations.md   ← How it connects to other platforms
```

**Convention**: Always start with `01-platform-overview.md` and end with `platform-integrations.md`.

---

## Full Table of Contents

For a detailed, numbered index of every topic and subtopic across all 78+ docs, see:

📑 **[TABLE_OF_CONTENTS.md](TABLE_OF_CONTENTS.md)** — 685-line master index

---

## Key Business Concepts

| Term | Meaning |
|------|---------|
| **مملوك** (Mamlook) | Syarah-owned vehicle (purchased stock) |
| **معروض** (Ma'rood) | Consignment / Purchase Order — ownership transfer between individuals |
| **Preliminary Inspection** | Initial inspection on معروض vehicles before posting online |
| **Full Inspection** | Post-sale inspection before delivery to customer |
| **VIN = SKU** (used cars) | Each used car has a unique SKU equal to its VIN |
| **Shared SKU** (new cars) | New cars share SKU by make/model/year/trim — no VIN until sold |
| **Tanazul (تنازل)** | Legal ownership transfer document required for delivery |
| **Moaqib (معقب)** | External field agent who handles Tanazul at traffic departments |
| **Ta7akum (تحكم)** | Syarah's internal admin dashboard (literally "control") |
| **SADAD** | Saudi bill payment system used for car deposits |
