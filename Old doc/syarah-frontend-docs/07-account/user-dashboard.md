# User Dashboard

> **URL**: `/user/*` (requires authentication)  
> **What the customer sees**: Their **personal account area** — orders, wishlist, saved searches, and profile.

---

## Sections

| Section | Description |
|---------|-------------|
| **My Orders** | All past and current orders with status tracking links |
| **Wishlist** | Saved/favorited car listings (heart icon) |
| **Saved Searches** | Bookmarked search filters for quick access |
| **Profile** | Name, phone, email, national ID — edit personal info |
| **Notifications** | In-app notification history |
| **Reviews** | Submitted customer reviews |

---

## Auth Guard

All `/user/*` routes have `shouldAuth: true` — accessing without login redirects to signup with `returnTo` pointing back to the user page.

---

> **Parent**: [← Account](../README.md)
