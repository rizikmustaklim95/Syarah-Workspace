# Sell Your Car

> **What the customer experiences**: Selling a car to Syarah outright.

---

## Available Flows

| Flow | URL | Status | Purpose |
|------|-----|--------|---------|
| **Sell My Car** | `/sell-my-car` | ✅ Live | Sell your car to Syarah outright |
| **Price Offer** | `/price-offer` | ✅ Live | Get an instant valuation estimate |
| **Trade-In** | `/sell-trade-v2` | 🔜 Planned | Trade current car toward a new purchase |

> [!IMPORTANT]
> **Trade-In is a planned future feature** — it is not currently available on the website or mobile app. The route and UI exist in the codebase but the feature has not been launched yet.

---

## The Sell My Car Funnel

```
Entry Points:
├── Homepage "Sell Your Car" link
├── Navbar "Sell" button
└── Marketing landing pages

    ▼
Price Offer / Car Details
    │  Enter: make, model, year, mileage, condition
    │  Or: VIN number / plate number
    ▼
Contact Information
    │  Phone, name, city
    ▼
Instant Price Estimate
    │  System calculates value based on:
    │  ├── Current market prices (Syarah inventory)
    │  ├── Car condition factors
    │  ├── Mileage depreciation curve
    │  ├── Regional demand (city affects price)
    │  └── Historical transaction data
    ▼
├── Accept → Select inspection location
│   │
│   ▼
│   Appointment Booking
│   │  Select city + branch → date → time slot
│   ▼
│   Physical Inspection at Branch
│   │  Inspector examines car → adjusts offer
│   ▼
│   Final Offer → Accept or Reject
│   ├── Accept → Complete sale, get paid
│   └── Reject → No obligation
│
└── Reject / Just Checking → Exit flow
```

---

## Trade-In (🔜 Future Feature)

> [!NOTE]
> Trade-In is **not yet live**. The following describes the planned flow based on the existing codebase.

When implemented, trading in (vs. selling outright) would work as:
- Customer selects a car they want to buy first
- Trade-in value is applied as a "down payment"
- New car price − Trade value = Amount to pay
- Checkout proceeds with the reduced price

---

## Sell My Car Steps

1. **Car Identification** — Enter VIN, plate number, or select make/model/year manually
2. **Car Condition** — Mileage, condition rating, modifications, accident history
3. **Photos** — Upload exterior (front, back, sides) and interior (dashboard, seats) photos
4. **Contact & City** — Phone (pre-filled if logged in), city for inspection
5. **Price Offer** — System generates instant estimate; customer can accept or reject

---

## Rejection Criteria

Not every car submitted through "Sell My Car" will be accepted. The system has **two levels** of screening:

### 1. Auto-Screening (ERPNext — Instant)

Before an inspection is even scheduled, the system automatically filters out cars that don't meet minimum thresholds:

| Criteria | Rule |
|----------|------|
| **Vehicle age** | Car must be within the configured maximum age limit |
| **Mileage** | Odometer reading must be below the maximum mileage threshold |
| **Condition** | Car must meet basic condition requirements |
| **Market viability** | Make/model must have sufficient demand in the current market |

> Cars that fail auto-screening are rejected immediately — no inspector time is wasted.

### 2. Post-Inspection Rejection (Ta7akum — After Physical Inspection)

Cars that pass auto-screening and are inspected may still be rejected for:

| Category | Examples |
|----------|----------|
| **Mechanical** | Engine problems, transmission issues, excessive wear |
| **Body/Paint** | Accident damage, repainted panels, rust, structural damage |
| **Documentation** | Missing registration, lien on vehicle, ownership disputes |
| **Age/Mileage** | Actual condition worse than declared |
| **Price** | Seller's asking price too high relative to market value |
| **Market Fit** | Low demand for the make/model in the current market |

> All rejected cars are tracked in the **Rejected Cars Report** in Ta7akum for quality analysis and sourcing criteria calibration.



## Admin Connections

| Admin Setting | Sell/Trade Effect |
|--------------|-----------------|
| Cars Admin → Sell to Syarah Config | Eligibility rules, offer algorithm parameters |
| Site Settings → Sell Syarah Scrape Leads | Competitor price benchmarking |

> **Parent**: [← Post-Purchase](./06-post-purchase-experience.md)
