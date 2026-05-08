# Syarah KMP — Architecture Overview

> Non-technical business documentation for the Syarah mobile app built with Kotlin Multiplatform (KMP).

## What Is This App?

The Syarah mobile app is built using **Kotlin Multiplatform (KMP)** with **Compose Multiplatform**. This means a single Kotlin codebase produces apps for:

| Platform | Status |
|----------|--------|
| **Android** | ✅ Primary target |
| **iOS** | ✅ Primary target |
| **Desktop** | 🧪 Supported (JVM) |
| **Web (Wasm)** | 🧪 Experimental |

The app package/bundle ID is `com.newline.syarah`.

---

## Module Structure

The project follows **Clean Architecture** with multi-module organization. Every feature is split into three layers: **data** (API calls), **domain** (business logic), and **presentation** (UI screens).

### Module Map

```
Syarah-KMP/
├── composeApp/           ← Main application shell
│   ├── App.kt            ← Entry point, theme, language, DI
│   ├── di/               ← Dependency injection wiring (7 modules)
│   ├── navigations/      ← Root & app navigation
│   └── ui/               ← Screens not yet extracted into features
│
├── core/                 ← Shared infrastructure (12 modules)
│   ├── analytics/        ← Mixpanel, Firebase, MoEngage, Adjust
│   ├── common/           ← Shared utilities
│   ├── data/             ← Base repository implementations
│   ├── design-system/    ← Material 3 theme, colors, typography
│   ├── domain/           ← Base domain models & interfaces
│   ├── environment/      ← Build environment configs
│   ├── logger/           ← Cross-platform logging
│   ├── network/          ← Ktor HTTP client setup
│   ├── platform/         ← Platform-specific implementations
│   ├── prefs/            ← Local preferences/storage
│   ├── ui/               ← Reusable UI components
│   ├── user/             ← User session & profile management
│   └── utils/            ← Helper utilities
│
├── features/             ← Feature modules (fully modularized)
│   ├── home/             ← Home screen (data/domain/presentation)
│   ├── details/          ← Car detail page (data/domain/presentation)
│   ├── sellyourcar/      ← Sell Your Car flow (data/domain/presentation)
│   └── debug-tools/      ← Debug/QA tools (data/domain/presentation)
│
└── iosApp/               ← iOS-specific wrapper (Xcode project)
```

### Module Dependency Flow

```
features/ ──→ core/ ──→ composeApp/
   ↓              ↓
  data          network
  domain        analytics
  presentation  design-system
```

Each **feature module** depends on **core modules** but not on other features. The `composeApp` module wires everything together.

---

## Key Technologies

| Technology | Purpose | Module |
|-----------|---------|--------|
| **Compose Multiplatform** | UI framework (declarative) | All UI modules |
| **Ktor** | HTTP networking client | `core/network` |
| **Koin** | Dependency injection | `composeApp/di` |
| **Jetpack Navigation** | Screen navigation | `composeApp/navigations` |
| **Coil 3** | Image loading (with SVG support) | `composeApp` (App.kt) |
| **Firebase** | Analytics, Crashlytics, Remote Config | `core/analytics`, `core/platform` |
| **Mixpanel** | Product analytics | `core/analytics` |
| **MoEngage** | Marketing automation & push notifications | `core/analytics` |
| **Adjust** | Attribution tracking | `core/analytics` |
| **Survicate** | In-app surveys | `composeApp` |
| **Jitsu** | Event streaming (server-side) | `composeApp/di` |
| **Tabby** | Buy Now Pay Later | `composeApp/di` |
| **Kotlinx Serialization** | JSON parsing | All data modules |

---

## App Startup Flow

When the app launches, this is what happens:

```
1. Platform Entry (Android Activity / iOS App)
   ↓
2. Koin DI initialization (AppModule loads all submodules)
   ↓
3. App() composable runs:
   - Sets up Coil image loader (with SVG support)
   - Reads language preference (Arabic/English)
   - Sets layout direction (RTL for Arabic, LTR for English)
   - Wraps everything in AppMaterialTheme
   ↓
4. RootNavHost decides:
   - First-time visitor? → OnBoarding screen
   - Returning user?    → MainGraph (bottom nav)
   ↓
5. MainScreenNavigation renders:
   - 5-tab bottom navigation bar
   - Deep link handler
   - Policy/Terms consent sheet
   - Screen view analytics tracking
```

---

## Bottom Navigation Tabs

The main screen has **5 bottom navigation tabs**:

