# Post-Purchase Experience

> **What the customer experiences**: Everything that happens after a successful payment — order tracking, delivery scheduling, return requests, remaining payments, referral rewards, and order management.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Journey Overview

After a customer successfully pays the deposit (cash, finance, or BNPL), the experience shifts from a sales funnel to an operational fulfillment flow. The post-purchase experience consists of several interconnected features:

```
Payment Success
    ▼
Order Tracking Dashboard (live status updates)
    ├── Step Details (per-status deep-dive)
    ├── Remaining Payment (if deposit only)
    ├── Delivery Scheduling
    ├── Document Upload (finance orders)
    └── Return Request (if within guarantee period)
```

---

## Payment Success Page

**URL**: `/payedsuccess` (cash), webview-supported

This is the first page the customer sees after a successful payment. It serves as both a confirmation receipt and a navigation bridge to the tracking experience.

### What the Customer Sees
- **Confirmation Message** — "Your order has been confirmed" with the order number prominently displayed.
- **Car Summary** — The car title, photo, and amount paid.
- **Next Steps** — An explanation of what happens next (agent contact, delivery scheduling, etc.).
- **Track Order Button** — Links to `/tracking-checkout-details/:orderId`, the order tracking dashboard.

### What Happens in the Background
- The `checkout` conversion event fires for GA4 and Mixpanel attribution.
- The order status is updated in the backend to "Paid."
- An agent is auto-assigned based on Ta7akum's "Auto-Assign Agents" configuration.
- ERPNext receives the order data for financial processing.
- The customer receives an SMS and email confirmation.

This page is webview-supported, meaning it renders correctly inside the mobile app with appropriate native-style layout.

---

## Order Tracking

### Tracking Landing Page

**URL**: `/tracking-checkout-details` (no order ID — lists all orders)

When a customer navigates to the tracking page without specifying an order, they see a list of all their orders. Each order card shows:
- Car title and thumbnail photo.
- Current status (e.g., "Waiting for Agent," "In Transit," "Delivered").
- Order date and amount.

The system checks whether each order is a cash order or finance order and routes accordingly:
- **Cash orders** → `/tracking-checkout-details/:orderId`
- **Finance orders** → `/tracking-finance-details/:orderId`

### Cash Order Tracking

**URL**: `/tracking-checkout-details/:orderId`

The main order tracking page for cash purchases. It shows a vertical timeline of order milestones:

| Status | What It Means | Customer Action |
|--------|--------------|----------------|
| **Order Placed** | Payment received, order created in the system | None — automatic |
| **Agent Assigned** | A sales agent is now handling this order | None — automatic |
| **Agent Contacted** | The agent has reached out to the customer | Respond to agent |
| **Documents Reviewed** | Ownership transfer documents are being processed | Upload any requested documents |
| **Remaining Payment** | The full price minus deposit is due before delivery | Pay the remaining balance |
| **Delivery Scheduled** | Delivery date and time have been confirmed | Confirm delivery slot |
| **In Transit** | The car is being transported to the customer's city | Track delivery progress |
| **Delivered** | The car has been delivered | Accept delivery |
| **Completed** | Order is fully closed | — |

Each status on the timeline is clickable and expands to show:
- Timestamp when the status was reached.
- Any notes from the sales agent.
- Action items for the customer (if any).
- Uploaded documents or required uploads.

### Step Details Page

**URL**: `/tracking-checkout-details/:orderId/:stepNum`

A detailed view of a specific step in the order timeline. This page shows expanded information about what happened at that step, any documents exchanged, and any pending actions.

### View All Offered Documents

**URL**: `/tracking-checkout-details/view-all-offered-doc/:orderId`

A centralized page showing all documents related to the order — purchase agreement, ownership transfer forms, insurance documents, and any photos taken during delivery inspection. Each document can be downloaded or viewed inline.

### Finance Order Tracking

**URL**: `/tracking-finance-details/:orderId`

Similar to cash order tracking but with additional finance-specific steps:
- **Finance Application** status (submitted, under review, approved, rejected).
- **Bank Approval** status.
- **Contract Signing** step.
- Finance orders have their own timeline milestones separate from cash orders.

### Finance Step Details

**URL**: `/tracking-finance-details/:orderId/:stepNum`

Detailed view of a specific step in the finance order timeline.

---

## Delivery Scheduling

**URL**: `/schedule/:id`

Once an order reaches the "Ready for Delivery" status, the customer is invited to schedule a delivery appointment. The scheduling page shows:

- **Available Dates** — Calendar view showing the next available delivery slots.
- **Available Time Windows** — Morning, afternoon, or evening slots per date.
- **Delivery Address** — Confirms or allows editing of the delivery location.
- **Special Instructions** — Optional field for delivery notes.

If a technical error occurs during scheduling (e.g., no available slots or server error), the `TechnicalError` component displays a clear error message with retry option.

