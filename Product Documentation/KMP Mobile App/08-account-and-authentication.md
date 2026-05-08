# Account, Authentication & Profile

> **What this covers**: Phone-based OTP login, profile management, favorites, order tracking, and the More tab.  
> **Last Verified**: April 2026 (verified against `syarah-kmp` codebase)

---

## Overview

The Syarah mobile app uses a phone-based OTP (one-time password) authentication system. There is no username/password — customers log in using their Saudi mobile phone number and a 6-digit code sent via SMS. The authentication system supports multiple login contexts, adapting its messaging based on why the customer needs to log in.

---

## Authentication Flow

The login flow is triggered whenever the customer attempts a protected action — buying a car, adding a favorite, selling a car, or accessing their account. The flow follows these steps:

### Step 1 — Login Screen

The login screen (`AccountFlow.Login`) displays a phone number input field with a country code prefix (+966 for Saudi Arabia). Above the input, a **contextual banner** adapts its messaging based on the referral that triggered the login.

**Login context banners**:

| Referral | Display Context | When Shown |
|----------|----------------|------------|
| `Account` | "Log in to manage your account" | Customer tapped login from More tab |
| `Finance` | "Log in to apply for financing" | Attempted to start a finance application |
| `Favorite` | "Log in to save your favorites" | Attempted to add a car to favorites |
| `Checkout` / `cash_order` | "Log in to complete your purchase" | Attempted to buy a car with cash |
| `finance_order` | "Log in to apply for financing" | Attempted to finance a car |
| `sell_your_car` | "Log in to sell your car" | Attempted to enter the sell flow |

The login screen accepts two display modes:
- **Full screen** — Standard login page with navigation and header.
- **Bottom sheet** (`wrapContent = true`) — A compact login form that slides up from the bottom, used when the login is triggered from a specific context that shouldn't interrupt the current screen entirely.

### Step 2 — OTP Request

After the customer enters their phone number and taps "Continue," the app sends the number to the backend, which dispatches a 6-digit OTP via SMS.

### Step 3 — OTP Verification Screen

The OTP verification screen (`OtpVerifyScreen`) presents:
- **6-digit input** — Six individual digit boxes with auto-focus. Each box advances the cursor to the next as the customer types.
- **Auto-submit** — When the sixth digit is entered, the verification submits automatically — no "Verify" button needed.
- **Resend OTP** — A "Resend" link with a cooldown timer. The customer must wait for the timer to expire before requesting a new code.

The OTP system uses `OtpScenarioType` to distinguish between different verification contexts:
- `LOGIN` — Standard phone login.
- `EDIT_PHONE` — Verifying a new phone number during profile editing.
- Other scenarios as needed.

### Step 4 — Post-Login Routing

After successful OTP verification, the app determines where to send the customer:

- **New user** → Account is created automatically (silent registration) and the customer is returned to their original action.
- **Existing user** → Session is restored and the customer is returned.

The `returnUrl` parameter in `AccountFlow.Login` can specify a specific destination to navigate to after login:
- Order tracking WebView
- Offline payment WebView
- Car detail or inspection report

If no `returnUrl` is set, the customer returns to whatever screen they were on before the login was triggered.

---

## Account Dashboard

When logged in, the More tab (Tab 5) shows the account section at the top. The account screen (`AccountFlow.Account`) presents:

| Menu Item | Action |
|-----------|--------|
| **Edit Account** | Opens the account editing screen |
| **My Favourites** | Opens the favorites list |
| **Track Order** | Opens the order tracking WebView (URL from Remote Config) |
| **Recently Viewed** | Shows previously viewed cars |
| **Logout** | Ends the session |

### Logout Process

When the customer taps "Logout":
1. The server session is cleared via API.
2. Local favorites are removed from device storage.
3. A `UserLogoutEvent` is dispatched to all analytics platforms.
4. Analytics super properties are updated (user ID cleared).
5. The customer is navigated back to the home screen.
6. Remote Config is re-initialized to refresh language conditions.

---

## Profile Editing

### Edit Name (`EditAccountNameTab`)

- The customer's current name is pre-filled.
- Name format validation ensures proper input.
- Tapping "Save" updates the name via API.

### Edit Phone (`EditAccountPhoneTab`)

Changing the phone number is a multi-step process:
1. The current phone number is displayed.
2. The customer enters their new phone number.
3. An OTP is sent to the **new** number for verification.
4. The OTP verification screen appears with `scenario = EDIT_PHONE`.
5. Upon successful verification, the phone number is updated in the backend.

This two-step verification prevents unauthorized phone number changes and ensures the customer controls the new number.

---

## Favorites

The favorites system allows customers to save cars they're interested in for quick access later.

| User Type | Storage | Sync |
|-----------|---------|------|
| **Guest** | Stored locally on device | No server sync — data exists only on this device |
| **Logged-in** | Synced with server in real-time | Follows the customer across devices and sessions |

**Favorite screen features**:
- **Grid/list view toggle** — Switch between grid (card layout) and list (compact rows).
- **Filter support** — Narrow down saved favorites.
- **Remove** — Tap the heart icon to remove a car from favorites.
- **Tap to view** — Opens the car detail page.

**Favoriting from search** — Car cards in search results and recommendation sections include a heart icon that toggles the favorite status directly, without needing to open the car detail page first.

---

## More Tab (Tab 5) — Full Menu

The More tab serves as the settings and utilities hub.

| Item | Description | Destination |
|------|-------------|-------------|
| **Account section** | Login button (guest) or profile summary (logged in) | Login screen / Account dashboard |
| **Language** | Arabic ↔ English toggle | Instant UI re-render |
| **Sell / Trade** | Quick access to sell your car | Sell flow landing page |
| **Contact Us** | Phone and WhatsApp support | Contact bottom sheet |
| **FAQ** | Frequently asked questions | FAQ screen (API content) |
| **Reviews** | Customer testimonials | Reviews screen (API content) |
| **Terms & Conditions** | Legal terms | WebView |
| **Privacy Policy** | Privacy documentation | WebView |
| **App Version** | Current app version display | — (info only) |

**Contact Us** — The contact options show different phone numbers depending on context:
- **General support** number from Remote Config
- **New cars** dedicated number
- **Used cars** dedicated number
- **WhatsApp** link for chat-based support

---

## Authentication Gates

These actions require the customer to be logged in. If they are not, the login screen appears automatically with the appropriate referral context.

| Protected Action | Login Referral |
|-----------------|---------------|
| Add to Favorites | `favorite` |
| Buy / Cash Checkout | `cash_order` |
| Buy / Finance Checkout | `finance_order` |
| Sell Your Car | `sell_your_car` |
| View Account | `Account` (direct) |
| Track Order | `Account` (direct) |

After logging in, the customer is returned directly to the action they originally attempted — there is no friction in the flow.

---

> **Previous**: [← Sell Your Car](./07-sell-your-car.md)  
> **Next**: [Notifications, WhatsApp & Engagement →](./09-notifications-and-engagement.md)