| Tab | Screen | Description |
|-----|--------|-------------|
| 🏠 **Home** | `HomeFlow.Home` | Main home screen with banners, recommendations |
| 💡 **Auto Suggestion** | `AutoSuggestionFlow.AutoSuggestion` | AI/smart car suggestions |
| 🔍 **Search** | `SearchFlow.Search` | Browse & search inventory |
| 🚗 **Sell/Trade** | `SellYourCarFlow.LandingSellYourCar` | Sell Your Car flow (can fallback to WebView via Remote Config) |
| ≡ **More** | `Destinations.More` | Settings, account, FAQ, etc. |

---

## Navigation Destinations

The app has the following screen destinations accessible from the navigation graph:

### Core Flows
| Destination | Description |
|-------------|-------------|
| `OnBoarding` | First-time user onboarding |
| `MainGraph` | Main app shell with bottom nav |
| `ForceUpdate` | Mandatory app update screen |

### Shopping Flows
| Destination | Description |
|-------------|-------------|
| `HomeFlow.Home` | Home screen |
| `SearchFlow.Search` | Search results with filters |
| `DetailsFlow.Details` | Car detail page (VDP) |
| `AccountFlow.Favorite` | Favorites/wishlist |
| `NotificationFlow.NewArrival` | New arrival notifications |

### Payment Flows
| Destination | Description |
|-------------|-------------|
| `PaymentFlow.PaymentMethod` | Payment method selection |
| `PaymentFlow.Checkout` | Checkout screen |
| `PaymentFlow.FinancePersonalInfoForm` | Finance application form |
| `DocumentFlow.SubmitError` | Payment error/rejection screen |
| `WorkingHoursFlow.OutsideWorkingHours` | Off-hours order creation |

### Account & Profile
| Destination | Description |
|-------------|-------------|
| `Destinations.Login` | Login screen |
| `Destinations.OtpVerifyScreen` | OTP verification |
| `AccountFlow.EditAccount` | Edit profile |
| `AccountFlow.EditAccountNameTab` | Edit name |
| `Destinations.EditAccountPhoneTab` | Edit phone |

### Utility Screens
| Destination | Description |
|-------------|-------------|
| `UIFlow.FAQ` | Frequently asked questions |
| `UIFlow.Review` | Customer reviews |
| `UIFlow.PolicyTerms` | Terms & conditions |
| `UIFlow.GeneralSelector` | Reusable picker (cities, banks, etc.) |
| `Destinations.InAppWebView` | In-app browser (for external content) |
| `Destinations.EventLogger` | Debug event logger (debug builds) |

---

## Dependency Injection (DI) Graph

The app uses **Koin** for dependency injection. The root `AppModule` includes these submodules:

```
AppModule
├── utilsModule        ← Helper utilities
├── prefsModule        ← Local preferences
├── networkModule      ← Ktor HTTP client
├── platformModule     ← Platform-specific (Firebase, device info)
├── analyticModule     ← Analytics dispatchers
├── appConfigDiModule  ← App configuration
├── viewModule         ← ViewModels (20+)
│
├── homeModule         ← Home feature DI
├── detailsModule      ← Car details feature DI
└── sellYourCarModule  ← Sell Your Car feature DI
```

### Additional DI Modules (registered in composeApp)

| Module | Contents |
|--------|----------|
| `apiModule` | 18 remote data sources (search, payment, checkout, faq, etc.) |
| `repoModule` | 20+ repository implementations |
| `useCaseModule` | 40+ business use cases |
| `mapperModule` | Data ↔ Domain model mappers |
| `viewModule` | 20+ ViewModels |

---

## Data Sources (API Layer)

The app communicates with the Syarah backend through these remote data sources:

| Data Source | Purpose |
|-------------|---------|
| `SearchRemoteDataSource` | Car search & browse |
| `PaymentRemoteDataSource` | Payment processing |
| `GeneralRemoteDataSource` | General app data (cities, banks) |
| `SiteRemoteDataSource` | Site configuration data |
| `AutoSuggestionDataSource` | Search auto-complete |
| `FavoriteRemoteDataSource` | Favorites/wishlist CRUD |
| `RecentlyViewedDataSource` | Recently viewed cars |
| `RecommendationRemoteDataSource` | Car recommendations |
| `FaqRemoteDataSource` | FAQ content |
| `FeedbackListRemoteDataSource` | Customer reviews |
| `UserSessionDataSource` | Login, profile, session |
| `JitsuDataSource` | Event streaming |
| `WhatsappNotificationDataSource` | WhatsApp opt-in/unsubscribe |
| `UploadFilesDataSource` | Document uploads |
| `DynamicFinanceFormDataSource` | Dynamic finance forms |
| `TabbyRemoteDataSource` | Tabby BNPL eligibility |
| `CheckWorkingTimeRemoteDataSource` | Business hours check |
| `CreateOrderOutsideWorkingHoursRemoteDataSource` | Off-hours orders |
| `PolicyTermsRemoteDataSource` | Terms & privacy content |
| `FinancingConditionsRequiredDocumentsRemoteDataSource` | Finance required docs |
| `SearchRecentDataSource` | Recent search history |

