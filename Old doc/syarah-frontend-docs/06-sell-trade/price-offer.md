# Price Offer

> **URL**: `/price-offer`  
> **What the customer sees**: An **instant car valuation tool** — "How much is my car worth?"

---

## How It Works

```
Customer enters car details
    │  (Make → Model → Year → Mileage → Condition → City)
    ▼
System calculates estimated value
    │  Based on:
    │  ├── Current market prices (Syarah inventory data)
    │  ├── Car condition factors
    │  ├── Mileage depreciation curve
    │  ├── Regional demand (city affects price)
    │  └── Historical transaction data
    ▼
Display: "Your car is estimated at XX,XXX SAR"
    │
    ├── Accept → Proceeds to sell/trade flow
    └── Just checking → Customer can leave
```

---

## City Selection

The `PriceOfferContextProvider` manages the city selection — car values vary by city because:
- Demand differs (SUVs more popular in rural areas)
- Supply differs (more dealers in Riyadh/Jeddah)
- Transport costs affect the offer

---

> **Parent**: [← Sell & Trade](./sell-trade-overview.md)
