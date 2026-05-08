# Referral System

> **URLs**: `/referral`, `/referral-list`  
> **What the customer sees**: A **refer-a-friend program** — share a code, earn rewards when friends buy.

---

## How It Works

```
Logged-in customer gets a unique referral code
    │
    ▼
Shares code with friends (link, SMS, WhatsApp)
    │
    ▼
Friend uses code during checkout
    │
    ▼
Friend completes purchase
    │
    ▼
Referrer earns reward (cashback, credit, or gift)
```

---

## Frontend Implementation

- `useSetReferral` hook — captures referral code from URL hash/query on app load
- Referral code stored in local storage so it persists through browsing
- Applied automatically at checkout if present
- `/referral` — main landing page explaining the program
- `/referral-list` — logged-in user's referral dashboard showing sent codes and earned rewards

---

## Admin Connection

| Admin Setting | Referral Effect |
|--------------|----------------|
| Online Cars Admin → Referral Codes | → Code types, reward amounts, rules |
| Reports → Syarah Online → Referral Codes Usage | → Tracking referral performance |

---

> **Parent**: [← Account](../README.md)
