# Order Confirmation (Post-Checkout)

> **URL**: `/checkout/pay-success`  
> **What the customer sees**: **"Your car is reserved!"** confirmation page with next steps.

---

## Confirmation Page Content

| Element | Description |
|---------|-------------|
| **Success Icon** | Green checkmark animation |
| **Order Number** | Unique reference number |
| **Car Summary** | Photo + Make/Model/Year of the purchased car |
| **Payment Summary** | Amount paid (deposit), remaining balance |
| **Next Steps** | What happens next in the delivery process |
| **Timeline** | Expected delivery date |
| **Contact Info** | Assigned agent details (or "agent will contact you shortly") |

---

## What Triggers Behind the Scenes

When payment succeeds, the system simultaneously:

1. **Creates order** in Online Cars Admin → All Orders
2. **Auto-assigns agent** via Auto-Assign rules
3. **Sends SMS** to customer with order confirmation
4. **Sends WhatsApp** with order details
5. **Sends email** if customer has email on file
6. **Removes car** from search results (reserved)
7. **Fires analytics** — purchase conversion event
8. **Syncs to ERPNext** — creates purchase invoice with payment_status (Paid/Not Paid)

---

## Analytics Events

| Stage | GA4 | Mixpanel | Properties |
|-------|-----|---------|------------|
| Success page load | `purchase` | `cash_order_submit` | payment_status: "Success", response_code, order_id |
| Failed page load | `purchase_failed` | `cash_order_submit` | payment_status: "Fail", response_code |

> `payment_status` and `response_code` come from the backend API response (`OrderPostTransformer`), not from the frontend. The primary source of truth is MySQL + ERPNext.

---

## Failed Payment Page

**URL**: `/checkout/pay-failed`

| Element | Description |
|---------|-------------|
| **Error Message** | What went wrong (card declined, timeout, etc.) |
| **Retry Button** | Try the same payment method again |
| **Alternative Methods** | Switch to a different payment method |
| **Support Contact** | Phone/WhatsApp for manual assistance |

---

> **Parent**: [← Cash Purchase](./cash-funnel-overview.md)
