# Account & Authentication

> **What the customer sees**: Login, signup, profile management, favorites, and the referral program.

---

## OTP-Based Authentication

**URLs**: `/user/signup`, `/user/login`

Syarah uses **passwordless authentication** via one-time passcode:

```
Customer clicks "Login" or any auth-required action
    ▼
Auth popup appears (or full page)
    │  Enter phone number (05XXXXXXXX)
    ▼
6-digit OTP sent via SMS
    ▼
Enter OTP → Verified
    ├── Existing user → Logged in, returned to previous page
    └── New user → Account created automatically
```

### Key Design Decisions

| Decision | Why |
|----------|-----|
| No passwords | Reduces friction — critical for car purchase conversion |
| Popup vs. full page | Popup for quick actions, full page for direct signup |
| Return URL | After login, customer returns to where they were |
| Consent modal | Terms & conditions + privacy policy agreement when required |

---

## User Dashboard

**URL**: `/user/*` (requires authentication)

| Section | Description |
|---------|-------------|
| **My Orders** | Past and current orders with tracking links |
| **Wishlist** | Saved/favorited car listings (heart icon) |
| **Saved Searches** | Bookmarked search filters for quick access |
| **Profile** | Edit name, phone, email, national ID |
| **Reviews** | Submitted customer reviews |

> [!NOTE]
> **There is no notification history page** on the website. Customers receive notifications via SMS, WhatsApp, and email but cannot view past notifications within the site.

---

## Referral Program

**URLs**: `/referral`, `/referral-list`

> [!IMPORTANT]
> The referral program is **only available to customers who have completed a purchase**. Both the referrer and the new buyer receive a **cash reward (SAR)**, not credits or gifts.

```
Existing customer (who already bought a car) gets a unique referral code
    ▼
Shares code with friends (link, SMS, WhatsApp)
    ▼
Friend uses code during checkout
    ▼
Friend completes purchase
    ▼
Both referrer and buyer receive SAR cash reward
```

### Reward Configuration (from Ta7akum)

Rewards are set separately per order type:

| Order Type | Configurable Options |
|-----------|---------------------|
| **Cash** | All cash orders, or separate new vs. used amounts |
| **Finance** | All finance orders, or separate new vs. used amounts |

Each order type has:
- **Status toggle** — rewards can be enabled/disabled per type
- **Buyer amount** — SAR reward for the new buyer
- **Referrer amount** — SAR reward for the person who referred

### Reward Processing
- Referral code captured from URL on initial visit and stored locally
- Applied automatically at checkout if present
- Reward claim is automatically created when the purchase completes
- Operations team reviews submitted documents (bank details, ID) before approving payout
- Referral dashboard shows sent codes and earned rewards

---

## Analytics Events

| Action | Mixpanel Event |
|--------|---------------|
| User login | `user_login` |
| User signup | `user_signup` |
| User logout | `user_logout` |

---

## Admin Connections

| Admin Setting | Account Effect |
|--------------|---------------|
| Customers | User records and account blocking |
| Terms and Conditions | Legal text in consent modal |
| Signup/Login Banner | Banner displayed on auth pages |
| Referral Codes | Code types, reward amounts, rules |
| Referral Codes Usage Report | Tracking referral performance |

> **Parent**: [← Sell & Trade](./07-sell-and-trade-in.md)
