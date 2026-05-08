# 🗂️ Syarah.com — PM Knowledge Base

> **Owner:** Rizik | **Role:** PM – Shopping Funnel | **Manager:** Mohamad Rkebat (Product Director)
> **Last Updated:** March 2026 | **Status:** 🔄 Living Document

> [!IMPORTANT]
> This document blends **orientation notes** (tribal knowledge) with **verified codebase findings**. Items marked ⚠️ are unverified — they may be outdated or actually configurable in Ta7akum/ERPNext rather than static. Always cross-reference with docs in `syarah-frontend-docs/` and `ta7akum-docs/`.

---

# Part 1 — The Company

## What Syarah Does
Online used & new car marketplace in Saudi Arabia.

**USPs**: 10-day free trial · Doorstep delivery · Inspected & guaranteed (6 months / 10,000 km for used)

**Inventory** *(early 2026)*: ~400 owned individual · ~1,200 owned fleet · ~2,000 consignment

## Key Concepts

| Concept | Meaning |
|---|---|
| **مملوك** | Syarah-owned vehicle (purchase stock) |
| **معروض** | Consignment / Purchase Order — ownership transfer between individuals |
| **Preliminary inspection** | Done on معروض vehicles before posting online (preserve cash flow) |
| **Full inspection** | Done after sale, before delivery to customer |
| **VIN = SKU** (used cars) | Each used car has a unique SKU = VIN number |
| **Shared SKU** (new cars) | New cars share SKU by make/model/year/trim — no VIN until sold |

## Leadership

| Name | Role |
|---|---|
| Shadi | CPTO |
| Murad Khan | COO |
| Fadi Tellawi | Purchasing Director |
| Mohamad Rkebat | Product Director |
| Amin Shoman | Engineering Manager |
| Ahmad Marzouq | Tech Lead |

## Tech Stack *(from codebase)*

| Layer | Technology |
|---|---|
| Frontend | React (Razzle SSR) |
| Backend API | Yii2 (PHP) — `syarah_v1` |
| CMS | Strapi (build-time content) |
| Search | Unbxd |
| ERP | ERPNext — `erpnext_v1` API |
| Admin | Ta7akum (Yii2) |
| Mobile | React Native + Adjust SDK |
| Monitoring | Sentry (client+server) · Datadog (server APM) |

---

# Part 2 — The Squads

Each squad below includes its **domain knowledge**, **tools**, **key integrations**, and **links to existing docs**.

---

## 🛍️ Squad: Shopping Funnel

| | |
|---|---|
| **PMs** | **Rizik**, Mohamad Awad |
| **Journey Stage** | Discovery → Consideration |
| **What we own** | Website & mobile app experience — browse, search, filter, vehicle detail pages, conversion |

### Tools
| Tool | Purpose |
|---|---|
| Mixpanel | Behavioral analytics, ~115 tracked events, funnel analysis |
| Adjust | Mobile attribution |
| Clarity | Session recordings, heatmaps |
| Moengage | Push notifications, user engagement campaigns |
| GA4 / GTM | Google Ads conversion, audience building |
| Unbxd | Search index, autosuggest, search analytics |
| Jira | Task management, sprint tracking |

### Current Priorities
- Funnel conversion optimization (page-by-page)
- User journey understanding: preferences, budget, payment method
- SEO organic traffic decline investigation
- AI opportunity identification in shopping funnel

### Key Metrics *(from [complete-funnel-map.md](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/13-customer-funnel-map/complete-funnel-map.md))*
| Step | Event | Volume |
|---|---|---:|
| Browse | `browse_cars` | 4.5M |
| Car View | `car_view` | 5.8M |
| Checkout Intent | `checkout` | 193K |
| **Detail → Checkout** | — | **3.3% conversion** |

### 📁 Existing Docs
- [01-discovery/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/01-discovery/) — Homepage, search, filters, comparison
- [02-car-detail/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/02-car-detail/) — Vehicle detail pages
- [10-seo-implementation/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/10-seo-implementation/) — SEO technical docs
- [11-analytics-events/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/11-analytics-events/) — Event catalog
- [13-customer-funnel-map/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/13-customer-funnel-map/) — Full funnel with Mixpanel volumes

