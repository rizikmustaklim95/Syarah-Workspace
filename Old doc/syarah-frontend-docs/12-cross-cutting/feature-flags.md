# Feature Flags

> **What they are**: **Toggleable switches** that enable or disable features on the website without deploying code.

---

## Known Feature Flags

| Flag | What It Controls | Default |
|------|-----------------|---------|
| `FF_RECOMMENDATION_ENABLED` | Show/hide personalized recommendations on homepage | Varies |
| `FE_CUTOMIZED_PROMO_CODE` | Show/hide GlobalPromoManager (exit-intent promo popups) | Varies |
| `AB_FINANCE_UX_ENHANCEMENT` | Finance UX improvements (CSS class added to `<body>`) | **Always ON** (hardcoded in App.tsx) |

---

## How They Work

```javascript
const isEnabled = checkFeatureFlag("FF_RECOMMENDATION_ENABLED");
// Returns true/false based on configuration
```

- Flags are checked via `checkFeatureFlag` from `websiteConfig`
- Configuration source: API response or environment variables
- No page reload needed — flags are read at component render time

---

## A/B Testing

The `AB_FINANCE_UX_ENHANCEMENT` flag was originally an A/B test but is now always enabled:
```
document.body.classList.add('AB_FINANCE_UX_ENHANCEMENT');
```
CSS rules in `AB_TEST.css` activate different styles when this class is present.

---

## Business Impact

Feature flags enable:
- **Gradual rollouts** — enable for 10% of users, then 50%, then 100%
- **Quick rollbacks** — disable a broken feature without deploying
- **A/B testing** — compare conversion rates between variants
- **Regional targeting** — enable features for specific cities/markets

---

> **Parent**: [← Cross-Cutting](../README.md)
