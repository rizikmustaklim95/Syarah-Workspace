# Ta7akum (Admin Dashboard) Integration

> **What it is**: Ta7akum is Syarah's **admin dashboard and backend API** — the central system that manages cars, orders, users, payments, content, pricing, and all configurations. The frontend is entirely driven by Ta7akum data.
>
> **How it connects**: Two mechanisms — **build-time data fetching** (pre-compiled JSON files via CMS) and **runtime API calls** (live data for all business operations via `syarah_v1` API).

---

## Architecture Overview

```
Ta7akum Backend
    │
    ├── Syarah API (syarah_v1) ←── PRIMARY runtime API
    │   └── Cars, orders, users, checkout, payments, finance, tracking, search
    │
    ├── Strapi CMS ←── Build-time content
    │   └── Translations, banners, landing pages, SEO, feature flags
    │
    ├── Syarah V2 API (fetchSyarahv2.ts)
    │   └── Additional API layer
    │
    └── Search API (fetchSearchServices.ts)
        └── Search index, suggestions

          ▼

React Frontend (syarah_react)
    │
    ├── Runtime API Layer (live business operations):
    │   ├── axiosInstance.ts (base: syarah_v1) ← 50+ API files
    │   ├── fetchSyarahv2.ts (V2 APIs)
    │   └── fetchSearchServices.ts (search)
    │
    └── Build-Time Layer (pre-compiled content):
        └── scripts/build-external-data.js → data/*.json
```

---

## 1. Cars (Inventory & Listings)

All car data visible on the frontend comes from Ta7akum.

### API Endpoints

| Frontend File | Endpoint | Purpose |
|--------------|----------|---------|
| `search/search.ts` | `GET /search/index` | **Main car search** — returns products, facets, sorting, SEO, pagination |
| `search/search.ts` | `GET /search/suggestions` (Unbxd) | Autosuggest as user types |
| `posts/getNewPostViewData.ts` | `GET /posts/{id}` | **Car detail page** — full car info |
| `posts/getNewPostViewData.ts` | `GET /posts/{id}/price-details` | Finance price breakdown for a car |
| `home/home.ts` | `GET /site/new-home` | **Homepage data** — includes car_shapes, makes, deals, hot_deals, all_posts, price_ranges, mileage_ranges, FAQs, testimonials, hero area |
| `fullPageApis/data__financing_page.ts` | `GET /cars` (by transaction type) | Cars filtered by cash/finance/both |
| `compare/compare.ts` | Compare API | Car comparison data |
| `assets/getMakes.ts` | `GET /makes` | Make list for dropdowns |
| `assets/api__get_cities_drop_down.ts` | `GET /cities` | City list |

### Homepage Data (13 includes in single call)

```typescript
GET /site/new-home?include=
    home,                    // car_shapes (SUV, Sedan, etc.)
    testimonial_videos,      // customer testimonials
    contact_us,              // contact info
    faq,                     // FAQs
    deal_offers,             // current promotions
    users_feedback,          // user reviews
    milage_ranges,           // mileage filter ranges
    price_ranges:is_new(1),  // price filter ranges (new cars)
    hot_deals:count(4),      // hot deals (limit 4)
    odometer_ranges,         // odometer filter ranges
    heros_area_v2,           // hero banner section
    all_posts:count(8),      // latest cars (limit 8)
    installment_ranges:count(4) // installment ranges
```

### What Admin Controls

| Ta7akum Section | Frontend Effect |
|----------------|----------------|
| Cars Admin → Inventory | Which cars appear in search, pricing, availability |
| Cars Admin → Price Configuration | Displayed price, VAT calculation, discounts |
| Dashboard → Deal Offers | Promoted deals on homepage + search |
| Dashboard → Hot Deals | Featured hot deals section |

---

## 2. Orders (Creation & Management)

Orders are created and managed entirely through Ta7akum's API.

### API Endpoints