---

## 📋 Squad: Leads & Orders

| | |
|---|---|
| **PM** | **Lina** |
| **Journey Stage** | Purchase → Post-Order |
| **What she owns** | Order management, financing flow, lead qualification, payment processing |
| **Primary System** | Ta7akum |

### Order Types & Payment
| Order Type | Payment Method | Status |
|---|---|---|
| Cash | **SADAD** (bank bill) | ✅ Active |
| Cash (installments) | **Tamara** (BNPL) | ✅ Active |
| Cash (installments) | **Amwal** (BNPL) | ✅ Active |
| Cash (installments) | **Tabby** (BNPL) | ✅ Active |
| Cash | **Moyasar** (cards) | ⏸️ On Hold |
| Cash | **Checkout.com** (Google Pay) | ⏸️ On Hold |
| Financing | Bank/institution via **ARIB** | ✅ Active |

> **BNPL note**: Vehicle registered under customer's name immediately. Separate checkout paths in frontend with distinct Mixpanel event chains.

### Financing Partners
| Partner | Notes |
|---|---|
| Banks (via ARIB) | Don't finance old vehicles; lower interest, stricter rules; rate unknown until offer returned |
| Other institutions | Easier conditions (e.g. Abdel Latif Jameel) |
| Jaber | Lowest interest — only finances مملوك vehicles |

> ⚠️ Financing structure: تاجير منتهي بالتمليك — Syarah adds ~7% (may be ERP-configurable, not static)

**ARIB** is a **finance aggregator**, not just credit scoring — it creates bank applications, handles OTP, submits to multiple banks, and integrates with SIMA for credit data. Known to reject eligible leads; sometimes paused due to low lead quality.

### Inspection Logic (Post-Order)
| Vehicle Status | What Happens |
|---|---|
| **مملوك** (Syarah-owned) | Already inspected → ship to customer |
| **معروض** (consignment) | Full inspection triggered → if passes + price < 130K SAR ⚠️ → Syarah purchases → delivers |

> ⚠️ Purchase rules (price threshold, inspection grade) may be ERP-configurable, not hardcoded.

### Post-Sale
| Step | Detail |
|---|---|
| Insurance | Customer handles it (online); استمارة = رخصة |
| Warranty upsell (Dhamen) | Must happen **before** vehicle registration — ⏸️ integration live but not actively promoted |
| Upselling | Anytime before delivery; link via SADAD or bank transfer |
| Vehicle registration | Via TAM Abshir |

### Key Metrics
| Event | Volume |
|---|---:|
| `cash_order_submit` | 1.4K |
| `finance_order_submit` | 10K |
| `tamara_order_submit` | 2.2K |
| `amwal_order_submit` | 1.2K |

### 📁 Existing Docs
- [03-purchase-cash/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/03-purchase-cash/) — Cash checkout flow
- [04-purchase-finance/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/04-purchase-finance/) — Finance funnel
- [05-post-purchase/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/05-post-purchase/) — Order tracking
- [payment-gateways.md](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/14-integrations-with-frontend/payment-gateways.md)
- [arib-finance.md](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/14-integrations-with-frontend/arib-finance.md)

---

## 🚗 Squad: Individual Sourcing

| | |
|---|---|
| **PM** | **Marwa** |
| **Journey Stage** | Supply (Sell Your Car) |
| **What she owns** | Individual seller funnel, inspection booking, offer, contract, pickup, payment to seller |
| **Primary System** | ERPNext |

### Lead Sources
| Source | Status | Notes |
|---|---|---|
| Website (Sell Your Car) | ✅ Active | Main channel |
| Taawaniyeh | ✅ Active | Insurance company partner |
| Mojaz | ❌ Not used | Too expensive |
| Offline | ✅ Active | Manual ERPNext entry |

### Sell My Car Funnel *(with Mixpanel volumes)*
```
sell_car_started (134K)
  → sell_car_form_landing (37K)
    → sell_car_contact_submit (12K)
      → sell_car_details_submit (29K)
        → sell_car_location_pick (4K)
          → sell_car_appointment_book (2.2K)
            → offer_accepted (323) / offer_rejected (256)
```

