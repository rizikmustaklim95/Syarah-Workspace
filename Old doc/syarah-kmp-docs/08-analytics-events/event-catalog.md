# Syarah KMP — Analytics Events

> All analytics events tracked in the Syarah mobile app, organized by feature area.

## Analytics Architecture

### How Events Flow

```
ViewModel triggers event
  ↓
AnalyticsEventDispatcher receives EventBased object
  ↓
Event added to queue (thread-safe via Mutex)
  ↓
Dispatched to each target AnalyticsServiceAdapter
  ↓
Each adapter sends to its platform (Mixpanel, Firebase, etc.)
```

### Analytics Services

The app dispatches events to **6 analytics platforms**:

| Service | Purpose |
|---------|---------|
| 🔵 **Mixpanel** | Product analytics — funnel analysis, user behavior |
| 🔴 **Firebase** | Google Analytics — crash reporting, usage |
| 📊 **Adjust** | Attribution tracking — ad campaigns, installs |
| 💚 **MoEngage** | Marketing automation — push notifications, campaigns |
| 📡 **Jitsu** | Event streaming — server-side event pipeline |
| 📝 **Survicate** | In-app surveys — user feedback |

### Event Base Class

Every event extends `EventBased`:
- **`id`** — Event identifier
- **`createdAt`** — Timestamp (epoch seconds)
- **`targetService`** — List of services to receive this event (defaults to ALL)

### User Identity

Events are tied to users via three identity types:
- **UUID** — Anonymous device identifier
- **UniqueId** — Platform-specific device ID (e.g., IDFA on iOS)
- **UserId** — Authenticated user ID (phone number)

### Super Properties

`AppSuperProprieties` are global properties attached to every event (e.g., app version, OS, language).

### Location Referrals

Each event tracks WHERE the user was when the action occurred:

| Referral | Value | Context |
|----------|-------|---------|
| `HOME` | `home` | Home screen |
| `SEARCH` | `search` | Search results |
| `POST_DETAILS` | `car_detail` | Car detail page |
| `PRE_CHECKOUT` | `pre_checkout` | Payment method selection |
| `CHECKOUT` | `checkout` | Checkout flow |
| `FILTER` | `filter` | Filter screen |
| `BROWSE` | `browse` | Browse categories |
| `FAVORITE` | `favorite` | Favorites list |
| `FINANCE` | `finance_order` | Finance application |
| `CASH` | `cash_order` | Cash purchase |
| `DEEP_LINK` | `deep_link` | Deep link arrival |
| `RECOMMENDED_CARS` | `recommended_cars` | Recommendation section |
| `SIMILAR_CARS` | `similar_cars` | Similar cars section |
| `RECENTLY_VIEWED` | `recently_viewed` | Recently viewed section |
| `NEW_ARRIVAL` | `new_arrival` | New arrival notification |
| `SELL_YOUR_CAR` | `sell_your_car` | Sell Your Car flow |
| `ACCOUNT` | `direct_account` | Account/login |

---

## Event Catalog (62 Events)

### 🛒 Shopping Funnel Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `BrowseCarsEvent` | User browses car listings | filter type, result count |
| `ProductClickEvent` | User taps a car card | post ID, position, section type |
| `CarViewEvent` | Car detail page viewed | post ID, listing type, page number |
| `ViewPostEvent` | Post view tracked | post ID |
| `BookCarEvent` | User initiates booking | post ID, payment method |
| `CheckoutEvent` | Checkout initiation | post ID, total, payment type |
| `USPSViewEvent` | USP section viewed | referral location |

### 🔍 Search & Browse Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `SearchEvent` | Search executed | query, result count, page number |
| `FilterSearchEvent` | Filter applied to search | filter name, filter value |
| `FinanceFilterSearchEvent` | Finance filter applied | filter details |
| `ImageViewEvent` | Car image viewed | post ID, image index |
| `Image360Event` | 360° view opened | post ID |
| `CarShareEvent` | Car listing shared | post ID |

