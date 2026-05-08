# Sell Your Car 2.0 — Interactive Prototype

## What to Build

Build a **standalone, interactive React prototype** (using Vite + React + TypeScript) that demonstrates the new "Sell Your Car 2.0" flow. This is a **UI/UX prototype only** — no real API calls, no backend. Use mock data and local state.

The prototype must demonstrate **two things**:

1. **The optimized wizard** — consolidating the current 12-screen sell flow into 8-9 screens
2. **Trade-in integration** — a new step after the estimated price that captures trade-in intent

---

## Context

Read the files in `/docs/` for full context:
- `trade_in_problem_solution_analysis.md` — **This is the primary spec.** It contains the complete flow design, wireframes (in ASCII), and all the UX decisions.
- `implementation_plan.md` — Technical tickets breakdown
- `shopicar_benchmark.md` — Competitive analysis (for UX inspiration)

Read the files in `/current-code/` to understand the current codebase patterns:
- How the wizard works (`SellMyCarRoot.tsx`, `ScreenNavigationContext.tsx`)
- How screens are structured (all files in `screens/`)
- How the landing page is composed (`SellTradeLanding.tsx`)
- The screen constants and navigation flow (`constants/screens.ts`)

---

## Prototype Requirements

### 1. Landing Page (`/`)

Create a landing page with **three variants** based on URL params:

| URL | Variant |
|-----|---------|
| `/` | Default — "Sell or Trade-In" dual-intent hero |
| `/?intent=trade-in` | Trade-in focused hero |
| `/?intent=trade-in&target_car_id=123` | Trade-in with specific target car preview |

**Landing page sections:**
- **Hero** — adapts copy/CTAs by intent (see Section 5 of the analysis doc for wireframes)
- **How It Works** — 4-step visual overview (adapts step 4 text by intent: "Get paid" vs "Drive your new car")
- **Social Proof** — Stats cards (use mock: "800+ cars purchased", "4.8★ rating", "48hr average")
- **Benefits Comparison** — Syarah vs Traditional table (add trade-in row: "Apply value toward next car")
- **FAQ** — Accordion with sell + trade-in questions
- **Final CTA** — Car brand selector grid that jumps into wizard

### 2. Wizard Flow (`/wizard`)

**8-9 step wizard** implementing the consolidated flow:

```
Step 1: CarDetailsScreen      → Make, Model, Year, Trim (ALL on one page with cascading dropdowns)
Step 2: CarConditionScreen    → Odometer range + Ownership (combined on one page)
Step 3: ContactInfoScreen     → Name, Phone, City (simulated auth gate)
Step 4: EstimatedPriceScreen  → Show estimated price range (mock: SAR 45,000 - 55,000)
Step 5: TradeInIntentScreen   → NEW — "Planning to buy from Syarah?" Yes/No toggle
                                 If Yes → reveal 3 fields: Condition (New/Used/Both), Budget slider, Preferred Make
                                 If No → skip to Step 6
Step 6: InspectionLocationScreen → Select inspection location
Step 7: InspectionDateTimeScreen → Pick date/time
Step 8: SuccessScreen          → Confirmation with trade-in messaging if applicable
```

**Key UX requirements:**
- **Progress bar** at the top showing step X of N
- **Back navigation** works (browser back + back button)
- **Step 1 (CarDetailsScreen)** must use cascading dropdowns — selecting make populates model, selecting model populates year, etc. Use mock data for at least 5 real car brands (Toyota, Hyundai, Kia, Nissan, Honda) with 3-4 models each.
- **Step 4 (EstimatedPriceScreen)** — if `target_car_id` is set, show the target car preview with estimated out-of-pocket calculation
- **Step 5 (TradeInIntentScreen)** — the trade-in preferences panel should slide down smoothly when "Yes" is selected. If the user came via trade-in intent, pre-select "Yes" with an animation.
- **Step 8 (SuccessScreen)** — if trade-in was selected, show messaging like "We'll contact you about trading in for your next car" with a summary.

### 3. Car Detail Page Mock (`/car/:id`)

Create a simple car detail page (just the price section) that shows:
- Car name, image (use placeholder), price
- **"Have a car to trade in?" CTA** — links to `/wizard?intent=trade-in&target_car_id={id}`
- This demonstrates the new entry point from car browsing → trade-in

---

## Design Guidelines

