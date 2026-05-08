# MoEngage Integration

> **What it is**: MoEngage is a **marketing automation and customer engagement** platform that provides push notifications, in-app messaging, and user segmentation.
>
> **How it connects**: `MoEngageAnalyticAdapter` receives all events via `AnalyticsEventDispatcher`. Has its own event mappers in `platform/moengage/mapper/`. Also handles push notification delivery and user segmentation.

---

## Architecture

```
AnalyticsEventDispatcher
    ↓
MoEngageAnalyticAdapter (common code)
    ├── Event mappers: platform/moengage/mapper/
    │   ├── BookCarEventMapper (with is_amwal flag)
    │   └── ... (other event mappers)
    ↓
MoEngage SDK (platform-specific)
    ├── iOS: MoEngage Swift SDK
    └── Android: MoEngage Kotlin SDK
    ↓
MoEngage Dashboard
    ├── Push Notification Campaigns
    ├── In-App Messaging
    ├── User Segmentation
    └── Journey Orchestration
```

---

## Features Used

### Push Notifications
- Campaign-based push notifications
- Segmented targeting (based on user events and properties)
- Deep link support (push → specific app screen)

### In-App Messaging
- Targeted messages within the app
- Based on user behavior and segments

### User Identity
- Receives same super properties as all analytics platforms:
  - `uuid`, `unique_id`, `user_id`, `platform`, `language`
- User properties synced for segmentation

### Event Tracking
- Receives all 62 events (same as Mixpanel/Firebase)
- Has dedicated event mappers in `platform/moengage/mapper/`
- Example: `BookCarEventMapper` includes `is_amwal` flag

---

## WhatsApp Notification Integration

MoEngage powers the **WhatsApp notification opt-in** system:

```
ShouldShowWhatsappNotificationUseCase
    │ (Smart display logic: limit days, appear count, login check)
    ↓
WhatsApp Notification Popup
    ├── Approve → ApproveWhatsappNotificationUseCase
    ├── Dismiss → WhatsappNotificationDismissUseCase
    └── Unsubscribe → UnsubscribeWhatsappNotificationUseCase
```

Analytics events tracked:
- `notification_popup_shown`
- `notification_popup_response`
- `notification_whatsapp_open`
- `notification_whatsapp_unsubscribe`

---

## Not Available in Frontend

MoEngage is **mobile-only**. The frontend has no push notification or marketing automation SDK.

---

> **Related docs**: [Cross-Cutting Features](../12-cross-cutting/shared-features.md) (WhatsApp Notifications section)
