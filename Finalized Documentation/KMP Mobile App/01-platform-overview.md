# KMP Mobile App — Platform Overview

> **Platform**: Syarah iOS + Android (Kotlin Multiplatform)  
> **Package**: `com.newline.syarah`  
> **Purpose**: Native mobile experience for browsing, buying, selling, and financing cars in Saudi Arabia

---

## What This App Does

The Syarah mobile app is a **native cross-platform application** that mirrors the website's core journeys with mobile-specific enhancements:

| Journey | App Experience |
|---------|---------------|
| **Buy a Car (Cash)** | Browse → Detail → Checkout Form → Payment (WebView) → Tracking |
| **Buy a Car (Finance)** | Browse → Calculator → Eligibility → Personal/Job Info → Documents → Submit to Banks |
| **Buy Now, Pay Later** | Tamara (native widget), Tabby (API + WebView), Amwal (WebView) |
| **Sell Your Car** | 6-step native wizard: Car Info → Price → Contact → Map → Calendar → Payment |
| **Track Orders** | In-app WebView loading the web tracking page |

---

## User Types

| User | What They Can Do |
|------|-----------------|
| **Anonymous Visitor** | Browse, search, filter, view details, use calculator, compare |
| **Registered Customer** | Everything above + purchase, favorites, track orders, sell car |

---

## Main Navigation — 5 Tabs

| Tab | Icon | Purpose |
|-----|------|---------|
| **Home** | 🏠 | Banners, categories, deals, recommendations, recently viewed |
| **Auto-Suggestion** | 💡 | AI-powered search suggestions + recent searches |
| **Search** | 🔍 | Full car search with grid/list, filters, sort, pagination |
| **Sell/Trade** | 🚗 | Native sell wizard OR WebView fallback (feature-flagged) |
| **More** | ≡ | Account, language, FAQ, reviews, contact, settings |

---

## Bilingual Support

| Language | Layout | Default |
|----------|--------|---------|
| **Arabic** | Right-to-Left (RTL) | ✅ Yes |
| **English** | Left-to-Right (LTR) | No |

Language switching re-renders the entire app instantly with correct layout direction.

---

## App Lifecycle Events

| Event | What Happens |
|-------|-------------|
| **First launch** | 5-page onboarding pager → device UUID created → Remote Config loaded → "Start Now" |
| **Every launch** | Version check via Remote Config → force update screen if outdated |
| **Terms check** | Bottom sheet appears if user hasn't accepted latest terms |
| **Deep link** | Intercept → wait for app ready → navigate to target screen → analytics event |

---

## Key Difference from Website

| Feature | Website (React) | Mobile App (KMP) |
|---------|:-:|:-:|
| **Search engine** | Unbxd | Backend API |
| **Configuration** | Ta7akum admin (CMS) | Firebase Remote Config (38 keys) |
| **Analytics** | 3 platforms (Mixpanel, GA4, Unbxd) | 6 platforms (Mixpanel, Firebase, Adjust, MoEngage, Jitsu, Survicate) |
| **Card payments** | Moyasar / Checkout.com (native) | WebView (via Remote Config URL) |
| **BNPL** | Tamara + Amwal (native widgets) | Tamara (native) + Tabby (API) + Amwal (WebView) |
| **Sell car** | Multi-page web form | Native 6-step wizard with map + calendar |
| **Order tracking** | Native React page | In-app WebView |
| **Push notifications** | — | MoEngage |
| **Install attribution** | — | Adjust |
| **In-app surveys** | — | Survicate |
| **Comparison** | ✅ Side-by-side | ❌ Not built |
| **Dhamen warranty** | ✅ Upsell | ❌ Not built |
| **Return requests** | ✅ Native | ❌ Not built |

> **Parent**: [← Finalized Documentation](../)
