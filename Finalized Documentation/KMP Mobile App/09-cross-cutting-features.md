# Cross-Cutting Features

> **Shared features** that appear across multiple screens: WhatsApp notifications, working hours, FAQ, reviews, contact us, and error handling.

---

## Working Hours System

The working hours check affects multiple features:

| Feature | During Hours | Outside Hours |
|---------|-------------|--------------|
| **Buy CTA** | Normal checkout | Off-hours callback form |
| **Contact Us** | Live support available | Callback request |
| **Car detail footer** | "Buy Now" enabled | "Leave your number" |

---

## WhatsApp Notifications

A smart opt-in system for WhatsApp communication:

### Display Rules
- Won't show again within cooldown period (configurable days)
- Max number of appearances (configurable count)
- Only shown to logged-in users
- Both cooldown and max-count set via Firebase Remote Config

### User Actions

| Action | Result |
|--------|--------|
| **Approve** | Opts in to WhatsApp messages |
| **Dismiss** | Counts toward max appearances |
| **Unsubscribe** | Opts out permanently |

### Unsubscribe Screen
Dedicated screen for unsubscription — also shows recommendations and search results to retain engagement.

---

## FAQ System

- Content loaded from backend API
- Expandable accordion-style Q&A list
- Accessible from: More tab, Car detail page
- URL also available via Firebase Remote Config

---

## Customer Reviews

- Loaded from backend API
- List of customer feedback
- Accessible from: More tab

---

## Contact Us

| Channel | Details |
|---------|---------|
| **Phone** | Direct call (number from Remote Config) |
| **WhatsApp** | Open WhatsApp chat |
| **Context-aware** | Different numbers for new cars vs. used cars |

---

## In-App WebView

A versatile built-in browser used for:
- **Order tracking** (URL from Remote Config)
- **Finance applications** (external forms)
- **Card payment processing** (checkout WebView)
- **Terms & conditions / Privacy Policy**
- **Marketing content** (promo pages)
- **Sell/Trade** (WebView fallback when native is disabled)

Features: customizable title bar, optional bottom bar, analytics tracking.

---

## Error Handling

### Error Types
- **Network errors** — connectivity issues
- **API errors** — backend failures
- **Validation errors** — form field issues
- **Unknown errors** — unexpected failures

### Error Display Patterns
| Pattern | Usage |
|---------|-------|
| Toast/Snackbar | Non-blocking (network errors) |
| Full-screen error | Blocking with retry button |
| Submit error screen | Payment/finance rejection with CTA |
| Inline validation | Red text below form fields |

---

## Deep Linking

| Pattern | Destination |
|---------|------------|
| Tracking page URL | In-App WebView |
| Offline payment URL | In-App WebView |
| Car report URL | Car Detail → Report |

Deep links are intercepted, wait for app readiness, then navigate to the target screen.

---

## Debug Tools (Internal Only)

**Event Logger** — live view of all analytics events dispatched. Available in debug builds only, used by QA and engineering.

> **Parent**: [← Analytics](./08-analytics-and-events.md)
