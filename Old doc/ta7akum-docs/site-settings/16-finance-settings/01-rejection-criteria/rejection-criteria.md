# Rejection Criteria

> **What it is**: Configure **customer-facing messaging for finance rejections** — what the customer sees when their finance application is declined.

---

## What Gets Configured

| Setting | Description |
|---------|-------------|
| **Rejection Reason Code** | Internal reason from the bank |
| **Customer Message (AR)** | Arabic text shown to the customer |
| **Customer Message (EN)** | English text shown to the customer |
| **Alternative Actions** | What options to offer (try another bank, switch to cash, contact us) |
| **Display Format** | How the rejection is presented (message, pop-up, email) |

---

## Why Customize Rejection Messages?

Bank rejection reasons are often technical and unfriendly. This configuration maps them to **customer-friendly messages**:

| Bank Reason (Technical) | Customer Message (Friendly) |
|------------------------|---------------------------|
| `INCOME_BELOW_THRESHOLD` | "Based on current criteria, we're unable to offer financing for this amount. Try a lower-priced car or increase your down payment." |
| `SIMAH_SCORE_LOW` | "We're unable to process your application at this time. Please contact us for alternative options." |
| `CAR_AGE_EXCEEDED` | "This car isn't eligible for bank financing due to its age. Consider our cash purchase option." |

---

> **Parent**: [← Finance Settings](../finance-settings.md)
