# Sell Your Car

> **6-step native wizard** allowing users to sell or trade their vehicles through Syarah.

---

## Access Points

| Location | Behavior |
|----------|---------|
| Bottom navigation tab (4th) | Native wizard **or** WebView fallback (feature-flagged) |
| Home screen sell/trade banner | Same as above |
| Deep links | Direct to sell flow |

> **Feature Toggle**: Firebase Remote Config (`mobile_enable_native_sell_your_car`) switches between the native KMP wizard and a WebView fallback. This allows gradual rollout.

---

## Landing Page

Before the wizard, users see:
- Hero banner explaining the service
- Step-by-step "How it works" overview
- Benefits of selling through Syarah
- **"Start Selling" CTA** → opens the wizard

---

## 6-Step Wizard

```
Step 1: Car Information
    ↓
Step 2: Market Price Estimation
    ↓
Step 3: User Information
    ↓
Step 4: Location (Map)
    ↓
Step 5: Calendar (Appointment)
    ↓
Step 6: Payment Details
    ↓
Submission → Syarah team contacts customer
```

### Step 1 — Car Information
| Field | Notes |
|-------|-------|
| Make | Cascading selection |
| Model | Loads after make selected |
| Year | Manufacturing year |
| Variant/Trim | Loads after model selected |
| Mileage | Km driven |
| Condition | Car condition details |

### Step 2 — Market Price Estimation
- Shows estimated market value based on car info
- Displays price range (min–max)
- User sets their desired asking price

### Step 3 — User Information
- Full name, phone number, National ID
- Additional relevant information

### Step 4 — Location (Most Complex Step)
- **Interactive Google Map** for pinning pickup/inspection location
- Text address input
- City selection
- Previously saved addresses

### Step 5 — Calendar
- Date picker showing available inspection dates
- Time slot selection for the chosen date
- Available vs. booked slot visibility

### Step 6 — Payment Details
- IBAN / bank account for payment
- Payment method preference

---

## Data Flow

```
User completes wizard → All data validated per step
    → API submission with complete car + user data
    → Backend creates sell request
    → Syarah team contacts customer for inspection
```

---

## Analytics Events

| Event | Trigger |
|-------|---------|
| `sell_car_form_landing` | Landing page viewed |
| `sell_car_started` | Wizard opened |
| `sell_car_details_submit` | Car info submitted (Step 1) |
| `sell_car_contact_submit` | Contact info submitted (Step 3) |
| `sell_car_location_pick` | Location set (Step 4) |
| `sell_car_cities_far` | User in unsupported city |
| `sell_car_appointment_select` | Time slot selected (Step 5) |
| `sell_car_appointment_book` | Appointment confirmed |
| `sell_car_request_cancel` | Request cancelled (with reason) |
| `sell_car_track_edit_appointment` | Appointment edited |
| `how_to_sell_click` | "How to sell" tapped |

> **Parent**: [← Purchase & Payment](./05-purchase-and-payment.md)
