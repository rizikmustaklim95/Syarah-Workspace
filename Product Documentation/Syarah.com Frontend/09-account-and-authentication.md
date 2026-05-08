# Account, Authentication & User Pages

> **What the customer experiences**: Logging in, creating an account, managing personal information, saving favorites, viewing recently browsed cars, and accessing saved searches.  
> **Last Verified**: April 2026 (verified against codebase)

---

## Authentication System

Syarah uses a phone-number-based authentication system — there are no passwords. Customers authenticate using their Saudi mobile phone number and a one-time SMS code (OTP). This model is standard in Saudi Arabia and removes friction around forgotten passwords.

### How Login/Signup Works

The authentication system is built as a shared MiniApp (`_MiniApps/auth`) that is used consistently across the entire platform — during checkout, sell-your-car flow, account pages, and any protected action.

#### Step 1: Phone Number Entry

**URL**: `/user/signup/*` or `/user/login/*`

The authentication form (`AuthFormV2`) is simple and focused:
- A single input field for the phone number (Saudi format: 05XXXXXXXX).
- A `InputPhoneNumber` component with proper formatting, validation, and country code handling.
- The "Start Now" button is disabled until the phone number is at least 10 digits.
- Below the button, a legal disclaimer states: "By creating an account, you agree to the Terms & Conditions and Privacy Policy." Both are clickable links.

There is no visual distinction between "Log In" and "Sign Up" — the system handles both scenarios automatically. If the phone number belongs to an existing account, the customer is logged in. If the phone number is new, an account is created.

#### Step 2: OTP Verification

After entering their phone number and clicking "Start Now," an SMS with a 6-digit code is sent to the provided number. The customer enters the code:
- **Code verified, existing account** → Customer is logged in immediately.
- **Code verified, new phone** → Account is created, customer is logged in.
- **Wrong code** → Error message appears with option to retry or resend.

The OTP component (`_MiniApps/auth/ui/OTP`) is reused across the platform wherever verification is needed (checkout, sell-your-car, etc.), always with a `source` parameter identifying the context (e.g., `"cash_order_verify"`, `"sell_trade"`).

### Authentication Context

The `AuthContext` is a platform-wide provider that manages the customer's authentication state. Every page in the application has access to:
- `isLoggedIn` — Whether the customer is currently authenticated.
- `user` — The customer's profile data (name, phone, city).
- `logout()` — Signs out the customer and clears session data.
- `isAuthInitialized()` — Whether the auth system has finished loading (important for SSR and initial render).

### Authentication Popup

For actions that require authentication but shouldn't navigate away from the current page, a bottom-sheet popup (`AuthPopupV2`) slides up with the phone number form and OTP flow. This is used for:
- Adding a car to favorites.
- Starting a sell-your-car flow.
- Accessing the account page from the menu.

The popup approach means the customer never loses their place on the page.

### Return-After-Login

When a customer tries to access a protected page while not logged in, the system redirects to the signup/login page with a `returnTo` parameter. After successful authentication, the customer is redirected back to the original page they were trying to access. This is critical for sell-your-car and checkout flows where the customer shouldn't lose their progress.

---

## Account Dashboard

**URL**: `/user/account`

The Account page is the customer's central hub. It uses a minimal layout: no footer, no orange header button, no search links, and no app download banner. On mobile, the title "My Account" appears in the header.

### Dashboard Menu Items

The account page displays a list of navigation items, each leading to a sub-page:

| Menu Item | URL | What It Does |
|-----------|-----|-------------|
| **My Information** | `/user/account/my-info` | View and edit personal profile data |
| **Track My Orders** | `/tracking-landing` | View all active and past orders |
| **Favorite Cars** | `/user/favorite` | View saved/liked cars |
| **Saved Searches** | `/site/saved-search` | View saved search queries and filters |
| **Recently Viewed** | `/site/recently-viewed` | View cars the customer has browsed |
| **Log Out** | — | Signs out (fires `user_logout` event with user_id and language) |

Each item is displayed as a clickable row with an icon, label, and arrow chevron.

---

## My Information

**URL**: `/user/account/my-info`

The personal information page shows the customer's stored profile data:
- Full name.
- Phone number.
- Any other profile fields populated during previous interactions.

### Edit Name

**URL**: `/user/account/my-info/edit-name`

A dedicated edit page for changing the customer's display name. The customer enters their new name and saves — the backend updates the profile record.

### Edit Phone Number

**URL**: `/user/account/my-info/edit-mobile`

Changing the phone number is a more sensitive operation because the phone number is the authentication key. The flow:
1. Customer enters the new phone number.
2. An OTP is sent to the new number to verify ownership.
3. After successful OTP verification, the phone number is updated.

A `ChangeAccountVerificationModal` component handles this verification flow inline.

---

## Favorite Cars

**URL**: `/user/favorite`

The Favorites page shows all cars the customer has "hearted" while browsing. Each car appears as a card similar to search results, showing:
- Car photo, title, price, year, mileage.
- Option to remove from favorites.
- Click-through to the car detail page.

### How Favorites Work

- On the car detail page and search results, each car card has a "heart" icon.
- Clicking the heart when logged in adds the car to favorites (stored in the backend).
- Clicking the heart when not logged in triggers the authentication popup — after login, the favorite is saved.
- The favorites list is synced with the backend, so it's accessible across devices.

---

## Saved Searches

**URL**: `/site/saved-search`

Customers can save their search queries and filter combinations so they can quickly re-run them later. This page lists all saved searches with:
- The search criteria summary (e.g., "Toyota Camry, 2020–2023, Riyadh, under 100K SAR").
- Number of matching cars currently available.
- Option to re-run the search (navigates to search results with all filters pre-applied).
- Option to delete the saved search.

### How Saved Searches are Created

On the search results page, when the customer has active filters, a "Save This Search" button appears. Clicking it saves the current filter combination to their account. Saved searches can also trigger notifications when new matching cars are listed (configured via notification preferences).

---

## Recently Viewed Cars

**URL**: `/site/recently-viewed`

This page shows the cars the customer has recently looked at, ordered chronologically with the most recent first. Each car appears as a card with:
- Car photo, title, price, key specs.
- Click-through to the car detail page.

Recently viewed data is tracked locally and synced with the backend when the customer is logged in.

---

## Navigation Bar (Mobile)

On mobile, authenticated customers see a bottom navigation bar (`hasNavBar` in the Layout). The nav bar provides quick access to:
- **Home** — the homepage.
- **Search** — the search page.
- **My Account** — the account dashboard.
- **Orders** — the order tracking page.

This bar is persistent across pages when the customer is logged in, providing a native-app-like navigation experience.

---

## Analytics Events

| Action | Mixpanel Event | Properties |
|--------|---------------|------------|
| Log in (existing account) | `user_login` | `has_account: true`, referral_location |
| Sign up (new account) | `user_signup` | `has_account: false`, referral_location |
| Log out | `user_logout` | user_id, ui_language |
| Add to favorites | `favorite_added` | post_id, car_data |
| Remove from favorites | `favorite_removed` | post_id |
| Save search | `search_saved` | filter_criteria |
| View profile | `profile_viewed` | — |

---

## Admin Connections

| Admin Setting | Account Effect |
|--------------|---------------|
| **OTP Service Configuration** | OTP delivery provider (Infobip), retry limits, code expiry |
| **User Service** | User profile data schema, validation rules |
| **Notification Preferences** | Saved search notification triggers |

---

> **Previous**: [← Sell Your Car & Price Offer](./08-sell-your-car.md)  
> **Next**: [Marketing, Promotions & Content Pages →](./10-marketing-and-content.md)
