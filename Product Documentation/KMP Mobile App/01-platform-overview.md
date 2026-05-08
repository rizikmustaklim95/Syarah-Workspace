# Platform Overview & Architecture

> **Platform**: Syarah iOS + Android (Kotlin Multiplatform)  
> **Package**: `com.newline.syarah`  
> **Purpose**: The primary native mobile experience for browsing, buying, selling, and financing cars in Saudi Arabia.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## What This App Does

The Syarah mobile app is the company's main customer-facing mobile application, built using Kotlin Multiplatform (KMP) — a technology that allows a single codebase to run on both iOS and Android devices. The app mirrors the Syarah.com website's core car buying and selling journeys, but with several mobile-specific enhancements: push notifications, install attribution for marketing campaigns, in-app surveys, native map integration for sell-your-car, and interactive content stories.

The app supports two types of users. An anonymous visitor can browse the full car inventory, search with filters, view car details and inspection reports, use the finance calculator, and explore content — all without creating an account. A registered customer gains the ability to purchase cars (cash, finance, or buy-now-pay-later), add cars to favorites that sync across devices, track their orders, sell their car through a native wizard, and receive personalized push notifications.

---

## Main Navigation — Five Bottom Tabs

The app's primary interface is built around five bottom navigation tabs, each serving a distinct purpose in the customer journey.

**Tab 1 — Home.** This is the app's front door. It presents a rich, scrollable feed of content: auto-advancing hero banners, browse-by-category cards, current deals and offers, the customer's recently viewed cars, AI-powered personalized recommendations, finance-eligible cars, promotional offer banners, a sell/trade call-to-action, and interactive Storyly stories. Everything on this screen is designed to help the customer discover their next car. The data comes from a combination of backend APIs, Firebase Remote Config, and personalization engines.

**Tab 2 — Auto-Suggestion.** This tab opens a search bar with real-time auto-suggestions. As the customer types, the app shows matching suggestions drawn from makes, models, and keywords. Recent searches are stored locally on the device, allowing quick re-access. Tapping a suggestion immediately navigates to a filtered search results view.

**Tab 3 — Search.** The core car inventory browser. It displays a paginated grid or list of car cards, each showing photos, price, and key specifications. A horizontal scrollable filter bar shows active filters, and customers can sort by price (low/high), date (newest), or relevance. The search supports infinite scroll pagination — new results load automatically as the customer scrolls down. When a search returns no results, the app falls back to showing recommendation cards instead.

**Tab 4 — Sell/Trade.** This tab opens the native sell-your-car wizard — a 6-step flow where the customer enters their car details, sees a market price estimation, provides contact information, pins their location on a Google Map, picks a calendar time slot, and enters payment details. Whether this tab shows the native wizard or a WebView fallback of the website's sell flow is controlled by a Firebase Remote Config flag (`mobile_enable_native_sell_your_car`), which allows a gradual rollout of the native experience.

**Tab 5 — More.** The settings and utility menu. It contains the account section (login/profile/logout), language toggle (Arabic ↔ English), contact us (phone and WhatsApp with different numbers for new vs. used car inquiries), FAQ, customer reviews, terms and conditions, privacy policy, and the current app version number.

The bottom navigation bar itself is a rounded-corner bar with a subtle shadow, using brand colors for the selected tab and a slate-blue tone for unselected tabs. Tapping an already-selected tab scrolls its content back to the top. The Sell/Trade tab is special — it always creates a fresh instance rather than restoring a previous state, ensuring the wizard starts clean each time.

---

## Bilingual Support

The app fully supports Arabic (right-to-left layout) and English (left-to-right layout), with Arabic set as the default language. When the customer switches language from the More tab, the entire app re-renders instantly — every screen, every label, every layout direction flips to match the selected language. This is handled at the root composable level: the `App.kt` entry point reads the language preference and wraps the entire UI tree in the correct `LayoutDirection` (RTL for Arabic, LTR for English). The language preference persists across app sessions.

---

## App Lifecycle — What Happens at Each Stage

The app goes through several critical checks before the customer can interact with it.

**First-time launch.** A new user sees a 5-page onboarding pager — alternating between brand blue and brand orange pages — that welcomes them to Syarah and highlights key features. Pages 1 through 4 show a "Skip" button; the final page shows an orange "Start Now" button. Behind the scenes, the app generates a permanent device UUID, captures the platform device ID (IDFA on iOS for marketing attribution, GAID on Android), initializes Firebase Remote Config (which loads all feature flags and configuration), prepares JWT authentication credentials, and marks the user as "returning" so onboarding never shows again. The customer cannot proceed until the UUID and Remote Config are fully loaded — this ensures analytics and feature flags are ready from the very first interaction.

**Every subsequent launch.** The app checks the current app version and OS version against minimum requirements stored in Firebase Remote Config. If the app is outdated, a blocking force-update screen prevents all interaction and directs the customer to the App Store or Play Store. If the OS is outdated, a similar screen directs them to system settings. This check runs every time the app opens.

**Terms consent check.** After the main screen loads, the app checks whether the customer (if logged in) has accepted the latest terms and conditions. If not, a bottom sheet automatically appears with the terms content loaded from the backend. The customer must tap "Accept" to dismiss it. This check runs 2.5 seconds after login state is confirmed (a backend-mandated delay to allow server sync).

