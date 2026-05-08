# Syarah KMP Mobile App Documentation

> Non-technical documentation for the Syarah Kotlin Multiplatform (KMP) mobile application.

## Sections

| # | Section | Description |
|---|---------|-------------|
| 01 | [Architecture](01-architecture/overview.md) | App structure, modules, tech stack, startup flow, DI graph |
| 02 | [Onboarding](02-onboarding/app-launch-and-onboarding.md) | First-time pager, force update, language selection |
| 03 | [Discovery](03-discovery/home-search-filters.md) | Home screen, search, filters, auto-suggestion, recommendations |
| 04 | [Car Detail](04-car-detail/vehicle-detail-page.md) | Vehicle detail page: 16 content sections, gallery, BNPL, inspection |
| 05 | [Purchase & Payment](05-purchase-payment/checkout-and-payment.md) | Cash, finance, and Tabby checkout flows |
| 06 | [Sell Your Car](06-sell-your-car/sell-trade-flow.md) | 6-step sell/trade wizard with map and calendar |
| 07 | [Account](07-account/auth-and-account.md) | Phone/OTP login, profile editing, favorites, session management |
| 08 | [Analytics Events](08-analytics-events/event-catalog.md) | 62 tracked events, 6 analytics platforms, event architecture |
| 09 | [Integrations](09-integrations/sdks-and-apis.md) | SDKs (Mixpanel, Firebase, Adjust, etc.), 18+ API data sources |
| 10 | [Design System](10-design-system/theme-and-components.md) | Material 3 theme, brand colors, MVI architecture pattern |
| 11 | [Navigation Map](11-navigation-map/screen-flows.md) | Complete screen flow diagrams, auth gates, deep links |
| 12 | [Cross-Cutting](12-cross-cutting/shared-features.md) | FAQ, reviews, WhatsApp notifications, error handling, debug tools |

## Quick Reference

- **Platform**: Kotlin Multiplatform (KMP) + Compose Multiplatform
- **Targets**: Android & iOS
- **Package ID**: `com.newline.syarah`
- **Architecture**: Clean Architecture + MVI
- **DI**: Koin
- **Networking**: Ktor
- **Navigation**: Jetpack Navigation
- **Analytics**: Mixpanel, Firebase, Adjust, MoEngage, Jitsu, Survicate

## Largest ViewModels (Complexity Indicators)

| ViewModel | Size | Feature |
|-----------|------|---------|
| `PaymentViewModel` | 104KB | Payment/checkout — cash, finance, Tabby, document upload |
| `SellYourCarViewModel` | 64KB | Sell your car wizard — 6-step form |
| `DetailsViewModel` | 36KB | Car detail page — 16 section types |
| `SearchViewModel` | 32KB | Search — filtering, sorting, pagination |
| `HomeViewModel` | 44KB | Home screen — banners, categories, recommendations |
