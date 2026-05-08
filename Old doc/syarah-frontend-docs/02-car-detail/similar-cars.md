# Similar Cars

> **URL**: `/car/similar-cars/:postId`  
> **What the customer sees**: A **full page of cars similar** to the one they were viewing.

---

## How Similarity is Determined

The system finds cars similar to the viewed car based on:

| Factor | Weight |
|--------|--------|
| **Same Make + Model** | Highest priority |
| **Similar Price Range** | ±20% of the viewed car's price |
| **Same Year Range** | ±2 years |
| **Same Body Type** | Same car shape |
| **Same Condition** | New matches with New, Used with Used |

---

## Where Similar Cars Appear

| Location | Format |
|----------|--------|
| Car detail page | Horizontal carousel at the bottom |
| `/car/similar-cars/:postId` | Full dedicated page with grid layout |

---

> **Parent**: [← Car Detail](../README.md)