---

## Business Use Cases

Key use cases that drive the app's business logic:

### Shopping & Discovery
- `SearchDataUseCase` — Execute car search queries
- `AutoSuggestionUseCase` — Get search suggestions
- `RecentlyViewedUseCase` — Track recently viewed cars
- `RecommendationDataUseCase` — Get personalized recommendations
- `FavoriteUseCase` — Add/remove favorites
- `FilterLegacyBuilder` — Build search filter parameters
- `SearchRecentUseCase` — Manage recent searches

### Payment & Checkout
- `PaymentPostDataUseCase` — Prepare payment data
- `CashFormSubmitUseCase` — Submit cash purchase
- `PromoCodeUseCase` — Validate promo codes
- `FetchPaymentRequiredSiteDataUseCase` — Get payment configuration
- `FinancePersonalInfoSubmitUseCase` — Submit finance personal info
- `FinanceJobInfoSubmitUseCase` — Submit finance job info
- `FinanceUploadDocumentSubmitUseCase` — Submit finance documents
- `UploadDocumentUseCase` — Upload files
- `RequiredDocumentUseCase` — Get required document list
- `TabbyEligibilityCheckUseCase` — Check Tabby BNPL eligibility
- `SubmitDynamicFinanceFormUseCase` — Submit dynamic finance forms
- `FinanceCalculatorUseCase` — Calculate finance installments
- `CreateOrderOutsideWorkingHoursUseCase` — Off-hours order submission
- `CheckWorkingTimeUseCase` — Check if within business hours

### User & Session
- `UserSessionUseCase` — Login, logout, user profile
- `IsFirstVisitorUseCase` — Check if first-time user
- `UpdateUserVisitorUseCase` — Mark user as returning
- `ChangeAppLocaleUseCase` — Switch language
- `GetAppLocaleUseCase` — Get current language

### Communication
- `ShouldShowWhatsappNotificationUseCase` — WhatsApp opt-in logic
- `WhatsappNotificationDismissUseCase` — Dismiss WhatsApp prompt
- `ApproveWhatsappNotificationUseCase` — Approve WhatsApp notifications
- `UnsubscribeWhatsappNotificationUseCase` — Unsubscribe from WhatsApp

### Content & Info
- `FaqUseCase` — Load FAQ content
- `GetReviewsUseCase` — Load customer reviews
- `PolicyTermsUseCase` — Load terms & conditions
- `CheckAppVersionUseCase` — Check for app updates
- `GeneralUseCase` — General data (cities, etc.)
- `FetchFinancingConditionsRequiredDocumentsUseCase` — Finance conditions

### Security
- `RSAEncryptUseCase` — RSA encryption (for payment data)
- `EncodeBase64UseCase` / `DecodeBase64UseCase` — Base64 encoding
- `JitsuUseCase` — Server-side event streaming

---

## Language & RTL Support

The app is fully bilingual:
- **Arabic** → RTL (Right-to-Left) layout
- **English** → LTR (Left-to-Right) layout

Language switching is handled reactively: when the user changes language in `AppPref`, the entire UI re-renders with the correct layout direction. This is managed in `App.kt` via `CompositionLocalProvider(LocalLayoutDirection)`.

---

## Screen Analytics Tracking

Every navigation event is tracked automatically:
- **Enter screen** → `EnterScreenViewEvent(screenName)` dispatched
- **Leave screen** → `LeaveScreenViewEvent(screenName)` dispatched

This is handled by `NavigationObserver` in `MainScreenNavigation.kt`, which listens to the `NavController`'s destination changes.

---

## Deep Linking

The app supports deep links. When a deep link is received:
1. The `DeepLinkEffect` composable intercepts it
2. Waits for the app to be ready (`setAppReadyCallback`)
3. Navigates to the target screen
4. Dispatches a `DeepLinkOpenedEvent(schema, deeplink)` analytics event

---

## Feature Flags (Remote Config)

Firebase Remote Config controls several behaviors:
- **Sell Your Car**: Can toggle between native KMP flow and WebView fallback
- **Jitsu URL**: Event streaming endpoint is configurable
- **Force Update**: Can push mandatory app updates
- Various UI/UX feature flags across ViewModels
