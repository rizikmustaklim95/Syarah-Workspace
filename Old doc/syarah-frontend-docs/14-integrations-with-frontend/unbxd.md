# Unbxd / Search Analytics Integration

> **What it is**: Unbxd is (was) Syarah's **search engine provider**. The analytics layer tracks search queries, product clicks, and visitor activity for search optimization.
>
> **How it connects**: `unbxdAnalytics()` function sends tracking data to `POST /search/track` via the standard API fetcher (not ERPNext).

---

## Architecture

```
src/redux/actions/unbxdActions.ts
    │
    ├── unbxdAnalytics(data)
    │   │  1. Get/create user ID (UUID cookie, 10-year TTL)
    │   │  2. Get/create visit ID (visitId cookie, 30-min TTL)
    │   │  3. Set visit_type: "first_time" | "repeat"
    │   │  4. Get referral URL from dataLayer history
    │   │
    │   └── POST /search/track
    │       Body: { ...data, uid, visitId, visit_type, referrer }
    │
    ├── getOrCreateUnbxdUserId()
    │   └── Cookie: "UUID" — 10-year lifespan
    │       Format: uid-{timestamp}-{random}
    │
    └── getReferralURL()
        └── Reads dataLayer for gtm.historyChange events
            Falls back to document.referrer
```

> ⚠️ **Note**: Code comments say *"this was needed for unbxd but not for TypeSense"* — indicating a possible migration from Unbxd to TypeSense for the search engine. The analytics layer remains active.

---

## Where It's Used (20+ references)

| Component | File | What's Tracked |
|-----------|------|---------------|
| **Text search** | `useUnbxdTextSearch.ts` | Search queries |
| **Search results** | `SearchContext.tsx` | Result impressions, search data |
| **Pagination** | `SearchPaginationContext.tsx` | Page navigation in results |
| **Search analytics** | `search/searchHooks/analytics.ts` | Click tracking, facet usage |
| **Product view** | `PostViewPage.tsx` | Car detail page views |
| **Add to favorites** | `AddToFavoriteButton.tsx` | Favorite actions |
| **Checkout** | `ShopApplyForm.tsx` | Conversion tracking |
| **Promo codes** | `useEnhancedPromoSystem.ts` | Promo interaction tracking |

---

## Data Sent

```typescript
// Typical unbxdAnalytics call
unbxdAnalytics({
  action: "visitor" | "search" | "click" | "add_to_cart" | ...,
  query: string,           // Search query
  requestId: string,       // Search session ID
  url: string,             // Current URL
  // Plus auto-added:
  uid: string,             // User UUID
  visitId: string,         // Visit session ID
  visit_type: "first_time" | "repeat",
  referrer: string         // Previous page URL
});
```

---

## Identity Management

| Cookie | TTL | Purpose |
|--------|-----|---------|
| `UUID` | 10 years | Persistent user ID across sessions |
| `visitId` | 30 minutes | Session-level tracking |

---

> **Related docs**: [Search & Filters](../01-discovery/search-and-filters.md)