> ⚠️ `sell_car_request_cancel` = 16.6K — **88% cancellation after booking**
> ⚠️ Start-to-booking = **1.6% completion**

**Post-booking steps**: Inspection → offer via SMS → contract (Sign It) → vehicle pickup (Syarah logistics) → payment to customer → insurance (Yasmina) → registration → content → post online

### Auto-Rejection Rules (ERPNext)
| Criteria | Rule |
|---|---|
| City | Only Madinah, Jeddah, Riyadh, Khobar, Dammam |
| Payment type | Cash Only vehicles rejected |
| Mileage | ⚠️ Threshold TBD (ERP-configurable) |
| Model Year | ⚠️ Threshold TBD (ERP-configurable) |

### Pricing
- 90-day sell-through analysis by make/model/year/trim
- Calculator: upper/lower range + margin
- Not all vehicles have historical data
- Estimated price feature removed (used for discovery only)

### Consignment (> 120K SAR ⚠️)
- Manual availability follow-up (ODO updates, price adjustments)
- **Risk**: No real-time signal — vehicle could be sold without Syarah knowing
- **Mitigation WIP**: TAM integration to detect ownership transfer
- Current: Team physically visits showrooms — **highly inefficient**

### Planned Improvements
- **عِلم** — auto-fetch vehicle fines
- **Moaqbin portal** — replace offline vehicle registration
- **تَم** integration (far future)
- Mazad for bad-inspection vehicles
- Skip second inspection

### Key Integrations
| Tool | Purpose |
|---|---|
| ERPNext | Sell-trade APIs, inspection appointments |
| Sign It | E-signature contracts |
| Yasmina | Insurance post-purchase |
| Google Maps | Inspection location picker |

### 📁 Existing Docs
- [06-sell-trade/](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/06-sell-trade/) — Frontend flow
- [erpnext.md](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/14-integrations-with-frontend/erpnext.md) — ERPNext API integration

---

## 📸 Squad: Content & Inspection

| | |
|---|---|
| **PM** | **Bahaa** |
| **Journey Stage** | Supply → Listing Activation |
| **What he owns** | Vehicle specs, photography, inspection, moderation, post activation |
| **Primary Systems** | Ta7akum, Syarah Ops, ERPNext (sometimes) |

### Content Pipeline
```
Inspector + photographer visit (per city)
  → Photography uploaded to Syarah Ops
    → Inspection report → Syarah Ops
      → Moderation on Ta7akum (pricing & specs)
        → Post activated on website
```

### Specs
- Manual entry — slow, error-prone
- **Trim templates** speed up filling
- **WIP**: VIN lookup to auto-fill from VIN

### New Vehicle Posts
- Created as **virtual posts** (no VIN)
- VIN added at sale time in accounting system