**Deep link arrival.** When the app opens via a deep link (from a push notification, marketing email, or external URL), the link is intercepted and held until the app signals it is "ready." Once ready, the app navigates to the target screen and fires a `deep_link_opened` analytics event with the schema and destination.

**Notification permission.** On the main screen's first load, the app waits 500 milliseconds and then requests the notification permission from the operating system. On iOS, this also triggers the App Tracking Transparency (ATT) popup if IDFA hasn't been collected yet.

---

## Screen Navigation Architecture

The app uses a two-level navigation system. The outer `RootNavHost` decides between the onboarding pager and the main app. Once onboarding is complete, the inner `AppNavHost` manages all subsequent navigation. The 5 bottom tabs each have their own navigation flow:

- **HomeFlow** — Home screen, with sub-navigation to car details, search, and WebView content.
- **AutoSuggestionFlow** — Search suggestions screen.
- **SearchFlow** — Search results, filter screens, and filter option drilldowns.
- **SellYourCarFlow** — Landing page and the 6-step sell wizard.
- **AccountFlow** — Login, account dashboard, edit profile, favorites, and OTP verification.
- **PaymentFlow** — Payment method selection, checkout, and finance personal info forms.
- **NotificationFlow** — New arrival notifications and WhatsApp unsubscribe screens.
- **UIFlow** — Shared UI screens like FAQ, reviews, force update, and policy terms.
- **DocumentFlow** — Error screens for rejected finance/BNPL applications.
- **WorkingHoursFlow** — Off-hours callback request form.

Every screen has a registered `screenName` used for analytics. A `NavigationObserver` listens to all screen transitions and automatically fires `enter_screen_view` and `leave_screen_view` events, giving the analytics team a complete picture of customer navigation patterns.

---

## In-App WebView System

Many features that are fully native on the website use an in-app WebView on mobile. The `InAppWebView` component is a versatile built-in browser that handles:

| WebView Usage | What It Loads |
|--------------|--------------|
| **Order tracking** | The web order tracking page (URL from Remote Config) |
| **Card payment** | Moyasar/Checkout.com payment form (URL from Remote Config) |
| **Tabby BNPL** | Tabby checkout after eligibility check |
| **Amwal BNPL** | Full Amwal installment flow |
| **Arib finance** | Bank finance application |
| **Terms & conditions** | Legal content pages |
| **Privacy policy** | Privacy content |
| **Marketing content** | Promotional landing pages |
| **Sell/Trade fallback** | Website sell flow when native is disabled |

The WebView supports customizable title bars, optional bottom navigation bar visibility, keyboard input mode configuration, and tab-based embedding. Authentication tokens are injected into WebView sessions so the customer doesn't need to re-login.

---

## Feature Parity — Mobile App vs. Website

This matrix shows every major feature and its implementation status on each platform.

| Feature | Website (React) | Mobile App (KMP) |
|---------|:-:|:-:|
| **Car search** | ✅ Native (TypeSense) | ✅ Native (Backend API) |
| **Filters (8 categories)** | ✅ Native | ✅ Native |
| **Car detail page** | ✅ Native | ✅ Native |
| **Image gallery + 360°** | ✅ Native | ✅ Native |
| **Finance calculator** | ✅ Native | ✅ Native (bottom sheet) |
| **Cash checkout** | ✅ Native form + native payment | ✅ Native form + ⚠️ WebView payment |
| **Finance checkout** | ✅ Native (3-step) | ✅ Native (3-step) + ⚠️ WebView redirect |
| **Tamara BNPL** | ✅ Native widget | ✅ Native widget + checkout |
| **Tabby BNPL** | ✅ Native | ⚠️ API eligibility + WebView checkout |
| **Amwal BNPL** | ✅ Native widget | ⚠️ Full WebView |
| **Sell your car** | ✅ Native (9-step web form) | ✅ Native (6-step wizard with map + calendar) |
| **Order tracking** | ✅ Native React page | ⚠️ In-app WebView |
| **Favorites** | ✅ Native | ✅ Native |
| **Recently viewed** | ✅ Native | ✅ Native |
| **Recommendations** | ✅ Native | ✅ Native (feature-flagged) |
| **Car comparison** | ✅ Side-by-side | ❌ Not built |
| **Saved searches** | ✅ Native | ❌ Not built |
| **Return requests** | ✅ Native | ❌ Not built |
| **Dhamen warranty upsell** | ✅ Native | ❌ Not built |
| **Eligibility checker** | ✅ Native | ❌ Not built |
| **NAAA grading display** | ✅ Native | ❌ Not displayed |
| **Mojaz report** | ✅ Native | ❌ Not displayed |
| **Configuration system** | Ta7akum admin (CMS) | Firebase Remote Config (38+ keys) |
| **Search engine** | TypeSense / Unbxd | Backend API |
| **Push notifications** | — | ✅ MoEngage + FCM |
| **Install attribution** | — | ✅ Adjust |
| **In-app surveys** | — | ✅ Survicate |
| **Content stories** | — | ✅ Storyly (feature-flagged) |
| **Remote logging** | — | ✅ Bugfender (feature-flagged) |

**Legend**: ✅ = Fully native | ⚠️ = WebView / Partial | ❌ = Not available

---

> **Next**: [Onboarding, Force Update & App Lifecycle →](./02-onboarding-and-lifecycle.md)
