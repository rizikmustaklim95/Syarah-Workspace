# Notifications, WhatsApp & Engagement

> **What this covers**: Push notifications, WhatsApp opt-in, new arrival alerts, in-app messaging, and the full notification ecosystem.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## Overview

The Syarah mobile app has a sophisticated notification and engagement system that operates through multiple channels. Unlike the website (which has no push notification capability), the mobile app leverages Firebase Cloud Messaging (FCM), MoEngage for campaign targeting, and a custom WhatsApp notification opt-in system. Together, these systems allow Syarah to re-engage customers through personalized, behavior-driven messaging.

---

## Push Notifications (MoEngage + FCM)

Push notifications are the primary re-engagement mechanism. They are powered by MoEngage (for campaign management and segmentation) and Firebase Cloud Messaging (for delivery).

### How Push Notifications Work

1. **At app startup**, the `NotificationPermissionManager` requests notification permission from the operating system (500ms after the app signals readiness).
2. **MoEngage initialization** occurs during app startup. The MoEngage SDK is initialized on both iOS (via Swift bridge) and Android (via Kotlin SDK), with separate platform-specific adapters.
3. **FCM token registration** — The device's FCM push token is registered with MoEngage, enabling server-side push delivery.
4. **Campaign targeting** — All 62+ analytics events are dispatched to MoEngage, which uses them for audience segmentation. MoEngage campaigns can target users based on their behavior (e.g., "Viewed car but didn't buy" or "Completed finance pre-approval").

### MoEngage Navigation Actions

When a customer taps a push notification, MoEngage handles the deep-link routing. MoEngage supports two types of actions:

- **Navigation Actions** — Route the customer to a specific in-app screen. MoEngage resolves the deep link and passes it through the app's deep link handler, which navigates to the target (car detail, search results, sell flow, etc.).
- **Custom Actions** — Trigger app-specific behaviors beyond simple navigation. These are handled by platform-specific action handlers.

### Ad ID Tracking

MoEngage is configured with `enableAdIdTracking` to capture advertising IDs for cross-platform user identification and ad campaign targeting.

---

## WhatsApp Notification Opt-In System

The WhatsApp opt-in system is a specialized engagement mechanism that prompts logged-in customers to receive order updates and marketing messages via WhatsApp. It is one of the most carefully designed user interaction patterns in the app, with built-in throttling to prevent annoyance.

### Display Rules

The WhatsApp notification prompt is shown as a confirmation dialog (`WhatsappNotificationConfirmationDialog`) that only appears when all conditions are met:

1. **Customer is logged in** — The prompt never shows for anonymous visitors.
2. **Cooldown period** — A minimum number of days must have passed since the prompt was last shown. This value is configured via Firebase Remote Config (`mobile_whatsapp_notification_limit_days`).
3. **Max appearance count** — The prompt has a maximum number of times it can appear for any customer. This is configured via Remote Config (`mobile_whatsapp_notification_appear_count`).
4. **Customer hasn't already opted in** — If the customer previously approved, the prompt doesn't reappear.
5. **Customer hasn't permanently unsubscribed** — Unsubscription is permanent.

The `ShouldShowWhatsappNotificationUseCase` evaluates all five conditions and returns whether to display the dialog. This check uses both local data (last shown date, appear count from the `WhatsappNotificationRepo`) and remote config values.

### Customer Actions

The dialog presents three possible actions:

| Action | What Happens | System Effect |
|--------|-------------|---------------|
| **Approve** | Customer opts in to WhatsApp messages | `ApproveWhatsappNotificationUseCase` called → API notification sent to backend → appear count reset → `notification_whatsapp_open` event fired |
| **Dismiss** | Customer closes without choosing | `WhatsappNotificationDismissUseCase` called → appear count incremented → last shown date updated → `notification_popup_response` event fired |
| **Close** | Customer taps X or taps outside | Same as dismiss |

### WhatsApp Dialog Content

The dialog shows:
- A WhatsApp notification icon
- A customizable title and description text
- A WhatsApp action button
- The Syarah WhatsApp phone number from Remote Config

### Unsubscribe Screen

If a customer wants to stop receiving WhatsApp messages, they access the unsubscribe screen (`NotificationFlow.WhatsappNotificationUnsubscribe`). This screen requires two parameters:
- `uuid` — The customer's device UUID for identification
- `interestId` — The specific notification interest to unsubscribe from

The unsubscribe screen is accessed via deep links (from a link in the WhatsApp messages themselves) and calls `UnsubscribeWhatsappNotificationUseCase`. After unsubscription, the screen shows recommendation cards and search results to retain engagement — rather than just showing a blank confirmation, it keeps the customer browsing.

A `notification_whatsapp_unsubscribe` analytics event is fired upon unsubscription.

---

## New Arrival Notifications

The new arrival system allows customers to get notified when cars matching their preferences become available.

### How It Works

1. The customer defines their interest through search filters (make, model, price range, etc.).
2. The backend monitors new inventory against saved interests.
3. When a matching car is listed, a push notification is sent.
4. Tapping the notification opens the `NotificationFlow.NewArrival` screen.
5. The new arrival screen displays the matching cars with the customer's saved filter criteria applied.

The new arrival screen is accessible via deep links — the deep link mapper (`DeepLinkMapper.kt`) routes arrival notification deep links to this screen with the associated filter data passed through `SharedDataHolder`.

---

## In-App Messaging (MoEngage)

Beyond push notifications, MoEngage powers in-app messages — overlays and banners that appear while the customer is actively using the app. These are configured entirely in the MoEngage dashboard and can be triggered by specific user actions or screen entries.

In-app messages are useful for:
- **Feature announcements** — Highlighting new features when a customer navigates to a relevant screen.
- **Promotional offers** — Showing time-limited deals or discounts.
- **Survey triggers** — Prompting customers to take a Survicate survey after specific actions.
- **Onboarding tips** — Guiding new users through features they haven't explored.

---

## Notification Analytics Events

| Event | When It Fires |
|-------|--------------|
| `notification_popup_shown` | WhatsApp notification dialog displayed |
| `notification_popup_response` | Customer responded to WhatsApp dialog (approved or dismissed) |
| `notification_whatsapp_open` | Customer approved WhatsApp notifications |
| `notification_whatsapp_unsubscribe` | Customer unsubscribed from WhatsApp |

---

## Mobile-Only — No Web Equivalent

The entire notification system is exclusive to the mobile app. The website has no push notification capability, no WhatsApp opt-in system, and no MoEngage integration. On the web:
- Re-engagement relies on email, UTM-tracked ads, and Trackier affiliate links.
- There is no server-side push capability.
- Analytics goes through GTM rather than MoEngage.

---

> **Previous**: [← Account & Authentication](./08-account-and-authentication.md)  
> **Next**: [Firebase Remote Config Reference →](./10-remote-config-reference.md)