### 📁 Existing Docs
- [ta7akum-docs/content/](file:///Users/mac/Documents/Syarah Workspace/ta7akum-docs/content/)
- [ta7akum-docs/inspection/](file:///Users/mac/Documents/Syarah Workspace/ta7akum-docs/inspection/)

---

## ⚙️ Squad: ERP — Fleet, Accounting, Shipping

| | |
|---|---|
| **PM** | **Johary** |
| **Journey Stage** | Supply & Internal Operations |
| **What he owns** | Fleet procurement, auctions, shipping, workshop, accounting, warranty |
| **Primary System** | ERPNext |

### Vehicle Sources
| Source | Margin | Volume |
|---|---|---|
| Individuals | Higher | Lower |
| Fleets | Lower | **Dominant** |
| Auctions | Varies | Select vehicles |
| Distributors | — | — |
| Showrooms | — | Consignment |

### Fleet Types
| Type | Rule |
|---|---|
| **Wholesale** | Must buy entire fleet |
| **Auction** | Bid on individual vehicles |

### Procurement Process
1. Procurement identifies opportunity → vehicles added to ERPNext
2. Inspector App: buy/no-buy recommendation + estimated maintenance & body/paint costs
3. Procurement shortlists (sometimes forced to bid on all)
4. Price estimation: make/model/year + market analysis + repair costs
5. Post-auction: PO created for won vehicles

### Vehicle Lifecycle
```
Purchased → Pending Shipping → Received → Workshop (Polish)
  → Ready → Pending Photography → Post in Review → Post Online
```
*Each step logged in ERPNext*

### Accounting
| Rule | Detail |
|---|---|
| Fleet purchase | **With** VAT invoice |
| Individual purchase | **Without** VAT invoice → فاتورة بهامش ربح |
| Used vs. new sales | Money goes to **different bank accounts** |

### ERPNext Modules
| Module | Notes |
|---|---|
| Shipping | Inbound / Outbound / Internal (internal or 3rd-party) |
| Warranty Claims | — |
| Workshop | — |
| Individual Sourcing | Built into ERPNext |
| Fleet Sales | Offline today (sales reps visit companies); ERP steps complete before Shopping handles |

---

# Part 3 — People & Process

## Stakeholder Map

### 🔴 High Contribution (frequent collaboration)

| Name | Role | Context |
|---|---|---|
| Mohamad Rkebat | Product Director | Direct manager; manages all PMs |
| All PMs | Lina, Marwa, Bahaa, Johary, Mohamad Awad | Cross-squad collaboration |
| QA Team (Mohamad Sallam) | QA Manager | Testing all features |
| Tech Team (Ahmad Marzouq) | Tech Lead | Engineering execution |
| Ayman | Marketing Director | Campaign coordination |
| Murhaf | Partnership Manager | Affiliates, referrals |
| Reham Bannat | Marketing Performance | Performance marketing |
| Yousef Masaeed | SEO Manager | Organic traffic strategy |

### 🟡 Medium Contribution

| Name | Role | Context |
|---|---|---|
| Shadi | CPTO | Strategic direction |
| Obay | Mazad Manager | Mazad business requirements |
| Taimor | CS Manager | Customer support |
| Amin Shoman | Engineering Manager | Marzouq's manager |

### 🟢 Low Contribution

| Name | Role | Context |
|---|---|---|
| Fadi Tellawi | Purchasing Director | Works mainly with Marwa & Johary |
| Murad Khan | COO | Works mainly with Marwa & Johary |

### Pending Orientations
Marketing (Ayman, Murhaf, Reham) · CS (Taimor) · SEO (Yousef) · Finance & Accounting · Operations · UI/UX · Tech (Marzouq, Amin)

## PM Work Principles *(from Rekebat)*
- **Data-first**: Mixpanel every morning; alerts for anomalies
- **Documentation > Communication**: Write for an outsider to understand
- **Insights → Product Outcomes → Business Outcomes**
- **Say No with numbers**: Always provide alternatives
- **Underpromise, overachieve**: Don't overcommit OKRs
- **Risk assessment** mandatory for all initiatives
- **Benchmarking**: Foreign eSIM to test competitor apps
- **Own your space**: Proactive, not reactive
- **JTBD mindset**: The full KSA car-buying journey

---

# Part 4 — Open Questions

### Answered ✅
| Question | Answer |
|---|---|
| Tech stack? | React/Razzle, Yii2, ERPNext, Strapi |
| Mixpanel events? | ~115 events — [mixpanel.md](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/14-integrations-with-frontend/mixpanel.md) |
| Funnel conversion? | [complete-funnel-map.md](file:///Users/mac/Documents/Syarah Workspace/syarah-frontend-docs/13-customer-funnel-map/complete-funnel-map.md) |

### Still Open ❌
- [ ] Why is organic traffic declining?
- [ ] Exact auto-rejection thresholds (mileage, model year)
- [ ] Full financing partner list and rules
- [ ] New logistics pickup process (end-to-end)
- [ ] What happens when معروض fails full inspection after order?
- [ ] Technical leads per squad
- [ ] VIN lookup status
- [ ] Moaqbin timeline
- [ ] AI initiatives in pipeline
- [ ] Where is Moengage integrated? (not in frontend codebase)

---

*🔄 Cross-reference with `syarah-frontend-docs/`, `ta7akum-docs/`, and `mazad-docs/` for verified codebase knowledge.*
