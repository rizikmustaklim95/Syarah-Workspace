# Account & Authentication

> **Phone-based OTP login**, profile management, favorites, order tracking, and session management.

---

## Authentication Flow

```
User tries protected action (Buy, Favorite, Sell)
    ↓
Login Screen (contextual banner based on referral)
    ↓
Enter Saudi mobile phone number
    ↓
Request OTP (6-digit code)
    ↓
OTP Verification Screen
    ├── New user → Account created automatically
    └── Existing user → Session restored
    ↓
Return to previous action
```

### Login Context Banners

The login screen adapts its messaging based on where the user came from:

| Referral | Context |
|----------|---------|
| Account | Tapped "Login" from More tab |
| Finance | Trying to apply for financing |
| Favorite | Trying to add a favorite |
| Checkout | Trying to purchase a car |
| SellCar | Trying to sell their car |

### OTP Verification
- 6-digit input with auto-focus
- Resend OTP with cooldown timer
- Auto-submit when all 6 digits entered
- Works for login, phone edit, and account verification

### Post-Login Routing
After login, the app can deep-link to:
- Order tracking WebView
- Offline payment WebView
- Car detail / inspection report

---

## Account Menu (Logged-In)

| Item | Destination |
|------|------------|
| Edit Account | Edit name and phone |
| My Favourites | View saved cars |
| Track Order | In-App WebView (URL from Remote Config) |
| Recently Viewed | Cars the user has viewed |
| Logout | Clears session + favorites |

### Logout Process
1. Server session cleared
2. Local favorites cleared
3. `UserLogoutEvent` dispatched (analytics)
4. Navigate to home screen

---

## Profile Editing

### Edit Name
- Current name pre-filled
- Format validation
- Save via API update

### Edit Phone
- Shows current phone number
- Enter new number
- **OTP verification required** for the new number

---

## Favorites

| User Type | Storage | Sync |
|-----------|---------|------|
| Guest | Local device only | No sync |
| Logged-in | Server-synced | Real-time via API |

Features: grid/list view, filter support, remove by tapping/swiping, tap to view detail.

---

## More Tab (5th Tab)

| Item | Description |
|------|------------|
| Account | Login/profile management |
| Language | Arabic ↔ English toggle |
| Contact Us | WhatsApp + phone (different numbers for new/used cars) |
| FAQ | Frequently asked questions |
| Reviews | Customer reviews |
| Terms & Conditions | Legal content |
| App Version | Current version number |

---

## Authentication Gates

These actions require login and will show the login dialog:

| Action | Login Referral |
|--------|---------------|
| Add to Favorites | `favorite` |
| Buy / Checkout | `cash_order` or `finance_order` |
| Sell Your Car | `sell_your_car` |
| View Account | `direct_account` |
| Track Order | `direct_account` |

> **Parent**: [← Sell Your Car](./06-sell-your-car.md)
