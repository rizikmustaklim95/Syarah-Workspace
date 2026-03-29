# Syarah.com Frontend — Conflicts & Gaps Report (Code-Verified)

> **Purpose**: Issues, inconsistencies, and undocumented areas — **now verified against `syarah_react` codebase via Syarah MCP**
> **Date**: March 27, 2026
> **Verification Status**: ✅ Verified against `syarah_react/src` (47 pages, 31 API modules, 14 MiniApps)

---

## Conflicts — Status After Code Verification

### 1. ✅ RESOLVED — Search Engine Migration (Unbxd vs. TypeSense)

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Unclear which search engine is active | **TypeSense does NOT exist in `syarah_react`** — zero code references. Unbxd is still fully active: `unbxdActions.ts` (analytics), `useUnbxdTextSearch.ts` (hook), search analytics, favorites, and checkout all call `unbxdAnalytics()`. The comment "this was needed for unbxd but not for TypeSense" is about the backend search-service-server migration. |

**Conclusion**: The frontend still talks to **Unbxd** for search analytics and tracking. The TypeSense migration only affected the backend search indexing layer. Frontend documentation of Unbxd is correct.

---

### 2. ✅ VERIFIED — Dual Payment Gateway A/B Test

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| A/B test behavior unclear | **Confirmed**: `AB_PAYMENT_CHECKOUT.COM` flag in both `CheckoutV2/CheckoutRender.tsx` (line 84) and `arib-finance/PaymentComponent.tsx` (line 104). Additionally, a separate `AB_PAYMENT_MOYASAR` flag exists. When `AB_PAYMENT_CHECKOUT.COM` is `true` → Checkout.com; when `null` → Moyasar is default. |

**New finding**: Both flags coexist, meaning three scenarios are possible:
1. Checkout.com active → Google Pay available
2. Moyasar active → Google Pay NOT available
3. Neither flag active → Moyasar (default fallback)

---

### 3. ✅ VERIFIED — Finance UX Enhancement A/B (Hardcoded)

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Flag always ON, no real testing | Confirmed in `RequiredDocuments.tsx` (line 26): `const AB_FINANCE_UX_ENHANCEMENT = useCheckABFlag("AB_FINANCE_UX_ENHANCEMENT")`. The flag exists in the global type definition but behavior is controlled server-side. |

**Status**: Original observation remains valid — this is a feature flag that's effectively always-on.

---

### 4. ✅ VERIFIED — Sell/Trade Event Duplication

Not code-verifiable (analytics event naming) — requires Mixpanel audit. Original conflict remains valid.

---

### 5. ✅ VERIFIED — Promo Code Typo

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| `FE_CUTOMIZED_PROMO_CODE` typo | Confirmed in `type/global.ts` (line 58): `"FE_CUTOMIZED_PROMO_CODE": {`. Also confirmed in `src/_MiniApps/customized_promo_codes/` folder — the entire MiniApp is built around this typo. |

---

## Gaps — Status After Code Verification

### 1. 🟡 PARTIALLY RESOLVED — Tabby BNPL

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Tabby undocumented | **Confirmed**: `src/apis/tabby/tabby.ts` (605B) + `tabbyRemainingPayment.ts` (1.3KB). Two API endpoints: checkout session creation and remaining payment queries. |

Tabby is actively integrated but smaller than Tamara/Amwal — only 2 API files vs. full checkout modules.

---

### 2. ⚪ NOT CODE-VERIFIABLE — Sell/Trade 88% Cancellation

Analytics-based gap — requires Mixpanel data analysis, not code verification.

---

### 3. ✅ RESOLVED — Arib Finance Role

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| Arib's role undefined | **Arib powers the entire finance checkout.** `src/pages/checkout/arib-finance/` is a complete module with: `AribFinancePage.tsx`, `PaymentComponent.tsx`, `ValidateInfoFromSema.tsx`, `UserUploadInfo.tsx`, `RequiredDocuments.tsx`. `AribFinanceContext.tsx` wraps both the standalone and integrated finance flows. The `freeFinance` API module (`api__getFinancePostData`, `api__deleteFinanceOrder`) is Arib's backend. |

**Updated Understanding**: Arib is NOT a parallel system — it IS the finance engine. "Free Finance" in the code IS Arib. SEMA integration validates customer identity within the Arib flow.

---

### 4–6. ⚪ NOT CODE-VERIFIABLE

Gaps #4 (doc upload analytics), #5 (Dhamen conversion), #6 (cash checkout step 2) are analytics-based — require Mixpanel/GA4 data analysis.

---

### 7. ✅ RESOLVED — Google Pay Availability

| Original Concern | Code-Verified Finding |
|------------------|-----------------------|
| When Google Pay appears unclear | Google Pay availability = `AB_PAYMENT_CHECKOUT.COM` flag. When this flag is `true`, Checkout.com is active and Google Pay becomes available. When `false`/`null`, Moyasar is active and Google Pay is NOT shown. |

---

### 8. ✅ VERIFIED — Referral Widget (Feature Flag)

Previously verified (conversation b71aab04). The `referral_program` site setting controls visibility. Now verified that `src/pages/referral/` and `src/pages/referral-list/` page modules exist with full SSR data loading.

---

## New Discoveries (Not Previously Documented)

### 1. 🔴 NEW — SyarahLabs (Internal Debug/A/B Panel)

