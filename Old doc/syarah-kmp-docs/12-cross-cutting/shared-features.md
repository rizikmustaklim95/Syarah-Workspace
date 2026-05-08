# Syarah KMP — Cross-Cutting Features

> Shared features that span multiple screens: FAQ, policies, reviews, WhatsApp notifications, contact us, and error handling.

## FAQ System

**Screen**: `UIFlow.FAQ` | **ViewModel**: `FaqViewModel`

| Feature | Description |
|---------|-------------|
| **Content source** | `FaqRemoteDataSource` → Backend API |
| **Display** | Expandable accordion-style Q&A list |
| **Configurable URL** | FAQ URL available via `FirebaseRemoteConfigPlatform` |
| **Access from** | More tab, Car Detail page (FAQ section) |

---

## Customer Reviews

**Screen**: `UIFlow.Review` | **ViewModel**: `ReviewsViewModel`

| Feature | Description |
|---------|-------------|
| **Content source** | `FeedbackListRemoteDataSource` → Backend API |
| **Display** | List of customer reviews/feedback |
| **Access from** | More tab |

---

## Policy & Terms

**Screen**: `UIFlow.PolicyTerms`

| Feature | Description |
|---------|-------------|
| **Content source** | `PolicyTermsRemoteDataSource` → Backend API |
| **Auto-show** | Bottom sheet appears on `MainScreenNavigation` if terms not accepted |
| **User action** | Must tap "Accept" to dismiss |
| **Links from** | Login screen, More tab |
| **Bilingual** | Content served in AR/EN based on current language |

---

## WhatsApp Notifications

A custom opt-in system for WhatsApp communication:

### Smart Display Logic

`ShouldShowWhatsappNotificationUseCase` determines if the prompt should show:
- **Limit days**: Won't show again within `whatsappNotificationLimitDays`
- **Appear count**: Max `whatsappNotificationAppearCount` appearances
- **Login check**: Only shown to logged-in users

### User Actions

| Action | Use Case | Description |
|--------|----------|-------------|
| **Approve** | `ApproveWhatsappNotificationUseCase` | Opts in to WhatsApp messages |
| **Dismiss** | `WhatsappNotificationDismissUseCase` | Tracks dismissal count |
| **Unsubscribe** | `UnsubscribeWhatsappNotificationUseCase` | Opts out of WhatsApp |

### Unsubscribe Screen

`NotificationFlow.WhatsappNotificationUnsubscribe` handles unsubscription:
- Shows recommendation data and search results alongside unsubscribe option
- Receives `uuid` and `interestId` parameters

### Analytics Events

| Event | Trigger |
|-------|---------|
| `NotificationPopUpShownEvent` | Prompt displayed |
| `NotificationPopUpResponseEvent` | User responds |
| `NotificationWhatsAppOpenEvent` | WhatsApp opened |
| `NotificationWhatsAppUnSubscribeEvent` | User unsubscribes |

---

## Contact Us

**ViewModel**: `ContactUsViewModel`

| Feature | Description |
|---------|-------------|
| **Working hours check** | `CheckWorkingTimeUseCase` determines availability |
| **Phone** | Direct phone call (from Remote Config) |
| **WhatsApp** | Open WhatsApp chat |
| **New/existing context** | Different messaging for new vs returning visitors |

---

## In-App WebView

**Screen**: `Destinations.InAppWebView` | **ViewModel**: `InAppWebViewViewModel`

A versatile in-app browser used for:
- **Order tracking** (URL from Remote Config)
- **Finance applications** (external finance forms)
- **Terms & conditions** / **Privacy Policy**
- **Marketing content** (promo pages)
- **Sell/Trade** (WebView fallback)

| Feature | Description |
|---------|-------------|
| **URL content** | Load any URL |
| **Title** | Customizable title bar |
| **Post ID** | Associates WebView with a specific car |
| **Bottom bar** | Optionally visible |
| **Window IME** | Keyboard handling for forms |
| **Tab mode** | Can be displayed as a tab |
| **Analytics** | `InAppWebViewEvent` tracked |

---

## Error Handling

### Error Types (`DataError`)

The app has a unified error model:
- **Network errors** — Connectivity issues
- **Remote errors** — API failures
- **Validation errors** — Form validation (with field-level error details)
- **Unknown errors** — Unexpected failures

### Error Display Patterns

| Pattern | Usage |
|---------|-------|
| **Toast/Snackbar** | Non-blocking errors (e.g., "Network error") |
| **Full-screen error** | Blocking errors with retry button |
| **Submit Error Screen** | Payment/finance rejection with CTA |
| **Inline validation** | Form field errors (red text below field) |

### Error Screen (`DocumentFlow.SubmitError`)

Configurable rejection/error screen:
- **Title & description** — Bilingual error messages
- **Main button** — Primary action (retry, go home, etc.)
- **Sub button** — Secondary action (contact support)
- **Tabby error icon** — Special icon for BNPL errors
- **Redirection** — Each button has configurable destination

---

## Working Hours System

The working hours check affects multiple features:

| Feature | Behavior During Working Hours | Behavior Outside Hours |
|---------|------------------------------|----------------------|
| **Buy CTA** | Normal checkout | Off-hours order screen |
| **Contact Us** | Live support available | Callback request form |
| **Car Detail footer** | "Buy Now" enabled | "Leave your number" |

Uses `CheckWorkingTimeUseCase` and `CheckWorkingTimeRemoteDataSource`.

---

## Scroll-to-Top Handler

`ScrollToTopHandler.requestScrollToTop(screenName)` — When user re-taps the current bottom nav tab, the corresponding screen scrolls to the top.

---

## Shared Data Holder

`SharedDataHolder` provides a type-safe way to pass data between screens without navigation arguments:
- Registered in `AppModule` as a singleton
- Uses read-and-clear pattern (data is consumed after reading)
- Example: passing `FilterBuilder` to `NewArrival` screen

---

## Debug Tools

The `features/debug-tools` module provides QA/developer tools:
- **Event Logger** (`Destinations.EventLogger`) — Live view of analytics events
- Only available in debug builds
- Accessible via `SharedUIViewModel.Effect.OpenDebugEventLogger`
