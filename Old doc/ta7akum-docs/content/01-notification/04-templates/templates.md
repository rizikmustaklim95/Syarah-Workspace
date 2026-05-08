# Notification Templates

> **What it is**: **Reusable message templates** for notifications — standardized formats with dynamic variables that get filled in at send time.

---

## What Are Templates?

Instead of writing notification text from scratch every time, templates provide pre-written messages with **placeholders** that get replaced with actual data:

```
Template: "مرحبا {customer_name}، تم تأكيد طلبك #{order_id} 🎉"
              ↓ At send time ↓
Actual:   "مرحبا أحمد، تم تأكيد طلبك #12345 🎉"
```

---

## Template Structure

| Field | Description |
|-------|-------------|
| **Name** | Internal template identifier |
| **Title Template** | Notification headline with variables |
| **Body Template** | Full message text with variables |
| **Variables** | List of dynamic fields (customer_name, order_id, car_name, etc.) |
| **Language** | Arabic / English |
| **Status** | Active / Inactive |

---

## Common Variables

| Variable | Replaced With |
|----------|--------------|
| `{customer_name}` | Customer's name |
| `{order_id}` | Order reference number |
| `{car_name}` | Make + Model + Year |
| `{status}` | Current order status name |
| `{amount}` | Payment amount |
| `{date}` | Relevant date |

---

> **Parent**: [← Notification](../notification.md)
