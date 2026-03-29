# Car Detail Page

> **What the user sees**: Everything about a specific car — full-screen gallery, specs, BNPL options, inspection, and buy CTA.

---

## Content Sections (Scroll Order)

| # | Section | What It Shows |
|---|---------|--------------|
| 1 | **Image Slider** | Full-width swipeable photo carousel |
| 2 | **Title** | Make, Model, Year, Trim |
| 3 | **Price** | Cash price + finance installment preview |
| 4 | **BNPL Options** | Tamara widget showing installment split |
| 5 | **Mini Features** | Quick spec chips (mileage, fuel, transmission) |
| 6 | **Trust Badges** | Syarah quality verification marks |
| 7 | **Sticky Header** | Tabbed header (Info / Specs) — sticks on scroll |
| 8 | **Specifications** | Grouped feature lists (safety, comfort, tech) |
| 9 | **Warranty** | Warranty information cards |
| 10 | **Inspection Report** | Summary with link to full report |
| 11 | **Similar Cars** | Horizontal scrollable cards |
| 12 | **Recently Viewed** | User's recently viewed cars |
| 13 | **Why Buy From Us** | Syarah value propositions |
| 14 | **FAQs** | Expandable Q&A |
| 15 | **Ad Number** | Listing reference ID |

> [!WARNING]
> **NAAA Grading and Mojaz Report are not currently shown** on the mobile app. The backend supports both, but they are not displayed to customers.

---

## Image Gallery

| Feature | Description |
|---------|-------------|
| Photo carousel | Swipeable full-width images |
| 360° view | Interactive spinning view (if available) |
| Video | Car walkthrough video (if available) |
| Full-screen gallery | Pinch-to-zoom support |
| Limited quantity badge | "Only X left!" scarcity overlay |

---

## Sticky Header Tabs

When the user scrolls past the price section:

| Tab | Content |
|-----|---------|
| **INFO** (default) | Make, model, year, color, mileage, features |
| **SPECS** | Technical specs grouped by category with checkmark lists |

---

## Finance Calculator (Bottom Sheet)

Built-in calculator accessible from the car detail page:
- Adjust down payment amount
- Select installment period
- See estimated monthly payments per bank
- Results pass directly to the checkout flow

---

## Footer Actions

| Action | What Happens |
|--------|-------------|
| **Buy/Order** | Initiates checkout (checks working hours first) |
| **Contact Us** | Call or WhatsApp Syarah |
| **Favorite** | Add/remove from favorites (requires login) |

---

## Error Handling

| Scenario | Behavior |
|----------|---------|
| Car sold or deleted | Shows "car unavailable" message |
| Network error | Error state with retry button |
| Auth required | Opens login dialog |

> **Parent**: [← Discovery & Search](./03-discovery-and-search.md)
