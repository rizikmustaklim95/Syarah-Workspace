# Mixpanel Integration

> **What it is**: Mixpanel is Syarah's **primary funnel analytics platform** — tracking user behavior, conversion funnels, and user-level events on iOS + Android.
>
> **How it connects**: Native Mixpanel SDK initialized via Koin DI. Events are dispatched through `AnalyticsEventDispatcher` → `MixPanelAnalyticAdapter`. The app sends **48 mapped events**.

---

## Architecture

```
AnalyticsEventDispatcher (common code)
    │
    ├── EventBased (sealed class — 62 event types)
    │   └── Each event has targetService list (defaults to ALL)
    │
    ├── Queued dispatch (Mutex + Coroutine)
    │
    └── MixPanelAnalyticAdapter (platform-specific)
        │
        ├── iOS: MixPanelAnalyticAdapter (iosMain)
        │   └── Initialized with: EnvironmentManager.mixPanelToken.ios
        │
        └── Android: MixPanelAnalyticAdapter (androidMain)
            └── Initialized with: EnvironmentManager.mixPanelToken.android
```

### Key Difference from Frontend

| Aspect | KMP (Mobile) | Frontend (Web) |
|--------|-------------|----------------|
| **Implementation** | Native SDK, Koin-injected adapter | External SDK, `window.mixpanel` global |
| **Event mapping** | 48 typed Kotlin mapper classes | Direct JS calls |
| **Identity** | `uuid`, `uniqueId` (IDFA), `userId` | `$user_id`, `$device_id`, `unique_id` |
| **Platforms** | iOS + Android | Web only (for Mixpanel JS) |
| **Event base** | `EventBased` sealed class + `createdAt` timestamp | Ad-hoc event calls |

---

## Event Mappers (48 total)

Each event has a dedicated mapper in `core/analytics/src/commonMain/.../platform/mixpanel/mapper/`:

### Shopping Funnel

| Mapper | Mixpanel Event |
|--------|---------------|
| `BrowseCarsEventMapper` | `browse_cars` |
| `CarViewEventMapper` | `car_view` |
| `ViewPostEventMapper` | `view_post` |
| `SearchEventMapper` | `search` |
| `FilterSearchEventMapper` | `filter_search` |
| `FinanceFilterSearchEventMapper` | `finance_filter_search` |
| `CheckoutEventMapper` | `checkout` |
| `BookCarEventMapper` | `book_car` |

### Payment

| Mapper | Mixpanel Event |
|--------|---------------|
| `CashFormSubmitEventMapper` | `cash_form_submit` |
| `CashOrderSubmitEventMapper` | `cash_order_submit` |
| `FinanceFormSubmitEventMapper` | `finance_form_submit` |
| `FinanceOrderSubmitEventMapper` | `finance_order_submit` |
| `DynamicFinanceOrderSubmitMapper` | `dynamic_finance_order_submit` |
| `TamaraFormSubmitMapper` | `tamara_form_submit` |
| `TamaraWidgetClickMapper` | `tamara_widget_click` |
| `OrderDocumentUploadEventMapper` | `order_document_upload` |
| `PriceApprovalClickEventMapper` | `price_approval_click` |

### Sell Your Car

| Mapper | Mixpanel Event |
|--------|---------------|
| `SellCarStartedEventMapper` | `sell_car_started` |
| `SellCarFormLandingEventMapper` | `sell_car_form_landing` |
| `SellCarDetailsSubmitEventMapper` | `sell_car_details_submit` |
| `SellCarContactSubmitEventMapper` | `sell_car_contact_submit` |
| `SellCarLocationPickEventMapper` | `sell_car_location_pick` |
| `SellCarCitiesFarEventMapper` | `sell_car_cities_far` |
| `SellCarAppointmentSelectEventMapper` | `sell_car_appointment_select` |
| `SellCarAppointmentBookEventMapper` | `sell_car_appointment_book` |
| `SellCarRequestCancelEventMapper` | `sell_car_request_cancel` |
| `SellCarTrackEditAppointmentEventMapper` | `sell_car_track_edit_appointment` |
| `HowToSellClickEventMapper` | `how_to_sell_click` |

### User & Account

| Mapper | Mixpanel Event |
|--------|---------------|
| `UserLoginEventMapper` | `user_login` |
| `UserSignUpEventMapper` | `user_signup` |
| `UserLogoutEventMapper` | `user_logout` |

### Engagement

| Mapper | Mixpanel Event |
|--------|---------------|
| `AddFavouriteEventMapper` | `add_favorite` |
| `CarShareEventMapper` | `car_share` |
| `ImageViewEventMapper` | `image_view` |
| `Image360EventMapper` | `360_view` |
| `OnlineContactEventMapper` | `online_contact` |
| `MarketingThemeClickEventMapper` | `marketing_theme_click` |
| `USPSViewEventMapper` | `usp_view` |
| `NotificationPopUpResponseEventMapper` | `notification_popup_response` |
| `ValidationErrorEventMapper` | `validation_error` |
| `RecommendationCarClickedEventMapper` | `recommendation_car_clicked` |
| `RecommendationSectionAppearedEventMapper` | `recommendation_section_appeared` |
| `RecommendationListingPageViewedEventMapper` | `recommendation_listing_page_viewed` |
| `InspectionViewEventMapper` | `inspection_view` |
| `InspectionImageViewEventMapper` | `inspection_image_view` |
| `InspectionShareEventMapper` | `inspection_share` |
| `InspectionAppointmentCancelEventMapper` | `inspection_appointment_cancel` |
| `TrackingBookAppointmentClickEventMapper` | `tracking_book_appointment_click` |
| `TrackingInspectionViewEventMapper` | `tracking_inspection_view` |

Plus additional `preCheckoutMappers/` directory for pre-checkout specific events.

---

## Super Properties (Sent with Every Event)

| Property | Value | Source |
|----------|-------|--------|
| `uuid` | Device UUID | `DeviceIdentifierUseCase.getDeviceUUID()` |
| `unique_id` | Platform device ID (IDFA/GAID) | `DeviceIdentifierUseCase.getDeviceUniqueID()` |
| `user_id` | Syarah user ID | `AppPref.getUserId()` |
| `mobile_number` | Phone (international format) | `AppPref.getPhoneNumber()` |
| `language` | `ar` / `en` | `PlatformLocale.getCurrentLocale()` |
| `country` | User country | `AppPref.getCountry()` |
| `environment` | `prod` / `staging` | `EnvironmentManager.getCurrentConfig()` |
| `platform` | `ios` / `android` | `getPlatform().platformName` |
| `app_agent` | `SyarahKmp` | Hardcoded constant |

---

## Events NOT in KMP (Present in Frontend)

| Missing Event | Frontend Volume | Reason |
|--------------|----------------:|--------|
| `save_search_click/list_view` | 1.6K | Feature not built |
| `comparison_*` (6 events) | 11K | Feature not built |
| `amwal_*` (5 events) | 106K | Amwal uses WebView |
| `dhamen_*` (5 events) | 35 | Feature not built |
| `return_*` (3 events) | 279 | Feature not built |
| `finance_calculator_open/interact` | 131K | Calculator exists but not tracked |
| `eligibility_check_*` (3 events) | 3.9K | Feature not built |

---

> **Related docs**: [Event Catalog](../08-analytics-events/event-catalog.md) · [Frontend Mixpanel](../../syarah-frontend-docs/14-integrations-with-frontend/mixpanel.md)
