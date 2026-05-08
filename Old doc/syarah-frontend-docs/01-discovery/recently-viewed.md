# Recently Viewed

> **What the customer sees**: A **horizontal carousel of previously viewed cars** — appears on the homepage and possibly other pages.

---

## How It Works

- Cars are added to the list when a customer views a car detail page (`/car/:id`)
- Stored **locally in the browser** (no server-side tracking required — even anonymous users get this)
- Most recent views appear first
- Managed by `RecentlyViewedContext` — a React context that wraps the entire app

---

## Behavior

| Scenario | What Happens |
|----------|-------------|
| First-time visitor | Section is hidden (no history) |
| Returning visitor | Shows last viewed cars (from local storage) |
| Clear browser data | History is lost |
| Different device | History doesn't transfer (local only) |

---

> **Parent**: [← Discovery](../README.md)
