# 🛍️ Shopping Team — Metric Tree

> **Focus Metric**: Monthly Total Orders
> **PM**: Rizik, Mohamad Awad
> **Ladder**: Monthly Total Orders → Revenue (L1 volume driver)
> **Platforms**: Syarah.com, KMP Mobile App, Mazad

---

## How This Team Affects Revenue

The Shopping Team owns the **entire customer-facing funnel** — from the moment a user lands on the website/app to the moment they submit an order. More orders = more revenue. The quality of traffic and the smoothness of the funnel directly determine order volume.

---

## Metric Tree

```mermaid
graph BT
    subgraph L4["L4 — Traffic Sources"]
        ORGANIC["Organic Sessions\n(SEO Team)"]
        PAID["Paid Sessions\n(Marketing Team)"]
        DIRECT["Direct Sessions"]
        REFERRAL["Referral Sessions"]
    end

    subgraph L3["L3 — Discovery"]
        SESSIONS["Total Sessions"]
        BROWSE["Browse Events\n(browse_cars: 4.5M)"]
        SEARCH["Search Events\n(search: 2.7M)"]
        FILTER["Filter Events\n(filter_search: 5.9M)"]
    end

    subgraph L2["L2 — Evaluation"]
        CAR_VIEW["Car Views\n(car_view: 5.8M)"]
        INSPECT_VIEW["Inspection Views\n(inspection_view: 856K)"]
        FAVORITES["Favorites Added\n(add_favorite: 126K)"]
    end

    subgraph L1["L1 — Conversion"]
        CHECKOUT["Checkout Intents\n(checkout: 193K)"]
        CASH["Cash Orders (1.4K)"]
        FINANCE["Finance Orders (10K)"]
        TAMARA["Tamara Orders (2.2K)"]
        AMWAL["Amwal Orders (1.2K)"]
    end

    subgraph NSM["Focus Metric"]
        ORDERS["🛍️ Monthly Total Orders\n~14.8K/mo"]
    end

    ORGANIC --> SESSIONS
    PAID --> SESSIONS
    DIRECT --> SESSIONS
    REFERRAL --> SESSIONS

    SESSIONS --> BROWSE
    SESSIONS --> SEARCH
    SESSIONS --> FILTER

    BROWSE --> CAR_VIEW
    SEARCH --> CAR_VIEW
    FILTER --> CAR_VIEW

    CAR_VIEW --> CHECKOUT
    INSPECT_VIEW --> CHECKOUT
    FAVORITES --> CHECKOUT

    CHECKOUT --> CASH
    CHECKOUT --> FINANCE
    CHECKOUT --> TAMARA
    CHECKOUT --> AMWAL

    CASH --> ORDERS
    FINANCE --> ORDERS
    TAMARA --> ORDERS
    AMWAL --> ORDERS
```

---

## Formula

```
Monthly Total Orders
  = Cash + Finance + Tamara + Amwal
  = Checkout Intents × Checkout→Order CR
  = Car Views × View→Checkout CR × Checkout→Order CR
  = Sessions × Session→View CR × View→Checkout CR × Checkout→Order CR
```

---

## Conversion Rates

| Stage | Current CR | Priority |
|-------|:----------:|:--------:|
| Session → Browse/Search | — | 🟡 |
| Browse → Car View | — | 🟡 |
| **Car View → Checkout** | **3.3%** | 🔴 Critical |
| Checkout → Cash Order | 0.7% | 🟡 |
| Checkout → Finance Order | 5.2% | 🟡 |
| Tamara Widget → Order | 1.4% | 🔴 |
| Amwal Widget → Order | 1.3% | 🔴 |

---

## Key Levers (What Moves This Metric)

| Lever | Owner | Impact |
|-------|-------|--------|
| Inventory volume & variety | Purchasing, Content | More cars = more matches = more orders |
| Search relevance | Shopping Team (Unbxd) | Better results = higher browse→view CR |
| VDP page quality | Shopping Team + Content | Photos, specs, price = view→checkout CR |
| Financing visibility | Shopping Team | Showing monthly payments early = higher checkout |
| Mobile UX | Shopping Team | Majority of traffic is mobile |
| BNPL approval rates | External (Tamara, Amwal) | Low approval kills conversion |
| Page speed | Shopping Team | Slow pages = bounced sessions |

---

## Cross-Team Dependencies

| From Team | What They Provide | Impact on Shopping |
|-----------|------------------|-------------------|
| Marketing | Qualified traffic | Volume of sessions |
| SEO | Organic rankings | Free, high-intent traffic |
| Content | Photo/spec quality, listing accuracy | View→Checkout CR |
| Purchasing | Inventory volume | More cars to browse |
| Financing | Clear financing terms | Checkout clarity |
