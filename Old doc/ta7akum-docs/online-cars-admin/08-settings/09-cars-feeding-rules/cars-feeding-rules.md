# Cars Feeding Rules

> **What it is**: Configure **automatic car listing feed rules** — how dealer inventory feeds are automatically processed into Syarah listings.

---

## What Are Feeding Rules?

Dealers can submit their car inventory to Syarah through automated feeds (API, spreadsheet, ERP integration). Feeding rules control:

| Rule | Description |
|------|-------------|
| **Auto-publish** | Should fed cars go live immediately or wait for content review? |
| **Price adjustment** | Apply automatic markup/markdown to feed prices |
| **Photo requirements** | Minimum photos needed before a fed car can publish |
| **Duplicate detection** | How to handle cars already in the system (skip, update, or create new) |
| **Quality filter** | Minimum data quality for auto-acceptance (all required fields filled) |
| **Dealer eligibility** | Which dealers are allowed to use automated feeds |

---

## Feed Flow

```
Dealer inventory feed arrives (API/spreadsheet)
    │
    ▼
System applies feeding rules:
├── Meets all criteria? → Auto-publish ✅
├── Partial match? → Create as draft → needs manual review
└── Fails rules? → Rejected → logged for review
```

---

> **Parent**: [← Settings](../settings.md)
