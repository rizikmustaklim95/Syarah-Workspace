# Syarah KMP — Account & Authentication

> User account management: login, registration, profile editing, favorites, and order tracking.

## Authentication Flow

The app uses **phone-based authentication** with OTP (One-Time Password):

```
Unauthenticated User Action (e.g., Buy, Favorite)
  ↓
Login Screen (with contextual banner)
  ↓
Enter Phone Number
  ↓
API: loginOrSignUp(phoneNumber)
  ↓
Request OTP (6-digit code)
  ↓
OTP Verification Screen
  ↓
API: verifyOTP(otp)
  ├── New user → Account created automatically
  └── Existing user → Session restored
  ↓
Return to previous action
```

### Login Screen (`LoginScreen` — 11KB | `LoginViewModel` — 14KB)

| Feature | Description |
|---------|-------------|
| **Phone input** | Saudi mobile number field with validation |
| **Contextual banner** | Shows different banners based on referral source |
| **Terms link** | Link to Terms & Conditions |
| **Privacy Policy link** | Link to Privacy Policy |
| **Validation errors** | Server-side validation displayed inline |

### Login Referral Sources

The login screen adapts its banner and messaging based on where the user came from:

| Referral | Context |
|----------|---------|
| `Account` | Tapped "Login" from account/more tab |
| `Finance` | Trying to apply for financing |
| `Favorite` | Trying to add a favorite |
| `Checkout` | Trying to purchase a car |
| `SellCar` | Trying to sell their car |

### OTP Verification (`CustomOTPViewModel`)

| Feature | Description |
|---------|-------------|
| **6-digit OTP** | Auto-focus on input fields |
| **Resend OTP** | Resend code with cooldown timer |
| **Auto-submit** | When all 6 digits entered, auto-verifies |
| **Multiple scenarios** | Login, phone edit, account verification |

### Post-Login Deep Link Routing

After successful login, the app can route to specific screens based on return URLs:
- **Tracking landing** → Opens tracking WebView
- **Offline payment** → Opens payment WebView
- **Report** → Opens car detail page with report sub-screen

---

## Account Screen

**Screen**: `AccountScreen` (18KB) | **ViewModel**: `AccountViewModel` (4KB)

### Account Menu Items

| Action | Destination | Description |
|--------|-------------|-------------|
| **Edit Account** | `EditAccountScreen` | Edit name and phone |
| **My Favourites** | `FavoriteScreen` | View saved cars |
| **Track Order** | In-App WebView | Track order status (URL from Remote Config) |
| **Recently Viewed** | Recently Viewed list | Cars the user has viewed |
| **Logout** | Clears session & favorites | Dispatches `UserLogoutEvent` |

### Logout Process

When the user logs out:
1. Calls `UserSessionUseCase.logout()` to clear server session
2. Calls `FavoriteUseCase.clear()` to clear local favorites
3. Both operations run in parallel (`async`)
4. Dispatches `UserLogoutEvent(userId)` analytics event
5. Navigates back to the home screen

---

## Profile Editing

### Edit Account (`EditAccountViewModel`)

The edit account screen has two sub-tabs:

### Edit Name (`EditAccountNameViewModel`)

| Feature | Description |
|---------|-------------|
| **Name field** | Current name pre-filled |
| **Validation** | Name format validation |
| **Save** | Updates via `UserProfileUseCase` |

### Edit Phone (`EditAccountPhoneViewModel`)

| Feature | Description |
|---------|-------------|
| **Current phone** | Shows current number |
| **New phone** | Input for new number |
| **OTP verification** | New number must be verified via OTP |

---

## Favorites

**Screen**: `FavoriteScreen` | **ViewModel**: `FavoriteViewModel`

| Feature | Description |
|---------|-------------|
| **Favorites list** | Grid/list of saved cars |
| **Filter support** | Uses `FilterLegacyBuilder` for filtering favorites |
| **Remove favorite** | Swipe or tap to unfavorite |
| **Navigate to detail** | Tap a car to view its detail page |
| **Empty state** | Shows message when no favorites saved |

### Favorites Sync

- **Guest users**: Favorites stored locally only
- **Logged-in users**: Favorites synced to server via `FavoriteRemoteDataSource`
- **Toggle**: `FavoriteUseCase` handles add/remove across search and detail screens

---

## More Screen

**Screen**: `Destinations.More` | **ViewModel**: `MoreViewModel`

The "More" tab (5th bottom navigation) provides access to:

| Item | Description |
|------|-------------|
| **Account** | Login/profile management |
| **Language** | Switch Arabic ↔ English |
| **App settings** | App preferences |
| **Contact Us** | WhatsApp, phone, working hours info |
| **Terms & Conditions** | Legal content |
| **FAQ** | Frequently asked questions |
| **Reviews** | Customer reviews |
| **App version** | Current app version display |
| **Remote Config** | Various URLs and feature flags |

### Language Switching

Handled by `MoreViewModel`:
1. `ChangeAppLocaleUseCase` saves new language preference
2. `AppPref` stores language selection
3. `App.kt` reactively re-renders with correct layout direction (RTL/LTR)
4. All content refreshes in the new language

---

## Session Management

`UserSessionUseCase` manages the full user lifecycle:

| Function | Description |
|----------|-------------|
| `loginOrSignUp` | Phone-based login (creates account if new) |
| `requestOTP` | Request OTP for phone verification |
| `verifyOTP` | Verify the OTP code |
| `logout` | Clear session and tokens |
| `getPhoneNumber` | Get current user's phone |
| `getUserProfile` | Get user profile data |
| `updateProfile` | Update user name/info |

### Token Storage

User session tokens are stored in `AppPref` (local preferences):
- Token presence checked via `appPref.isUserLogged()` flow
- Reactive: UI automatically updates when login state changes
