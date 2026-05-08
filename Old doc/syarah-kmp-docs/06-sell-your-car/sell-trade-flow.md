# Syarah KMP — Sell Your Car

> The "Sell Your Car" flow in the Syarah mobile app, allowing users to sell or trade their vehicles.

## Access Points

The Sell Your Car feature is accessible from:
- **Bottom navigation tab** (Sell/Trade tab) — can be native KMP flow or WebView via Remote Config
- **Home screen** Sell/Trade banner
- **Deep links**

> **Feature Flag**: Firebase Remote Config can toggle between the native KMP flow (`SellYourCarFlow.LandingSellYourCar`) and a WebView fallback (`Destinations.HomeInAppWebView`). This allows the team to roll out the native flow gradually.

---

## Landing Page

**Screen**: `LandingSellYourCarScreen` (24KB) | **ViewModel**: `LandingSellYourCarViewModel` (15KB)

The landing page explains the sell/trade service and guides users to start the process. It includes:

| Section | Description |
|---------|-------------|
| **Hero section** | Banner/visual explaining the service |
| **How it works** | Step-by-step process overview |
| **Benefits** | Why sell through Syarah |
| **CTA** | "Start Selling" button → opens the wizard |

---

## Sell Your Car Wizard

**Screen**: `SellYourCarScreen` (21KB) | **ViewModel**: `SellYourCarViewModel` (64KB — second largest in the app)

The wizard is a **multi-step form** that guides users through the car selling process:

### Wizard Steps

```
Step 1: Car Information (Lists)
  ↓
Step 2: Market Price Estimation
  ↓
Step 3: User Information
  ↓
Step 4: Location (Pickup/Inspection)
  ↓
Step 5: Calendar (Schedule Appointment)
  ↓
Step 6: Payment Details
  ↓
Submission
```

### Step 1: Car Information (`ListsStepView` — 9KB)

| Field | Description |
|-------|-------------|
| **Make** | Car manufacturer |
| **Model** | Car model |
| **Year** | Manufacturing year |
| **Variant/Trim** | Specific variant |
| **Mileage** | Kilometres driven |
| **Condition** | Car condition details |

Uses cascading selections (selecting a make loads its models, selecting a model loads its variants, etc.).

### Step 2: Market Price Estimation (`MarketPriceStepView` — 8KB)

| Feature | Description |
|---------|-------------|
| **Price estimate** | Shows estimated market value based on car info |
| **Price range** | Min-max price range |
| **User's asking price** | User can set their desired price |

### Step 3: User Information (`UserInfoStepView` — 25KB)

| Field | Description |
|-------|-------------|
| **Full Name** | Seller's full name |
| **Phone Number** | Contact number |
| **National ID** | Saudi ID / Iqama |
| **Additional info** | Other relevant details |

### Step 4: Location (`LocationStepView` — 42KB — largest step)

| Feature | Description |
|---------|-------------|
| **Map selection** | Interactive map to pin pickup/inspection location |
| **Address input** | Text address field |
| **City selection** | City picker |
| **Saved addresses** | Previously used addresses |

This is the most complex step due to map integration and location services.

### Step 5: Calendar (`CalendarStepView` — 16KB)

| Feature | Description |
|---------|-------------|
| **Date picker** | Select preferred inspection date |
| **Time slots** | Available time slots for the selected date |
| **Availability** | Shows available vs. booked slots |

### Step 6: Payment (`PaymentStep` — 3KB)

| Feature | Description |
|---------|-------------|
| **Bank details** | IBAN/bank account for payment |
| **Payment method** | How the user wants to receive payment |

---

## Data Flow

```
User fills wizard steps
  ↓
SellYourCarViewModel validates each step
  ↓
On completion: API submission with all car + user data
  ↓
Backend creates a sell request
  ↓
Syarah team contacts user for inspection
```

---

## Module Structure

The Sell Your Car feature is a **fully modularized feature** with clean architecture:

```
features/sellyourcar/
├── data/          ← API calls, data sources
├── domain/        ← Business logic, use cases
├── presentation/  ← UI screens
│   ├── landing/   ← Landing page
│   ├── sellCarWizard/
│   │   ├── steps/     ← 6 wizard steps
│   │   ├── components/ ← Reusable wizard UI
│   │   ├── models/    ← Step data models
│   │   ├── screens/   ← Step screens
│   │   └── views/     ← Shared views
│   ├── shared/    ← Shared presentation utils
│   └── ext/       ← Extension functions
└── src/           ← Module-level configuration
```