---

## Remaining Payment

**URL**: `/remaining-payment/:id`

After paying the initial deposit, the customer needs to pay the remaining balance before delivery. The remaining payment page (powered by the `RemainingPaymentComponent` MiniApp) provides:

### Payment Flow

1. **Balance Display** — Shows the total car price, deposit already paid, and remaining amount due.
2. **Payment Method Selection** — Same payment methods as initial checkout (card, SADDAD, Virtual IBAN).
3. **Payment Processing** — Uses the same payment infrastructure with the same A/B testing flags.
4. **Confirmation** — On success, redirects to the order tracking page:
   - Cash orders: `/tracking-checkout-details/:id`
   - Finance orders: `/tracking-finance-details/:id`

---

## Return Process

Syarah offers a return guarantee for used cars (typically 10 days). The return process is handled through a structured wizard.

### Return Wizard

**URL**: `/tracking-return/:orderId` and related sub-routes

The `TrackingReturnWizard` component guides the customer through the return process with a context provider (`TrackingReturnWizardContext`) managing the multi-step state.

### Return Steps

| Step | What Happens |
|------|-------------|
| **Initiate Return** | Customer selects the order and chooses "Return Car." |
| **Return Reason** | Customer selects why they're returning (didn't like it, found issues, changed mind, etc.). |
| **Return Details** | Additional information about the return — car condition, any accessories to return. |
| **Pickup Scheduling** | Schedule when Syarah should pick up the car. |
| **Return Confirmed** | Confirmation that the return request has been submitted. |

### Finance Return

**URL**: `/tracking-finance-return/:orderId`

Finance orders have a separate return flow because the financial agreement with the bank needs to be unwound. The `TrackingFinanceReturn` components handle the additional steps:
- Communication with the finance provider.
- Refund calculation (may differ from cash returns due to finance charges).
- Contract cancellation documentation.

### Return Thank You

After a successful return submission, the customer sees a Thank You page with:
- Confirmation of the return request.
- Expected processing timeline.
- A link back to the order tracking page (`/tracking-checkout-details/:orderId` or `/tracking-finance-details/:orderId`).

---

## Referral Program

**URL**: `/referral`, `/referral/:orderId`

After a successful purchase, the customer is invited to refer friends to Syarah.

### How It Works

1. **Referral Page** — Shows the customer's unique referral code and sharing options.
2. **Sharing** — The customer can share via WhatsApp, SMS, email, or copy the link.
3. **Tracking** — The referral page linked to a specific order (`/referral/:orderId`) shows:
   - How many friends have been referred.
   - Status of each referral (clicked link, signed up, purchased).
   - Reward status (pending, credited).
4. **Navigation from Order** — The referral page includes a back link to the order tracking page (`/tracking-checkout-details/:orderId`).

---

## Car History After Purchase

**URL**: `/car-history/:id`

A page showing the complete history of the purchased car, including:
- Inspection report at time of purchase.
- Any service records.
- Warranty information.
- Previous ownership transfers (from Mojaz data).

---

## Webview Post-Purchase Pages

Several post-purchase pages are designed to work inside the Syarah mobile app:

| Page | Webview Support | Notes |
|------|:-:|-------|
| Payment Success (`/payedsuccess`) | ✓ | Most common in-app transition |
| Payment Failed (`/payedfailed`) | ✓ | In-app error handling |
| Order Tracking | ✓ | Full tracking experience in-app |
| Remaining Payment | ✓ | In-app payment for remaining balance |
| Delivery Scheduling | ✓ | In-app delivery slot picker |

---

## Analytics Events — Post-Purchase

| Action | Mixpanel Event | Volume | Properties |
|--------|---------------|--------|------------|
| View order tracking | `tracking_page_view` | — | order_id, order_status |
| Schedule delivery | `delivery_scheduled` | — | order_id, date, time_slot |
| Complete remaining payment | `remaining_payment_success` | — | order_id, amount, method |
| Initiate return | `return_initiated` | — | order_id, reason |
| Share referral | `referral_shared` | — | order_id, share_method |
| View referral page | `referral_page_view` | — | order_id |

---

## Admin Connections

| Admin Setting | Post-Purchase Effect |
|--------------|---------------------|
| **Auto-Assign Agents** | Which agent handles the order after payment |
| **Service Configurations** | Return window days, delivery SLA, working hours |
| **Delivery Configuration** | Available delivery slots, cities, scheduling rules |
| **VAS Configuration** | Extended warranty upsell during tracking |
| **SMS/Notification Templates** | Status change notification messages |
| **Order Status Workflow** | Defines the order status progression and allowed transitions |

---

> **Previous**: [← BNPL Providers](./06-bnpl-providers.md)  
> **Next**: [Sell Your Car & Price Offer →](./08-sell-your-car.md)