| Frontend File | Endpoint | Purpose |
|--------------|----------|---------|
| `orders/orders.ts` | `POST /order/create` | **Create order** (cash purchase) — sends car ID, customer info, referral code |
| `orders/orders.ts` | `POST /order/create` (reserve_car_by_phone) | **Create offline order** (outside working hours) |
| `orders/orders.ts` | `GET /order/get-details` | **Get order details** — includes roadService, warranty, banks, faqs, financeSteps, payment_info |
| `orders/orders.ts` | `POST /order/referral-code-check` | **Validate promo code** |
| `checkout/createSession.ts` | `POST /payment-sessions/create-araboon` | **Create cash payment session** (Moyasar/Checkout.com) |
| `checkout/createSession.ts` | `POST /payment-sessions/create-arib` | **Create finance payment session** |
| `checkout/createSession.ts` | `POST /payment-sessions/create-araboon-validation` | **Validate payment** before processing |
| `checkout/createSession.ts` | `POST /payment-sessions/create-arib-validation` | **Validate finance payment** |
| `checkout/remainingPayments.ts` | `GET /order/get-remaining` | **Remaining balance** — for pay links and balance pages |
| `checkout/remainingPayments.ts` | `GET /finance/get-vas-amount` | **Finance VAS amount** |
| `checkout/remainingPayments.ts` | `POST /order-tracking/virtual-iban` | **Generate virtual IBAN** for bank transfers |
| `checkout/sendSadadInvoice.ts` | SADDAD API | **Send SADDAD bill** |

### Order Creation Flow

```
Customer clicks "Buy Cash"
    │
    ▼
Frontend: api__getOrderWithPaymentInfo()
    │  GET /order/get-details?post_id={id}&include=roadService,warranty,banks,faqs,financeSteps
    │  Returns: ICheckoutOrder (car info, pricing, payment options, VAS)
    │
    ▼
Customer fills form → Frontend: api__createOrder()
    │  POST /order/create
    │  Sends: post_id, customer info, city, is_online=1, referral_code_id
    │  Returns: order_id, order details
    │
    ▼
Frontend: api__createPaymentSession()
    │  POST /payment-sessions/create-araboon
    │  Sends: order_id, success_url, failure_url, preferred_gateway
    │  Returns: { order_details, session: { gateway_type, paymentSession } }
    │
    ▼
Payment gateway (Moyasar/Checkout.com) processes payment
    │
    ├── Success → Backend creates order in Ta7akum → ERPNext sync
    └── Failure → Retry page
```

---

## 3. Order Tracking (Post-Purchase)

The tracking system shows real-time order progress from Ta7akum.

### API Endpoints

| Frontend File | Endpoint | Purpose |
|--------------|----------|---------|
| `orderTracking/api__getOrderTrackingList.ts` | `GET /order/combine-tracking-list` | **All orders** — combined cash + finance tracking list |
| `orderTracking/api__getOrderTracking.ts` | `GET /order-tracking/view` | **Single order tracking** — full timeline |
| `orderTracking/api__getOrderTracking.ts` | `GET /order-tracking/view-step` | **Step details** (cash) — specific step info + remaining BNPL options |
| `orderTracking/api__getOrderTracking.ts` | `GET /finance-tracking/view-step` | **Step details** (finance) — specific step info |
| `orderTracking/api__getOrderTrackingList.ts` | `GET /finance/tracking-details` | **Finance tracking details** |
| `orderTracking/api__getOrderTrackingList.ts` | `GET /finance-tracking/view-all-offered-documents` | **Offered documents** — all docs for a finance order |
| `orderTracking/offerdDocuments.ts` | Document APIs | View offered documents |
| `orderTracking/uploadDocs.ts` | Upload APIs | Customer uploads docs (ID, income, etc.) |
| `orderTracking/deleteDocs.ts` | Delete APIs | Remove uploaded documents |

### What Each Tracking Step Contains

```
Each tracking step from Ta7akum includes:
    ├── Step number + name
    ├── Status (completed, in-progress, pending)
    ├── Date/time (when completed or expected)
    ├── Description (what's happening)
    ├── Documents (required/uploaded)
    ├── Action required (customer needs to do something)
    ├── SADDAD info (for remaining payments)
    └── Remaining BNPL options (Tamara, Amwal, Tabby)
```

---

## 4. Users (Authentication & Profiles)

User accounts are stored and managed in Ta7akum. The frontend handles auth via OTP.

### API Endpoints

