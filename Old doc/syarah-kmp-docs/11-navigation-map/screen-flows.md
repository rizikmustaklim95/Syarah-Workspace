# Syarah KMP — Navigation Map

> Complete screen flow and navigation structure of the Syarah mobile app.

## High-Level Navigation Structure

```
App Entry
  ├── First Visit → OnBoarding (5 pages) → MainGraph
  └── Returning  → MainGraph
                     ↓
               ┌─────────────── MainGraph ───────────────┐
               │                                          │
               │  ┌──── Bottom Navigation (5 tabs) ────┐  │
               │  │ Home │ Suggest │ Search │ Sell │ More│  │
               │  └─────────────────────────────────────┘  │
               │                                          │
               │  + Floating screens (overlay navigation)  │
               │  + Deep link handler                      │
               │  + Policy terms bottom sheet              │
               └──────────────────────────────────────────┘
```

---

## Tab-by-Tab Navigation Flows

### 🏠 Tab 1: Home
```
Home
  ├── Hero Banner → Deep link / Search / Car Detail
  ├── Browse Category → Search (with pre-applied filter)
  ├── Deal → Search (with deal filter)
  ├── Car Card → Car Detail
  ├── Recommendations → Car Detail / Full List
  ├── Recently Viewed → Car Detail / Full List
  ├── Finance Cars → Search (finance filter)
  └── Sell/Trade Banner → Sell Your Car (WebView or Native)
```

### 💡 Tab 2: Auto-Suggestion
```
Auto-Suggestion
  ├── Type search → Auto-complete suggestions
  ├── Select suggestion → Search results
  └── Recent searches → Search results
```

### 🔍 Tab 3: Search
```
Search Results
  ├── Car Card → Car Detail
  ├── Filter Button → Filter Screen
  │   └── Apply filters → Refreshed Search Results
  ├── Sort → Sorted Results
  ├── Favourite → Toggle (requires login)
  └── Empty State → Recommendation Cards
```

### 🚗 Tab 4: Sell/Trade
```
Sell Your Car Landing
  └── Start Selling → Sell Wizard
      ├── Step 1: Car Info (Lists)
      ├── Step 2: Market Price
      ├── Step 3: User Info
      ├── Step 4: Location (Map)
      ├── Step 5: Calendar (Appointment)
      └── Step 6: Payment → Submission
```

### ≡ Tab 5: More
```
More
  ├── Account (if logged in)
  │   ├── Edit Account
  │   │   ├── Edit Name
  │   │   └── Edit Phone → OTP Verify
  │   ├── My Favourites → Favorites List
  │   ├── Track Order → WebView
  │   └── Recently Viewed → Car List
  ├── Login (if not logged in)
  │   ├── Phone Input → OTP → Home/Previous
  │   └── Terms / Privacy → WebView
  ├── Language Toggle (AR ↔ EN)
  ├── FAQ → FAQ Screen
  ├── Reviews → Reviews Screen
  ├── Contact Us → Contact Screen
  └── Logout
```

---

## Car Purchase Flow (Cross-Tab)

```
Car Detail (from any tab)
  ├── Image Gallery → Full-screen slider
  ├── 360° View → 360° viewer
  ├── Video → Video player
  ├── Inspection Report → Full report
  ├── Finance Calculator → Bottom sheet
  ├── Similar Cars → Another Car Detail
  ├── Buy CTA
  │   ├── Check Working Hours
  │   │   ├── Outside hours → Off-Hours Order
  │   │   └── Within hours → Payment Method Selection
  │   │       ├── Cash → Checkout (User Info → Payment)
  │   │       ├── Finance → Checkout (Personal → Job → Documents)
  │   │       └── Tabby → Eligibility Check → Tabby WebView
  │   └── Error → Error/Rejection Screen
  └── Favourite ❤️ (requires login)
```

---

## Authentication Gates

These actions require login (show login dialog/screen if not authenticated):

| Action | Referral Code |
|--------|--------------|
| Add to Favorites | `favorite` |
| Buy / Checkout | `cash_order` or `finance_order` |
| Sell Your Car | `sell_your_car` |
| View Account | `direct_account` |
| Track Order | `direct_account` |

---

## Deep Link Navigation

| Deep Link Pattern | Destination |
|-------------------|-------------|
| Tracking landing page | In-App WebView |
| Offline payment URL | In-App WebView |
| Car report URL | Car Detail → Report sub-screen |

---

## Utility Screens (Accessible from Multiple Flows)

| Screen | Route | Access From |
|--------|-------|-------------|
| In-App WebView | `Destinations.InAppWebView` | Track order, finance, terms, policies |
| FAQ | `UIFlow.FAQ` | More tab, Car Detail |
| Reviews | `UIFlow.Review` | More tab |
| General Selector | `UIFlow.GeneralSelector` | City picker, bank picker, etc. |
| Force Update | `UIFlow.ForceUpdate` | App launch (blocking) |
| Policy Terms | `UIFlow.PolicyTerms` | Auto-show, More tab |
| OTP Verification | `Destinations.OtpVerifyScreen` | Login, phone edit |
| Event Logger | `Destinations.EventLogger` | Debug builds only |
