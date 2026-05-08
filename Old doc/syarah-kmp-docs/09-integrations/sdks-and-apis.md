# Syarah KMP — Integrations & SDKs

> All third-party SDKs, APIs, and external services integrated into the Syarah mobile app.

## Analytics & Tracking SDKs

| SDK | Purpose | Module |
|-----|---------|--------|
| **Mixpanel** | Product analytics — funnels, retention, user profiles | `core/analytics` |
| **Firebase Analytics** | Google Analytics 4 — crash-free rates, usage | `core/analytics` |
| **Firebase Crashlytics** | Crash reporting and debugging | `core/platform` |
| **Firebase Remote Config** | Feature flags and dynamic configuration | `core/platform` |
| **Adjust** | Mobile attribution — ad campaign tracking, install attribution | `core/analytics` |
| **MoEngage** | Marketing automation — push notifications, in-app messaging | `core/analytics` |
| **Survicate** | In-app surveys and user feedback collection | `core/analytics` |
| **Jitsu** | Server-side event streaming and data pipeline | `core/analytics` via `JitsuDataSource` |

---

## Payment & Finance SDKs

| SDK | Purpose | Module |
|-----|---------|--------|
| **Tamara** | Buy Now Pay Later (BNPL) — installment payments | `features/details` (widget), `composeApp/payment` |
| **Tabby** | BNPL eligibility checks and payment | `composeApp/di` (TabbyRemoteDataSource) |

---

## UI & Media SDKs

| SDK | Purpose | Module |
|-----|---------|--------|
| **Coil 3** | Image loading with cache, crossfade, and SVG support | `composeApp` (App.kt) |
| **Compose Multiplatform** | Declarative UI framework | All UI modules |
| **Jetpack Navigation** | Screen navigation with type-safe routes | `composeApp/navigations` |

---

## Networking & Data

| Library | Purpose | Module |
|---------|---------|--------|
| **Ktor** | HTTP client for API calls | `core/network` |
| **Kotlinx Serialization** | JSON serialization/deserialization | All data modules |
| **Kotlinx DateTime** | Cross-platform date/time handling | `core/analytics/events` |

---

## Dependency Injection

| Library | Purpose | Module |
|---------|---------|--------|
| **Koin** | DI framework with module-based organization | `composeApp/di` |

---

## Platform-Specific Integrations

### Android-Specific
| Integration | Purpose |
|-------------|---------|
| Material 3 | Design system |
| Android Lifecycle | ViewModel, state management |

### iOS-Specific
| Integration | Purpose |
|-------------|---------|
| App Tracking Transparency | IDFA for Adjust attribution |
| iOS App Store | Force update redirection |

---

## API Integrations (Backend)

The app communicates with the Syarah backend (`newapi`) through these API domains:

| API Domain | Data Sources | Purpose |
|------------|-------------|---------|
| **Search** | `SearchRemoteDataSource` | Car listings, search results |
| **General** | `GeneralRemoteDataSource`, `SiteRemoteDataSource` | Cities, banks, site config |
| **Payment** | `PaymentRemoteDataSource`, `DynamicFinanceFormDataSource` | Payment processing |
| **Checkout** | `UploadFilesDataSource` | Document uploads |
| **Auto Suggestion** | `AutoSuggestionDataSource` | Search autocomplete |
| **Favorites** | `FavoriteRemoteDataSource` | Wishlist CRUD |
| **Recently Viewed** | `RecentlyViewedDataSource` | View history |
| **Recommendations** | `RecommendationRemoteDataSource` | AI recommendations |
| **User** | `UserSessionDataSource` | Auth, registration, profile |
| **FAQ** | `FaqRemoteDataSource` | FAQ content |
| **Reviews** | `FeedbackListRemoteDataSource` | Customer reviews |
| **WhatsApp** | `WhatsappNotificationDataSource` | Notification opt-in/out |
| **Working Hours** | `CheckWorkingTimeRemoteDataSource` | Business hours check |
| **Off-Hours Orders** | `CreateOrderOutsideWorkingHoursRemoteDataSource` | After-hours orders |
| **Policy/Terms** | `PolicyTermsRemoteDataSource` | Legal content |
| **Finance Conditions** | `FinancingConditionsRequiredDocumentsRemoteDataSource` | Finance requirements |
| **Tabby** | `TabbyRemoteDataSource` | BNPL eligibility |
| **Jitsu** | `JitsuDataSource` | Event streaming |

---

## Deep Linking

The app handles deep links for:
- **Tracking landing** pages
- **Offline payment** flows
- **Car detail / report** pages

Deep link patterns are matched via regex (`DeepLinkRegex`) and routed to appropriate screens.

---

## Push Notifications

Handled by **MoEngage** integration:
- Segmented push campaigns
- In-app messaging
- User engagement tracking

---

## WhatsApp Notifications

Custom integration for WhatsApp opt-in/opt-out:
- `ShouldShowWhatsappNotificationUseCase` — Smart display logic with limits
- `WhatsappNotificationDismissUseCase` — Track dismissals
- `ApproveWhatsappNotificationUseCase` — Opt-in
- `UnsubscribeWhatsappNotificationUseCase` — Opt-out

---

## Security Integrations

| Feature | Implementation |
|---------|---------------|
| **RSA Encryption** | `RSAEncryptUseCase` for payment data |
| **Base64 Encoding** | `EncodeBase64UseCase` / `DecodeBase64UseCase` |
| **JWT Authentication** | Token-based API auth (secret from Remote Config) |