| Frontend Context | Endpoint | Purpose |
|-----------------|----------|---------|
| Auth (MiniApps) | `POST /auth/send-otp` | Send OTP to phone number |
| Auth (MiniApps) | `POST /auth/verify-otp` | Verify OTP and get user token |
| Auth (MiniApps) | `POST /auth/register` | Create new user account |
| Auth (MiniApps) | `POST /auth/login` | Login with credentials |
| Auth (MiniApps) | `POST /auth/logout` | End session |
| Profile | `GET /user/profile` | Get user info |
| Profile | `PUT /user/profile` | Update user info |
| Favorites | `GET /favorites` | Get user's favorited cars |
| Favorites | `POST /favorites` | Add/remove favorite |
| Search History | `GET /search-history` | Get saved searches |
| Referral | Referral APIs | Referral program data |

### Auth Flow

```
Customer wants to buy/track
    │
    ▼
AuthPopupV2 shows login modal
    │
    ├── New user: Enter phone → OTP sent → Verify → Account created
    └── Existing user: Enter phone → OTP sent → Verify → Logged in
    │
    ▼
Token stored → all subsequent API calls include auth token
```

---

## 5. Finance Applications

Finance operations connect to Ta7akum for bank applications.

### API Endpoints

| Frontend File | Endpoint | Purpose |
|--------------|----------|---------|
| `freeFinance/postUserInfo.ts` | `POST /finance/user-info` | Submit user personal info |
| `freeFinance/api__postUserWorkInfo.ts` | `POST /finance/work-info` | Submit employment info |
| `freeFinance/api__getFinancePostData.ts` | `GET /finance/post-data` | Get finance-specific car data |
| `freeFinance/getFinanceUploadDocuments.ts` | Upload APIs | Upload finance documents |
| `freeFinance/api__deleteFinanceOrder.ts` | `DELETE /finance/order` | Cancel finance application |
| `finance-eligibility/api__checkFinanceEligibility.ts` | `POST /finance/check-eligibility` | Check if user is eligible |
| `arib/api__createArib.ts` | `POST /arib/create` | Create Arib finance application |
| `arib/api__aribSendOtp.ts` | `POST /arib/send-otp` | Arib OTP |
| `arib/api__verifyAribOtp.ts` | `POST /arib/verify-otp` | Verify Arib OTP |
| `arib/api__createAribOrder.ts` | `POST /arib/create-order` | Submit to banks |
| `arib/api__getOrderDetails.ts` | `GET /arib/order-details` | Arib order status |

---

## 6. BNPL (Buy Now, Pay Later)

### Tamara, Amwal, and Tabby APIs

| Frontend File | Endpoint | Purpose |
|--------------|----------|---------|
| `checkout/bnpl/amwal/api/amwalApi.ts` | `POST /amwal/create-checkout-session` | Create Amwal checkout |
| `checkout/bnpl/amwal/api/amwalApi.ts` | `POST /amwal/cancel-order` | Cancel Amwal order |
| `checkout/bnpl/amwal/api/amwalApi.ts` | `GET /amwal/order-status` | Check Amwal status |
| `checkout/bnpl/tabby/api/tabbyApi.ts` | `POST /tabby/create-checkout-session` | Create Tabby checkout |
| `checkout/bnpl/tabby/api/tabbyApi.ts` | `POST /tabby/cancel-order` | Cancel Tabby order |
| `tabby/tabby.ts` | Tabby APIs | Tabby eligibility |
| `tabby/tabbyRemainingPayment.ts` | Tabby remaining | Tabby remaining balance |
| `amwal/amwalRemainingPayment.ts` | Amwal remaining | Amwal remaining balance |
| `TamaraFinanceContext.tsx` | Tamara APIs | Tamara checkout flow |

---

## 7. Sell Your Car

### API Endpoints (via `syarah_v1`)

| Frontend File | Endpoint | Purpose |
|--------------|----------|---------|
| `sell-my-car/index.ts` | Sell APIs | Sell car form submission |
| `sell-trade-v2/api/GetSellTradeList.ts` | `GET /sell-trade/list` | List user's sell requests |
| `sell-trade-v2/api/GetSellTradeList.ts` | `POST /sell-trade/cancel` | Cancel sell request |

> **Note**: Most sell/trade APIs go through `erpFetcher` (ERPNext). See [ERPNext Integration](./erpnext.md).

---

## 8. Other Business APIs