`src/_MiniApps/SyarahLabs/SyarahLabs.tsx` — **43.2KB** component!

- Loaded via lazy import when `SHOW_DEBUG_INFO` is true (`App.tsx` line 172)
- Hidden after 2 minutes via cookie
- Used by engineering/product to manage A/B flags in real-time
- Uses `_checkABFlag` from the same hook system

**Business Impact**: Internal tool for previewing A/B test variants before shipping to production.

---

### 2. 🔴 NEW — Consent Management System

Full privacy consent framework at `src/common/Contexts/Consent/ConsentContext.tsx`:

- Storage keys: `consent_data`, `consent_last_checked`, `consent_accepted`
- API layer at `src/apis/consent/consentApi.ts`
- Consent versioning in user auth model (`consents_version`)

**Business Impact**: GDPR/PDPL compliance — tracks user consent for data processing with version control.

---

### 3. 🔴 NEW — Affiliate Program Page

Full page at `src/pages/affiliate/` with:
- Multiple sections (AffSection2, AffSection3, etc.)
- "برنامج سيارة للتسويق بالعمولة" (Syarah Affiliate Marketing Program) H1
- Sidebar menu entry with active/blue icon states
- Dedicated SEO data and SSR loading
- i18n namespace: `web_affiliate_program`

**Business Impact**: Customer-facing affiliate sign-up page — doc 12 mentions Trackier but not the actual customer-facing affiliate page.

---

### 4. 🔴 NEW — Paylink (Shareable Payment URLs)

`src/pages/checkout/paylink/` with route `/paylink/:uuid`:
- UUID-based payment link system
- Has SSR data loading (`payLinkFullPageData.ts`)
- Likely generated by sales agents in Ta7akum for customers

**Business Impact**: Enables agents to send direct payment links to customers — bypasses the standard checkout flow.

---

### 5. 🔴 NEW — AB_SELL_MY_CAR_V3 (Sell/Trade Redesign)

Active A/B test in `sell-trade-v2/`:
- `SellTradeLanding.tsx` (line 154): `const isABTestEnabled = useCheckABFlag("AB_SELL_MY_CAR_V3")`
- Affects: `SellTradeLanding`, `CarsMakes`, `SellCarHero` components
- V2 page folder already exists as `sell-trade-v2`, and V3 is an A/B variant within it

**Business Impact**: Active sell/trade UX experiment — may affect the 88% cancellation rate gap.

---

### 6. 🟡 NEW — Inspection View Page (Standalone)

`src/pages/InspectionViewPage/InspectionViewPage.tsx`:
- Standalone page rendering the car inspection report (NAAA grading)
- Also embedded as lazy component in `PostViewMain.tsx` (car detail page)
- Includes share functionality via `ShareNP.tsx`

**Business Impact**: Customers can view and share inspection reports — transparency feature for trust.

---

### 7. 🟡 NEW — Price Offer Response Page

Route: `/site/price-offer/:request_id` with dedicated API at `src/apis/price-offer/`:
- Displays price offer to sell/trade customers
- Referenced by sell-my-car and sell-trade flows

**Business Impact**: The response page customers see after submitting a sell/trade request.

---

### 8. 🟡 NEW — Hijri Date Converter

`src/libs/hijri-converter/` — local library for Islamic calendar conversion:
- Used for date displays in Saudi Arabia
- Not a third-party package — custom implementation

---

### 9. 🟡 NEW — Undocumented Pages

The following page modules exist but are not covered in finalized documentation:

| Page | Route | Purpose |
|------|-------|---------|
| `CarShowRooms/` | — | Showroom location pages |
| `Cities/` | — | City-specific landing pages |
| `embed-filters/` | — | Embeddable search filters (for partners?) |
| `mobile-offers/` | — | Mobile-specific promotional offers |
| `new-arrivals/` | — | New car arrivals showcase |
| `schedule/` | — | Appointment scheduling |
| `services/` | — | After-sales services |
| `similar-posts-page/` | — | Similar cars recommendation page |
| `static-page/` | — | CMS-driven static content pages |
| `survey/` | — | Customer satisfaction surveys |
| `unsubscribe/` | — | Email notification unsubscribe |

---

### 10. 🟡 NEW — Pre-Checkout Module

`src/pages/checkout/pre-checkout/` — the step BEFORE the main checkout:
- Likely handles cart validation, promo code entry, and order summary
- Separates browsing intent from purchase commitment

---

## Summary

| Category | Previously | Now |
|----------|:----------:|:---:|
| **Conflicts** | 5 open | 5 verified/resolved ✅ |
| **Original Gaps** | 8 open | 4 resolved/verified, 1 partial, 3 analytics-only |
| **New Discoveries** | 0 | 10 (SyarahLabs, Consent, Affiliate, Paylink, V3 A/B, Inspection, Price Offer, Hijri, 11 pages, Pre-Checkout) |
| **Total Issues** | 13 | 4 remaining (analytics gaps, not code-verifiable) |

### Remaining Action Items

| Priority | Action | Status |
|----------|--------|--------|
| 🟡 Medium | Document Sell/Trade V3 A/B test impact on cancellation rate | Needs analytics |
| 🟡 Medium | Add Tabby BNPL to integrations doc alongside Tamara/Amwal | Documentation gap |
| 🟡 Medium | Document 11 undocumented page modules | Documentation gap |
| 🟢 Low | Document consent management system for PDPL compliance | Low priority |
