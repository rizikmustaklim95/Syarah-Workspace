# SADDAD Setting

> **What it is**: Configure the **SADDAD payment gateway** — Saudi Arabia's national bill payment system used for collecting deposits and full payments.

---

## What is SADDAD?

SADDAD (سداد) is Saudi Arabia's electronic bill payment system. When a customer places an order, Syarah generates a SADDAD bill number that the customer can pay through their bank's online/mobile banking.

---

## Configuration

| Setting | Description |
|---------|-------------|
| **Biller ID** | Syarah's SADDAD biller identifier |
| **Expiry Period** | How long the SADDAD bill remains valid (hours/days) |
| **Minimum Amount** | Minimum payment accepted via SADDAD |
| **Maximum Amount** | Maximum single SADDAD transaction |
| **Auto-Confirmation** | Whether payments are auto-confirmed or need manual verification |
| **Notification** | Alert settings when a SADDAD payment is received |

---

## How It Works in the Order Flow

```
Customer chooses SADDAD → System generates bill number
    │
    ▼
Customer pays via their bank → SADDAD notifies Syarah
    │
    ▼
System auto-confirms payment → Order advances to next status
    │
    └── If bill expires → Order stays pending, needs follow-up
```

---

> **Parent**: [← Settings](../settings.md)