| Frontend File | Endpoint | Purpose |
|--------------|----------|---------|
| `contact/contact-us.ts` | Contact APIs | Submit contact form |
| `contact/working-hours.ts` | `GET /working-hours` | Check if within business hours |
| `consent/consentApi.ts` | Consent APIs | Terms, privacy policy content |
| `promoCode/personalizedPromoCodeApi.ts` | Promo APIs | Personalized promo codes |
| `refferal/refferal.ts` | Referral APIs | Referral program |
| `saved-search/api__saveSearch.ts` | `POST /save-search` | Save search query |
| `saved-search/api__getSavedSearchList.ts` | `GET /saved-searches` | List saved searches |
| `saved-search/api_deleteSavedSearchRecord.ts` | `DELETE /saved-search` | Delete saved search |
| `trend/trend.ts` | Trend APIs | Trending cars/searches |
| `cars-service-centers/cars-services-centers.ts` | Service center APIs | Service center locator |
| `checkout/dhamen/api.ts` | `POST /dhamen/form`, `POST /dhamen/validate`, `POST /dhamen/submit`, `POST /dhamen/respond` | **Dhamen insurance** — form, validation, submission, offer response |
| `fullPageApis/offers.ts` | Offers APIs | Special offers page |

---

## 9. Build-Time Data Fetching (CMS)

**Script**: `scripts/build-external-data.js`  
**Command**: `npm run build-external-data`

| Function | Source | What It Provides |
|----------|--------|-----------------|
| `fetchTranslations()` | CMS `/translations` | All UI text (AR + EN) |
| `fetchBanners()` | CMS `/banners` | Homepage + section banners |
| `fetchWebsiteSettings()` | CMS `/website-settings` | Global site configuration |
| `fetchFeatureFlags()` | CMS `/feature-flags` | Feature toggle flags |
| `fetchLandingPages()` | CMS `/landing-pages` | Dynamic marketing pages |
| `fetchSeoData()` | CMS `/seos` | Per-page SEO metadata |
| `fetchFinancingData()` | CMS `/financings` | Finance product info |
| `fetchFinancingCalculatorTerms()` | CMS `/finance-calculator-terms` | Calculator terms |
| `fetchFinanceCalculatorData()` | API `/finance-calculator-eligible-trims` | Eligible trims for calculator |
| `fetchFinanceEligibilityData()` | API `/finance-eligibility-forms` | Finance form config |
| `fetchRequiredDocuments()` | CMS `/required-documents` | Docs needed per order type |
| `fetchSellTradeTerms()` | CMS `/sell-trade-terms` | Sell/trade T&C |
| `fetchVideos()` | CMS `/videos` | Marketing/help videos |
| `fetchFrontEndLookups()` | V1 `/site/make-model-extension` | Make/model hierarchy |
| `fetchERPLookups()` | ERP API | ERP reference data |
| `fetchERPCitiesFinal()` | ERP `cities_with_areas_final` | Inspection cities |
| `fetchUrlsStaticRedirects()` | API `/urls-static-redirects` | URL redirect map |
| `fetchAribLookUps()` | CDN | Arib bank & work lists |
| `fetchCarCatalogData()` | CDN | Full car catalog |

---

## 10. Admin Settings → Frontend Mapping

| Ta7akum Section | Frontend Effect |
|----------------|----------------|
| **Cars Admin → Inventory** | Which cars appear in search, are bookable |
| **Cars Admin → Price Config** | Displayed prices, VAT, discounts |
| **Cars Admin → SADDAD Config** | SADDAD payment option + bill expiry |
| **Cars Admin → VAS Config** | Add-on offers (warranty, insurance) |
| **Online Cars Admin → All Orders** | Order status reflected in tracking |
| **Online Cars Admin → Auto-Assign** | Which agent gets an order |
| **Finance → Calculator Config** | Calculator eligible trims + terms |
| **Content → Banners** | Homepage + section banners |
| **Content → Feature Flags** | Feature toggles (on/off sections, A/B tests) |
| **Content → Landing Pages** | Dynamic marketing pages |
| **Content → Translations** | All UI text (AR/EN) |
| **Content → SEO** | Per-page title, description, OG tags |
| **Content → Automated Messaging** | SMS/WhatsApp/email per status change |
| **Settings → Website Settings** | Global config (deposit amounts, contact info) |
| **Settings → URL Redirects** | Static URL redirects |

---

> **Related docs**: [Admin to Frontend Map](../09-admin-to-frontend-map/) · [ERPNext Integration](./erpnext.md) · [Payment Gateways](./payment-gateways.md)
