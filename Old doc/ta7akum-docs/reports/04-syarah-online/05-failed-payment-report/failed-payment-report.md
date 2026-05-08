# Failed Payment Report

> **What it is**: Track **payment attempts that failed** — declined cards, bounced transfers, expired payment links, and BNPL rejections.

---

## Types of Payment Failures

| Type | Description |
|------|-------------|
| **Card Declined** | Credit/debit card rejected by the payment gateway |
| **Insufficient Funds** | Customer's account doesn't have enough money |
| **SADDAD Expired** | Customer didn't pay the SADDAD bill before deadline |
| **Transfer Not Received** | Bank transfer claimed but not found in Syarah's account |
| **BNPL Rejected** | Tamara/Tabby/Amwal rejected the application |
| **Timeout** | Payment session expired before completion |
| **3DS Failed** | 3D Secure authentication failed (card verification) |

---

## Report Data

| Field | Description |
|-------|-------------|
| **Order ID** | Affected order |
| **Customer** | Who attempted payment |
| **Amount** | How much was being charged |
| **Payment Method** | Card, SADDAD, transfer, BNPL |
| **Failure Reason** | Specific error/reason code |
| **Attempt Date** | When the failure occurred |
| **Retry Status** | Did the customer try again? Did it succeed? |

---

## Business Value

| Action | Triggered By |
|--------|-------------|
| **Contact customer** | Failed payment on an order in progress |
| **Switch payment method** | Suggest SADDAD if card keeps failing |
| **Extend deadline** | If SADDAD expired but customer still wants to buy |
| **Pattern detection** | Are certain payment providers failing more often? |

---

> **Parent**: [← Syarah Online](../syarah-online.md)
