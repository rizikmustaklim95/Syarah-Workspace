# Post-Purchase Experience

> **What the customer sees after buying**: Order tracking, document management, scheduling, warranty, and returns.

---

## Order Tracking

**URL**: `/tracking`

Customers see a real-time step-by-step timeline of their order:

### Cash Order Steps
```
1. ✅ Order Placed — Deposit paid, car reserved
2. ⏳ Payment Completion — Pay remaining balance
3. ⏳ Document Collection — Upload ID, address proof
4. ⏳ Moaqib Registration — Government registration in progress
5. ⏳ Preparation — Car being prepared for delivery
6. ⏳ Quality Check — Final inspection before handover
7. ⏳ Delivery Scheduled — Delivery date confirmed
8. ⏳ Delivered — Car delivered to your door
```

### Finance Order Steps
```
1. ✅ Application Submitted — Finance request sent to bank
2. ⏳ Bank Review — Bank processing application
3. ⏳ Approved / Rejected — Bank decision
4. ⏳ Contract Signing — Sign finance agreement
5. ⏳ Document Collection — Upload required documents
6. ⏳ Registration — Government registration
7. ⏳ Delivery — Car delivery
```

Each step can be expanded to show: status description, date/time, documents, and any action required from the customer.

### Referral Widget

The order tracking page includes a **referral program widget** for customers who have completed a purchase:

- Displays the customer's unique referral code
- One-tap sharing via WhatsApp, SMS, or link copy
- Shows how many referrals have been made and rewards earned
- Both the referrer and the new buyer receive a **SAR cash reward** (configurable per order type in Ta7akum)

> The referral widget visibility is controlled by the `referral_program` site setting in Ta7akum. See [Account & Authentication → Referral Program](./08-account-and-authentication.md#referral-program) for full details.

---

## Document Uploads

Customers can upload documents directly from the tracking page:
- National ID / Iqama
- Address proof
- Income certificate (finance orders)
- Wakalat authorization

---

## Scheduling

**URL**: `/schedule`

| Type | Purpose |
|------|---------|
| Delivery | Choose delivery date and time slot |
| Pickup | Schedule branch pickup appointment |
| Inspection | Book car inspection at a Syarah branch |

Flow: Select type → Choose date (calendar) → Choose time slot → Confirm → SMS/WhatsApp confirmation sent.

---

## Dhamen Extended Warranty

> [!WARNING]
> **Dhamen is currently not displayed on the frontend.** The feature exists in the codebase but is not visible to customers.

Dhamen (ضامن) is Syarah's extended warranty program available during or after purchase:

| Tier | Coverage |
|------|----------|
| **Basic** | Powertrain only |
| **Standard** | Major components |
| **Premium** | Comprehensive |

~~Presented as an upsell on the car detail page and during checkout. Coverage is activated after delivery.~~ *(not shown)*

---

## Return Requests

Customers can request a return directly from the tracking page:

```
Click "Return" on tracking page
    ▼
Select return reason + add notes
    ▼
Upload photos (odometer + car condition)
    ▼
Photos uploaded to secure cloud storage
    ▼
Submit return request → Admin notified
```

Return data sent: order ID, order type (cash/finance), customer city, return reason, notes, odometer photos, and condition photos.

---

## Analytics Events

| Stage | Mixpanel Event |
|-------|---------------|
| Document upload | `order_document_upload` |
| Document download | `order_document_download` |
| Return button click | `return_button_click` |
| Return form start | `return_request_form_start` |
| Return submitted | `return_request_submit` |
| Edit appointment | `edit_appointment` |
| Book appointment | `tracking_book_appointment_click` |

---

## Admin Connections

| Admin Setting | Tracking Effect |
|--------------|----------------|
| Cash/Finance Orders | Status transitions reflected in timeline |
| SLA Management | Expected completion times per step |
| Automated Messaging | Notifications at each status change |
| VAS Configuration | Warranty tiers, pricing, eligibility |

> **Parent**: [← Finance Purchase](./05-finance-purchase-journey.md)
