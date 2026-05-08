# Recommendation List

> **What the customer sees**: **Personalized car recommendations** — "Cars We Think You'll Like" based on browsing behavior.

---

## How It Works

```
Customer browses cars
    │
    ▼
System tracks: viewed makes, models, price range, preferences
    │
    ▼
Recommendation engine generates personalized list
    │
    ▼
Carousel appears on homepage + potentially on car detail pages
```

---

## Feature Flag

> **`FF_RECOMMENDATION_ENABLED`** — This feature can be toggled on/off from the feature flag system. When disabled, the recommendation section is completely hidden from the homepage.

---

## Where It Appears

| Location | Format |
|----------|--------|
| Homepage | Horizontal slider carousel |
| Car detail page | "You May Also Like" section |
| `/recommendation-list` | Full recommendation page |

---

> **Parent**: [← Discovery](../README.md)