### 💳 Payment & Finance Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `CashFormSubmitEvent` | Cash form submitted | post ID, total, fields |
| `CashOrderSubmitEvent` | Cash order completed | post ID, total |
| `FinanceFormSubmitEvent` | Finance form submitted | post ID, bank, finance type |
| `FinanceOrderSubmitEvent` | Finance order completed | post ID, bank, total |
| `ContinueFinanceClicked` | Continue button in finance | referral |
| `FinanceFaqClicked` | Finance FAQ tapped | — |
| `FinanceInfoClicked` | Finance info tapped | — |
| `DynamicFinanceOrderSubmit` | Dynamic finance submitted | type, post ID, bank |
| `TamaraFormSubmit` | Tamara form submitted | post ID, amount, type |
| `TamaraWidgetClick` | Tamara widget tapped | post ID, referral |
| `OrderDocumentUploadEvent` | Document uploaded | doc type, status |
| `PriceApprovalClickEvent` | Price approval clicked | post ID, action |

### 🚗 Sell Your Car Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `SellCarStartedEvent` | Sell flow started | car type |
| `SellCarFormLandingEvent` | Landing page viewed | — |
| `SellCarDetailsSubmitEvent` | Car details submitted | — |
| `SellCarContactSubmitEvent` | Contact info submitted | city, phone |
| `SellCarLocationPickEvent` | Pickup location set | city, coordinates |
| `SellCarCitiesFarEvent` | User in unsupported city | city name |
| `SellCarAppointmentSelectEvent` | Appointment slot selected | date, time |
| `SellCarAppointmentBookEvent` | Appointment confirmed | date, time, city |
| `SellCarRequestCancelEvent` | Sell request cancelled | reason |
| `SellCarTrackEditAppointmentEvent` | Appointment edited | — |
| `HowToSellClickEvent` | "How to sell" tapped | — |

### 👤 User Session Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `UserLoginEvent` | User logged in | user ID, referral |
| `UserSignUpEvent` | New user registered | user ID, phone |
| `UserLogoutEvent` | User logged out | user ID |
| `AppStatusEvent` | App opened/backgrounded | status, timestamp |

### 📱 Screen Navigation Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `EnterScreenViewEvent` | Screen entered | screen name |
| `LeaveScreenViewEvent` | Screen left | screen name |

### ❤️ Favorites & Recommendations

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `AddFavouriteEvent` | Car added to favorites | post ID |
| `RecommendationSectionAppearedEvent` | Recommendation section loaded | referral, count |
| `RecommendationCarClickedEvent` | Recommended car tapped | post ID, position |
| `RecommendationListingPageViewedEvent` | Recommendations list viewed | count |

### 🔔 Notification Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `NotificationPopUpShownEvent` | Notification popup shown | type |
| `NotificationPopUpResponseEvent` | Notification popup response | type, action |
| `NotificationWhatsAppOpenEvent` | WhatsApp notification opened | — |
| `NotificationWhatsAppUnSubscribeEvent` | WhatsApp unsubscribe | — |

### 🔍 Inspection Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `InspectionViewEvent` | Inspection report viewed | — |
| `InspectionImageViewEvent` | Inspection image viewed | image index |
| `InspectionShareEvent` | Inspection report shared | — |
| `InspectionAppointmentCancelEvent` | Inspection cancelled | post ID, reason |

### 📢 Marketing Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `MarketingThemeClickEvent` | Marketing banner tapped | theme, action, URL |
| `InAppWebViewEvent` | WebView page loaded/navigated | URL, title |
| `DeepLinkOpenedEvent` | Deep link opened | schema, deeplink URL |

### ⚙️ Technical Events

| Event | Description | Key Properties |
|-------|-------------|----------------|
| `ValidationErrorEvent` | Form validation error | field, error type |
| `OnlineContactEvent` | Contact us clicked | contact type, channel |
| `TrackingBookAppointmentClickEvent` | Tracking appointment booked | — |
| `TrackingInspectionViewEvent` | Tracking inspection viewed | — |

---

## Cancellation Stages

The `CancelStageEnum` tracks where users drop off in the sell car flow:
- Multiple cancellation stages mapped to specific wizard steps
- Helps identify funnel drop-off points
