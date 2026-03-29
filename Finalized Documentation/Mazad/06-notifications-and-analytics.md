# Mazad — Notifications & Analytics

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Notification Strategy

Mazad uses **WhatsApp** as its sole outbound notification channel. No SMS, email, or in-app push notifications are used for user communication — only WhatsApp via Infobip templates.

---

## WhatsApp Notification Templates

8 WhatsApp notification templates cover the entire auction lifecycle:

| # | Notification | When It's Sent | Key Info Included |
|---|-------------|---------------|-------------------|
| 1 | **User Signup** | After successful OTP verification | User phone number |
| 2 | **Deposit Confirmed** | Deposit payment confirmed (CC or Sadad) | User phone, deposit amount |
| 3 | **Auction Started** | Auction goes live | Auction title, start time |
| 4 | **1-Day Reminder (Start)** | 1 day before auction begins | Auction title, start date |
| 5 | **Closing Reminder** | 1 day before auction ends | Auction title, end date |
| 6 | **Outbid Alert** | User is outbid by another bidder | Car title, new bid amount, link to auction |
| 7 | **Auction Extended** | Soft-close triggered (auction time extended) | New end time |
| 8 | **You Won!** | Admin selects user as auction winner | Car title, winning bid amount |

### Template Details
- All templates are in **Arabic** by default
- Some templates include **car images** in the WhatsApp header
- Templates are sent via Syarah Notifications Service → Infobip
- Dynamic placeholders (user name, car title, amounts) are injected per message

---

## Notification Recipients

| Notification | Who Receives It |
|-------------|----------------|
| **Signup & Deposit** | Individual user who signed up / paid |
| **Auction Started** | All registered users with WhatsApp notifications enabled |
| **1-Day Reminders** | All opted-in users (start) / Users with bids or favorites in that auction (closing) |
| **Outbid Alert** | Only the specific user who was outbid |
| **Auction Extended** | Broadcast to relevant auction watchers |
| **You Won** | Only the winning user |

---

## Scheduled Notification Jobs

| Schedule | What It Sends |
|----------|--------------|
| **Daily at 10:00 AM** | 1-day reminder before auctions starting tomorrow |
| **Daily at 10:00 AM** | 1-day reminder before auctions closing tomorrow |
| **On demand** | Notifications for auctions that started today |

---

## Notification Opt-Out

| Setting | Default | Effect When Disabled |
|---------|---------|---------------------|
| **WhatsApp notifications** | On | No WhatsApp templates sent (signup, outbid, reminders, etc.) |
| **Push notifications** | On | No browser push notifications |

Users control these toggles in their profile settings.

---

## Real-Time In-App Events

In addition to WhatsApp, the system uses **WebSocket events** for instant in-app updates:

| Event | What Triggers It | What Users See |
|-------|-----------------|---------------|
| **Bid Update** | New bid placed on a car | Updated current bid, bid count on the car card/detail page |
| **User Data Update** | Deposit status change | Updated deposit status in profile |
| **Auction Extended** | Soft-close triggered | Updated countdown timer |
| **Auction Status Change** | Auction starts/ends | Updated status badge |

> **Note**: There is a "Winner Selected" event that currently exists but is disabled to prevent event overload.

---

## Analytics: Microsoft Clarity

Mazad uses **Microsoft Clarity** for analytics — not Mixpanel or Google Analytics.

### What Clarity Tracks

| Feature | Description |
|---------|-------------|
| **Session recordings** | Full user session replay — see exactly what users did |
| **Heatmaps** | Click and scroll heatmaps showing engagement patterns |
| **Dead clicks** | Clicks on non-interactive elements (UX issues) |
| **Rage clicks** | Repeated frustration clicks (usability problems) |
| **JavaScript errors** | Frontend error tracking |

### Custom Events Tracked

| Event | Trigger | Properties |
|-------|---------|-----------|
| **Payment Response** | Credit card payment callback | Payment gateway (Moyasar/Checkout.com), amount, status (success/fail), failure reason |

### Page View Tracking
- Automatic page view tracking on every route change
- Tracks user navigation patterns through the auction flow
