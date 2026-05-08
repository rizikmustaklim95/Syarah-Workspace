# Finance Remaining Payment

> **URL**: `/finance-remaining-payment`  
> **What the customer sees**: A **payment page for outstanding balances** on finance orders.

---

## When This Is Used

After a finance order is approved and deposit paid, customers may need to pay:
- **Remaining down payment** — if the deposit was partial
- **Administrative fees** — processing, documentation
- **Add-on services** — warranty, insurance, registration

---

## Payment Options

Same payment methods as regular checkout:
- Credit/Debit card (Moyasar)
- SADDAD
- Tamara BNPL (for remaining amounts)

---

## Flow

```
Customer receives "Complete your payment" notification
    │ (SMS, WhatsApp, or email with link)
    ▼
Opens remaining payment page
    │ Shows: amount due, breakdown, car details
    ▼
Selects payment method → Pays → Confirmation
```

---

> **Parent**: [← Finance Purchase](./finance-funnel-overview.md)
