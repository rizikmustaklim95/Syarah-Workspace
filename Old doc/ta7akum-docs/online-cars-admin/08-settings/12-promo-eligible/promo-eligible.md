# Promo Eligible

> **What it is**: Define **which cars qualify for promotional campaigns** — eligibility rules that determine which listings can participate in discounts and marketing campaigns.

---

## Eligibility Criteria

| Criterion | Description |
|-----------|-------------|
| **Car Type** | New, Used, or Both |
| **Make/Model** | Specific brands or models eligible |
| **Price Range** | Min-max price for eligibility |
| **Dealer** | Only cars from specific dealers |
| **Stock Duration** | Cars that have been in inventory for X+ days (slow movers) |
| **City** | Location-based promotions |
| **NAAA Grade** | Minimum condition score for used cars |

---

## How It Works

```
Marketing creates a promotion campaign
    │
    ▼
System checks all listings against promo eligibility rules
    │
    ├── Eligible → Promo badge/price shown on listing
    └── Not eligible → No change
```

---

> **Parent**: [← Settings](../settings.md)