- **RTL support**: The app should default to **Arabic (RTL)**. Use `dir="rtl"` on the root. All text should be in Arabic — use realistic Arabic strings. Include an EN/AR toggle.
- **Color palette**: Primary: `#0D0DB5` (Syarah blue). Secondary: `#E7E7F8` (light purple). Accent: `#FF6B00` (orange for CTAs). Background: `#F8F9FB`
- **Typography**: Use Inter or a similar clean sans-serif
- **Mobile-first**: The wizard must work beautifully on mobile (375px viewport). Desktop is secondary.
- **Animations**: Use smooth transitions between wizard steps (slide left/right). The trade-in preferences panel should slide down with `max-height` transition.
- **No Tailwind**: Use vanilla CSS modules or styled-components.

---

## Mock Data to Include

```typescript
// Car brands with models
const MOCK_BRANDS = [
  { id: 1, name: "تويوتا", name_en: "Toyota", logo: "🚗", models: [
    { id: 101, name: "كامري", name_en: "Camry", years: [2024, 2023, 2022, 2021], trims: ["SE", "LE", "XLE", "XSE"] },
    { id: 102, name: "كورولا", name_en: "Corolla", years: [2024, 2023, 2022], trims: ["S", "SE", "XSE"] },
    { id: 103, name: "RAV4", name_en: "RAV4", years: [2024, 2023, 2022], trims: ["LE", "XLE", "Limited"] },
  ]},
  { id: 2, name: "هيونداي", name_en: "Hyundai", logo: "🚙", models: [
    { id: 201, name: "سوناتا", name_en: "Sonata", years: [2024, 2023, 2022], trims: ["SE", "SEL", "Limited"] },
    { id: 202, name: "توسان", name_en: "Tucson", years: [2024, 2023], trims: ["SE", "SEL", "Limited"] },
  ]},
  // ... add Kia, Nissan, Honda similarly
];

// Odometer ranges
const ODOMETER_RANGES = [
  { name: "0 - 10,000 كم", range_en: "0 - 10,000 km" },
  { name: "10,001 - 30,000 كم", range_en: "10,001 - 30,000 km" },
  { name: "30,001 - 60,000 كم", range_en: "30,001 - 60,000 km" },
  { name: "60,001 - 100,000 كم", range_en: "60,001 - 100,000 km" },
  { name: "100,001 - 150,000 كم", range_en: "100,001 - 150,000 km" },
  { name: "أكثر من 150,000 كم", range_en: "150,000+ km" },
];

// Target car for trade-in demo
const MOCK_TARGET_CAR = {
  id: 123,
  name: "تويوتا كامري SE 2025",
  name_en: "2025 Toyota Camry SE",
  price: 98500,
  image: "/placeholder-camry.jpg" // use a placeholder
};

// Saudi cities
const CITIES = ["الرياض", "جدة", "الدمام", "مكة المكرمة", "المدينة المنورة"];
```

---

## What NOT to Build

- ❌ No real API calls — all data is mocked
- ❌ No real authentication — simulate auth with a "Continue as Guest" button or skip
- ❌ No payment integration
- ❌ No CMS integration
- ❌ No i18n library — hardcode Arabic and English strings inline
- ❌ No complex routing library needed — React Router is fine

---

## Project Setup

Use Vite + React + TypeScript:
```bash
npm create vite@latest . -- --template react-ts
```

Single `npm run dev` should start the prototype.

---

## File Structure Suggestion

```
src/
├── App.tsx                    # Router setup
├── main.tsx
├── data/
│   └── mockData.ts            # All mock brands, models, cities, etc.
├── contexts/
│   └── WizardContext.tsx       # Wizard state management
├── pages/
│   ├── LandingPage.tsx         # /
│   ├── WizardPage.tsx          # /wizard
│   └── CarDetailPage.tsx       # /car/:id
├── components/
│   ├── landing/                # Hero, HowItWorks, FAQ, etc.
│   ├── wizard/                 # Each wizard step as a component
│   │   ├── CarDetailsStep.tsx
│   │   ├── CarConditionStep.tsx
│   │   ├── ContactInfoStep.tsx
│   │   ├── EstimatedPriceStep.tsx
│   │   ├── TradeInIntentStep.tsx
│   │   ├── InspectionLocationStep.tsx
│   │   ├── InspectionDateTimeStep.tsx
│   │   └── SuccessStep.tsx
│   └── shared/                 # Buttons, progress bar, etc.
└── styles/
    └── *.css
```

---

## Success Criteria

The prototype should:
1. ✅ Feel like a real, polished product (not a wireframe)
2. ✅ Demonstrate the full sell + trade-in journey end to end
3. ✅ Show how the wizard consolidation reduces friction (4 screens → 1 for car selection)
4. ✅ Show the trade-in intent capture UX after estimated price
5. ✅ Show how car detail page CTAs connect to trade-in
6. ✅ Work on mobile viewport (375px) and desktop (1280px)
7. ✅ Support RTL Arabic layout by default
