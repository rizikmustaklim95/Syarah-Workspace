# Sell Your Car 2.0 — Prototype Package

This folder contains everything you need to build the "Sell Your Car 2.0" interactive prototype.

## Folder Structure

```
sell-car-2.0-prototype/
│
├── CLAUDE_CODE_PROMPT.md          ← THE PROMPT — Give this to Claude Code
├── README.md                      ← You're reading this
│
├── docs/                          ← Strategy & design documentation
│   ├── trade_in_problem_solution_analysis.md   ← PRIMARY SPEC — Full flow design
│   ├── implementation_plan.md                  ← Jira tickets breakdown
│   └── shopicar_benchmark.md                   ← Competitor analysis
│
└── current-code/                  ← Current Syarah React frontend code
    ├── contexts/                  ← State management
    │   ├── ScreenNavigationContext.tsx    ← Wizard navigation (URL-synced steps)
    │   └── SellCarDataContext.tsx         ← Car data state (brands, selection, etc.)
    │
    ├── pages/
    │   ├── sell-my-car/                  ← THE WIZARD
    │   │   ├── SellMyCarRoot.tsx         ← Root orchestrator (switch/case for screens)
    │   │   ├── constants/screens.ts      ← Screen constants & metadata
    │   │   ├── layout/SellTradeLayout.tsx ← Mobile/Desktop layout wrapper
    │   │   ├── screens/                  ← Individual wizard screens
    │   │   │   ├── CarBrandScreen.tsx     ← Step 1: Select make
    │   │   │   ├── CarModelScreen.tsx     ← Step 2: Select model
    │   │   │   ├── CarTrimScreen.tsx      ← Step 3: Select trim
    │   │   │   ├── CarYearScreen.tsx      ← Step 4: Select year
    │   │   │   ├── CarOdometerScreen.tsx  ← Step 5: Odometer range
    │   │   │   ├── CarOwnerShipScreen.tsx ← Step 6: Ownership type
    │   │   │   ├── ContactInfoScreen.tsx  ← Step 7: Name/phone/city (AUTH GATE)
    │   │   │   ├── EstimatedPriceScreen.tsx ← Step 8: Show valuation
    │   │   │   ├── CarLocationPickedScreen.tsx ← Step 9: Inspection location
    │   │   │   ├── CarBookingDateTime.tsx     ← Step 10: Date/time
    │   │   │   ├── CarPaymentScreen.tsx       ← Step 11: Payment
    │   │   │   └── CarBookingSuccessScreen.tsx ← Step 12: Confirmation
    │   │   └── components/               ← Shared wizard components
    │   │       ├── FLowHeader.tsx         ← Top bar with back/cancel
    │   │       └── FlowStepMeta.tsx       ← Progress bar + step breadcrumb
    │   │
    │   └── sell-trade-v2/                ← THE LANDING PAGE
    │       ├── SellTradePage.tsx          ← Page wrapper with Layout
    │       ├── SellMyCarInitialData.ts    ← SSR data loader (CMS + SEO)
    │       ├── api/GetSellTradeList.ts    ← API for existing sell requests
    │       └── sell-trade/
    │           ├── SellTradeLanding.tsx   ← Main landing page component
    │           ├── constants.ts           ← URL constants
    │           └── components/
    │               ├── SellCarHero.tsx         ← Hero section
    │               ├── CarSaleHeroSection.tsx  ← Hero with carousel
    │               ├── SellCarSteps.tsx        ← "How it works" steps
    │               ├── BenefitsComparison.tsx  ← Syarah vs Traditional table
    │               ├── FinalCTASection.tsx     ← Bottom CTA with brand selector
    │               ├── CarsMakes/CarsMakes.tsx ← Car makes grid
    │               └── HeroLayoutProps.ts      ← Type definitions
    │
    ├── entry-points/                     ← Where users enter the flow
    │   └── SearchCategories.tsx          ← Homepage 4-card grid (sell CTA)
    │
    └── routes/                           ← Routing config
        ├── routes.ts                     ← Full route definitions
        └── asyncPages.tsx                ← Lazy-loaded page components
```

## How to Use

1. Open this folder in Claude Code (or your AI coding tool)
2. Give it the content of `CLAUDE_CODE_PROMPT.md` as the prompt
3. It will read the docs and current code to understand the context
4. It will create a standalone Vite + React prototype

## What the Prototype Demonstrates

1. **Wizard consolidation**: Steps 1-4 (Make, Model, Trim, Year) → 1 screen with cascading dropdowns
2. **Odometer + Ownership merge**: Steps 5-6 → 1 screen
3. **Trade-in intent capture**: New step after Estimated Price
4. **Dual-intent landing page**: Adapts hero/copy based on `?intent=trade-in`
5. **Car Detail Page CTA**: New entry point to trade-in from car browsing
6. **Arabic RTL layout**: Full RTL support
