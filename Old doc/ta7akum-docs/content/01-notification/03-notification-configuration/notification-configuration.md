# Notification Configuration

> **What it is**: The **rule engine for notifications** — define when, to whom, and what notifications are sent. Supports 3 types: Triggered, Scheduled Reminders, and Manual Push.

---

## Three Notification Types

### 1. Trigger Notifications
**Fired automatically** when a specific event happens in the system.

| Example Event | Notification Sent |
|---------------|------------------|
| Order status changes to "Deposit Paid" | "Your deposit has been received!" |
| Car price drops | "A car on your wishlist got cheaper!" |
| Finance application approved | "Great news! Your financing was approved" |

### 2. Reminder Notifications
**Scheduled to send at specific times** — usually to re-engage users.

| Example | When |
|---------|------|
| "Complete your order" | 24 hours after deposit with no further action |
| "New cars this week" | Every Monday at 9 AM |
| "Your finance application is waiting" | 3 days after starting but not completing |

Reminders have additional configuration for **repeat intervals** and **maximum repeat count**.

### 3. Push Notifications (Manual)
**Sent on-demand by the marketing or operations team** — one-time blasts to specific audiences.

| Example | Target |
|---------|--------|
| "Ramadan sale — 20% off!" | All app users |
| "New BMW inventory in Jeddah" | Jeddah users who browsed BMW |
| "Order update bulletin" | Specific user group |

---

## Configuration Fields

| Field | Description |
|-------|-------------|
| **Title** | Notification headline |
| **Body** | Message content |
| **Type** | Trigger / Reminder / Push |
| **Template** | Which message template to use |
| **Target Group** | Which user group receives it |
| **Status** | Active / Inactive |
| **Deep Link** | Where the notification takes the user in the app (car page, order page, etc.) |

---

## How It Works

```
Admin creates notification configuration
    │
    ├── Type = Trigger → Waits for event to fire
    ├── Type = Reminder → Scheduled by cron job
    └── Type = Push → Sent immediately (or scheduled)
    │
    ▼
System sends via FCM (Firebase Cloud Messaging)
    │
    ▼
Delivery logged in Notification History
```

---

> **Parent**: [← Notification](../notification.md)
