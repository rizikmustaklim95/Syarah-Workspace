# Syarah.com Frontend — Platform Overview & Architecture

> **Platform**: syarah.com (Arabic) / syarah.com/en (English)  
> **Purpose**: Saudi Arabia's primary online car marketplace — browse, buy (cash/finance/BNPL), and sell cars  
> **Users**: Car buyers, car sellers, finance applicants, and returning customers  
> **Last Verified**: April 2026 (verified against codebase)

---

## What This Platform Does

Syarah.com is the customer-facing website where Saudi car buyers and sellers complete their entire journey online. It serves as the front door to the Syarah ecosystem — every car listing, every checkout, every order tracking page runs through this React-based web application. The site is fully bilingual (Arabic and English), optimized for search engines, and designed to work both as a standalone website and as an embedded web layer inside the Syarah mobile app.

### Customer Journeys

| Journey | Key Steps |
|---------|-----------|
| **Buy a Car (Cash)** | Browse → Filter → View Details → Checkout → Pay Deposit → Track Order → Delivery |
| **Buy a Car (Finance)** | Browse → Calculate Installments → Check Eligibility → Apply to Banks → Approval → Delivery |
| **Buy Now, Pay Later** | Browse → Select BNPL Provider (Tamara/Tabby/Amwal) → Apply → Approval → Delivery |
| **Sell Your Car** | Enter Car Details → Get Instant Valuation → Schedule Inspection → Accept Offer → Get Paid |

### User Types

| User | What They Can Do |
|------|-----------------|
| **Anonymous Visitor** | Browse cars, search/filter, compare, view prices, use finance calculator |
| **Registered Customer** | Everything above + purchase, track orders, upload documents, save favorites, submit reviews |
| **Seller** | Submit car for sale, get valuation, schedule inspection, accept/reject offers |
| **Affiliate** | Register via Trackier portal, earn commissions on referred purchases |

---

## Bilingual System

The website operates in two languages with completely separate content, layout direction, and SEO metadata.

| Aspect | Arabic | English |
|--------|--------|---------|
| **URL Structure** | `syarah.com/` (primary) | `syarah.com/en/` |
| **Layout Direction** | Right-to-Left (RTL) | Left-to-Right (LTR) |
| **SEO Metadata** | Separate Arabic titles, descriptions, OG tags | Separate English titles, descriptions, OG tags |
| **Default** | ✅ Yes (Saudi audience) | Secondary |
| **URL Routing** | Every route exists at its base path | Every route is duplicated with `/en` prefix |

The language system is deeply built into the routing layer. When the application loads its routes, every single route path is automatically duplicated: once at the original path and once with `/en` prepended. For example, `/car/12345` and `/en/car/12345` both exist — the language prefix tells the system which translation set to load.

### Translation Architecture

Translations are organized into **36 namespace files**, each covering a specific section of the website:

| Category | Namespaces |
|----------|------------|
| **Navigation** | `web_header`, `web_footer`, `web_aside_menu` |
| **Core Pages** | `web_home`, `web_search`, `web_post_view` |
| **Purchase Flows** | `web_checkout_cash`, `web_checkout_finance`, `web_pre_checkout` |
| **Tracking** | `web_tracking`, `web_tracking_finance` |
| **User** | `web_auth`, `web_user_account`, `web_favorite` |
| **Sell/Trade** | `web_sell_trade`, `web_survey` |
| **Content** | `web_about_us`, `web_services`, `web_service_centers`, `web_city`, `web_car_show_rooms`, `financing_page`, `web_trend`, `web_offers`, `web_404` |
| **Features** | `web_limited_availability`, `car_comparison`, `saved_search`, `new_arrivals`, `web_affiliate_program`, `validations` |
| **Other** | `web_common`, `web_mozon`, `web_Schedule`, `web_edit_post`, `web_finance_order_refund` |

Translations are loaded at build time from the Ta7akum admin panel and compiled into the application bundle, which means changing a translation requires a new deployment.

---

## Page Layout Structure

Every page on the website is wrapped in a common layout system that provides a consistent header, footer, and navigation experience. The layout adapts based on three conditions: whether the user is on mobile or desktop, whether the page is being viewed inside the mobile app (webview mode), and whether the user is logged in.

### Desktop Layout

On desktop screens, the layout consists of:
- **Header** — contains the Syarah logo, main navigation links, search bar (on some pages), language switcher, and user account menu. The header can be configured per-page: some pages show the full search bar, others show a simplified header, and the checkout pages show a minimal header with no navigation links.
- **Main Content Area** — the page-specific content.
- **Footer** — company information, navigation links (configured from Ta7akum admin), social media links, and legal disclaimers.
- **Side Menu (Aside)** — a slide-out navigation drawer that appears when the user clicks the hamburger menu. Contains all navigation categories, language switch, and login/logout options.
- **Contact Us Popup** — a floating help button that appears on most pages after the first user interaction. Opens a contact form or WhatsApp link.

### Mobile Layout

On mobile screens, the layout adds:
- **Download App Banner** — a sticky banner at the top encouraging users to download the Syarah mobile app. This banner is hidden when the site is viewed inside the mobile app's webview.
- **Mobile Footer** — a simplified footer optimized for smaller screens.
- **Navigation Bar (NavBar)** — a fixed bottom navigation bar with quick-access buttons. This bar is hidden when the car comparison bar is active (since they occupy the same screen position).

### Webview Mode

When the website is loaded inside the Syarah mobile app, the system detects this via the `useIsWebView` hook and applies several changes:
- The header, footer, and navigation bar are hidden (the mobile app provides its own native navigation).
- A CSS class `webview` is added to the page container to allow webview-specific styling.
- Pages that are not marked as `webViewSupported` in the route configuration will automatically close the webview screen and return the user to the native app. This is a protection mechanism — if a user somehow navigates to a page that shouldn't be in a webview, the app gracefully handles it.
- Navigation between pages may use deep links (`app://close`) instead of standard browser navigation.

Twenty-four routes are marked as webview-supported, meaning they can render inside the mobile app:

| Category | Webview-Supported Pages |
|----------|------------------------|
| **Authentication** | Login, Signup |
| **Checkout** | Payment step, Payment success/failure, PayLink |
| **BNPL** | Tamara (all 3 result pages), Tabby (all 5 result pages), Amwal (status page) |
| **Remaining Payment** | Remaining payment, Tabby/Tamara/Amwal remaining payment results |
| **Tracking** | Tracking landing, Tracking details (cash + finance), Return wizard |
| **Finance** | Arib finance form, Finance calculator (dedicated webview), Finance rejection |
| **Sell/Trade** | Sell My Car form, Sell/Trade landing, Payment failed, Sell trade terms |
| **User** | Survey/NPS |
| **Content** | FAQ, Reviews/Feedback, About Us, Services, Contact, Privacy/Terms, Schedule, Car Info |

---

## Complete Route Map

The application has **65+ unique route paths** that map to around 50 distinct page components. Here is the complete inventory, organized by customer journey:

### Browsing & Discovery

| URL Pattern | Page | Auth Required | SSR Data |
|-------------|------|:---:|:---:|
| `/` | Homepage V2 | No | ✅ Full page + SEO |
| `/autos` | All Cars (Autos) | No | ✅ Full page + SEO |
| `/autos/new-cars` | New Cars | No | ✅ Full page + SEO |
| `/autos/used-cars` | Used Cars | No | ✅ Full page + SEO |
| `/autos/:make` | Cars by Make | No | ✅ Full page + Headers + SEO |
| `/autos/:make/:model` | Cars by Make & Model | No | ✅ Full page + Headers + SEO |
| `/autos/:make/:model/:year` | Cars by Make, Model & Year | No | ✅ Full page + Headers + SEO |
| `/years`, `/years/:year`, `/years/:year/:make` | Cars by Year | No | ✅ Full page + Headers + SEO |
| `/filters`, `/filters/*`, `/deal/:dealId` | Search with Filters / Deals | No | ✅ Full page + Headers |
| `/car/:id`, `/cardetail/:id` | Car Detail Page | No | ✅ Full page + Headers + SEO |
| `/car/similar-cars/:postId` | Similar Cars | No | — |
| `/car-info/:id` | Car Info (Webview) | No | ✅ Full page |
| `/report/:id` | Inspection Report | Yes | ✅ Full page + Headers |
| `/tracking-report/:id` | Tracking Inspection Report | Yes | ✅ Full page |
| `/compare` | Car Comparison (legacy) | No | ✅ Headers + SEO |
| `/site/car-compare` | Car Comparison (new) | Yes | ✅ SEO |
| `/site/recently-viewed` | Recently Viewed Cars | No | ✅ SEO |
| `/site/new-arrivals` | New Arrivals | No | ✅ SEO |
| `/trend` | Trends | No | ✅ Full page + Headers + SEO |
| `/trend/:permalink` | Single Trend | No | ✅ Full page + Headers + SEO |
| `/site/recommendation-list` | Recommendation List | No | ✅ SEO |
| `/site/saved-search` | Saved Searches | Yes | ✅ SEO |
| `/car-prices`, `/car-prices/*` | Car Prices Guide (SEO) | No | ✅ Full page + SEO |

### Purchase Flow (Cash)

| URL Pattern | Page | Auth Required |
|-------------|------|:---:|
| `/pre-checkout/:postId` | Pre-Checkout (car check + login) | No |
| `/checkout/shop-apply` | Checkout Step 1 — Customer Info | No |
| `/checkout/create-araboon` | Checkout Step 2 — Payment | Yes |
| `/payedsuccess` | Payment Success | No |
| `/payedfailed` | Payment Failed | No |
| `/process-payment-moyasar-callback` | Moyasar Payment Processing | No |
| `/paylink/:uuid` | Agent-Generated Pay Link | No |
| `/remaining-payment/:id` | Remaining Payment | No |

### Purchase Flow (Finance)

| URL Pattern | Page | Auth Required |
|-------------|------|:---:|
| `/financing`, `/تقسيط-سيارات` | Financing Landing (SEO page) | No |
| `/financing/calculator` | Finance Calculator | No |
| `/finance-calculator-webview/:id` | Finance Calculator (in-app webview) | No |
| `/site/finance-eligibility` | Finance Eligibility Check | No |
| `/site/finance-eligibility/disqualified` | Finance Disqualified | No |
| `/finance-apply-free/:id` | Free Finance Application | No |
| `/finance-apply-arib` | Arib Finance Application | No |
| `/finance/rejected` | Finance Rejected | No |
| `/finance-remaining-payment/:order_uuid` | Finance Remaining Payment | Yes |

### BNPL (Buy Now, Pay Later)

| URL Pattern | Provider | Page |
|-------------|----------|------|
| `/finance-apply-tamara` | Tamara | Application Form |
| `/finance-apply-tamara/payment-success` | Tamara | Payment Success |
| `/finance-apply-tamara/payment-failed` | Tamara | Payment Failed |
| `/finance-apply-tamara/payment-cancel` | Tamara | Payment Cancelled |
| `/finance-apply-tabby` | Tabby | Application Form |
| `/finance-apply-tabby/payment-success` | Tabby | Payment Success |
| `/finance-apply-tabby/payment-failed` | Tabby | Payment Failed |
| `/finance-apply-tabby/payment-cancel` | Tabby | Payment Cancelled |
| `/finance-apply-tabby/payment-cancel-exceeds-limit` | Tabby | Amount Exceeds Limit |
| `/finance-apply-tabby/payment-cancel-low-limit` | Tabby | Amount Below Minimum |
| `/finance-apply-amwal` | Amwal | Application Form |
| `/finance-apply-amwal/payment-status` | Amwal | Payment Status |
| `/remaining-payment/tamara/*` | Tamara | Remaining Payment (success/failed/cancel) |
| `/remaining-payment/tabby/*` | Tabby | Remaining Payment (success/failed/cancel) |
| `/remaining-payment/amwal/payment-status` | Amwal | Remaining Payment Status |

### Post-Purchase

| URL Pattern | Page | Auth Required |
|-------------|------|:---:|
| `/tracking-landing` | Order Tracking Landing | Yes |
| `/tracking-checkout-details/:orderId` | Cash Order Tracking | Yes |
| `/tracking-checkout-details/:orderId/:stepNum` | Cash Order Step Detail | Yes |
| `/tracking-checkout-details/view-all-offered-doc/:orderId` | All Offered Documents (Cash) | Yes |
| `/tracking-finance-details/:orderId` | Finance Order Tracking | Yes |
| `/tracking-finance-details/:orderId/:stepNum` | Finance Order Step Detail | Yes |
| `/tracking-finance-details/view-all-offered-doc/:orderId` | All Offered Documents (Finance) | Yes |
| `/tracking-return-wizard/:order_uuid` | Return Request Wizard | Yes |
| `/orders/customer-survey/:order_id/*` | Post-Purchase NPS Survey | Yes |
| `/orders/customer-cancelled-survey/:order_id/*` | Cancelled Order Survey | Yes |

### Sell/Trade

| URL Pattern | Page | Auth Required |
|-------------|------|:---:|
| `/sell-trade`, `/site/sell-my-car-landing` | Sell/Trade Landing V2 | No |
| `/site/sell-my-car`, `/site/sell-trade-form` | Sell My Car Form | No |
| `/site/price-offer/:request_id` | Price Offer Flow | No |
| `/site/sell-trade-terms` | Sell/Trade Terms & Conditions | No |
| `/site/sell-my-car/payment-failed/:request_id` | Sell My Car Payment Failed | Yes |
| `/site/sell-my-car/rejected` | Sell My Car Rejected | No |
| `/schedule/:request_id` | Schedule Appointment | No |

### Account & User

| URL Pattern | Page | Auth Required |
|-------------|------|:---:|
| `/user/signup/*`, `/user/login/*` | Authentication (Login/Signup) | No |
| `/user/account` | User Dashboard | Yes |
| `/user/favorite` | Favorites/Wishlist | Yes |
| `/user/account/my-info` | Personal Information | Yes |
| `/user/account/my-info/edit-name` | Edit Name | Yes |
| `/user/account/my-info/edit-mobile` | Edit Phone | Yes |
| `/referral/:id` | Referral Dashboard | Yes |
| `/referral-list/:id/:listType` | Referral List | Yes |
| `/site/unsubscribe-interest` | Unsubscribe from Notifications | No |

### Content & Marketing

| URL Pattern | Page | Auth Required |
|-------------|------|:---:|
| `/about-us` | About Us | No |
| `/about-us/services` | Services | No |
| `/contact-us` | Contact Us | No |
| `/faq` | FAQ | No |
| `/feedback` | Customer Reviews | No |
| `/privacy-policy`, `/terms` | Legal Pages | No |
| `/car-showrooms` | Car Showrooms Directory | No |
| `/city` | All Cities | No |
| `/city/:cityName` | Single City | No |
| `/service-centers` | Service Centers | No |
| `/service-centers/filters` | Service Centers Filters | No |
| `/offerspage` | Mobile Offers | No |
| `/lp/*` | Dynamic Landing Pages | No |
| `/تسويق_بالعمولة`, `/network` | Affiliate Program | No |
| `/embed/filters` | Embedded Filters (external) | No |
| `/site/dhamen/:uuid` | Dhamen Extended Warranty | No |

---

## Feature Flags & A/B Tests

The platform uses a comprehensive flag system to control feature availability without code deployments. Flags are configured in the Ta7akum admin panel and read at build time or runtime once compiled.

### Feature Flags (15 flags)

These are on/off switches that enable or disable specific features for all users:

| Flag | What It Controls |
|------|-----------------|
| `FF_CHAT_BOT` | Enables the chat bot widget on the website |
| `FF_ENABLE_MULTI_LIST_GALLERY` | Activates the multi-list image gallery format on car listing cards |
| `FF_ENABLE_MULTI_LIST_GALLERY_IOS_SWIPE` | Enables iOS-specific swipe gestures within the multi-list gallery |
| `FF_ENABLE_APPOINTMENT_NAVIGATION` | Allows step-by-step navigation in the appointment scheduling flow |
| `FF_APPOINTMENT_RESCHEDULE_AUTO_SELECT_FIRST_DAY` | When rescheduling an appointment, automatically selects the first available day instead of requiring manual selection |
| `FF_RECOMMENDATION_ENABLED` | Shows the personalized car recommendation carousel on the homepage |
| `FF_ENABLE_PAYMENT_SERVICE_INTEGRATION` | Enables the payment service integration layer (controls whether payments route through the centralized payment service) |
| `FF_CARS_PRICES_ENABLED` | Enables the Car Prices SEO guide pages (`/car-prices/*`) |
| `FF_DISABLE_NEW_CAR_CARD` | Disables the new car listing card design (reverts to the original card style) |
| `FF_ARIB_ENABLED` | Master switch for the Arib finance engine — controls whether the finance application flow is available |
| `FE_CUTOMIZED_PROMO_CODE` | Activates the personalized promo code system (the exit-intent pop-ups that offer discounts when a customer appears about to leave) |
| `FF_VIRTUAL_IBAN` | Enables the Virtual IBAN payment option (bank transfer via a dedicated virtual account number) |
| `FF_ENABLE_LOCATION_SELECTION` | Enables the enhanced location selection picker in relevant flows |
| `FF_SELL_TRADE_ESTIMATED_PRICE` | Shows an estimated price range to customers in the Sell/Trade flow before they complete the full valuation |
| `FF_ENABLE_TAMRA_WIDGET` | Enables the Tamara BNPL widget on the car detail page and checkout |

### A/B Test Flags (5 flags)

These flags are used for split testing — they route different users to different experiences:

| Flag | What It Tests |
|------|--------------|
| `AB_SHOW_FINANCE_ELIGIBILITY` | Tests the impact of showing vs. hiding finance eligibility checks before the full application |
| `AB_PAYMENT_CHECKOUT.COM` | Routes card payments through Checkout.com instead of the default payment provider |
| `AB_PAYMENT_MOYASAR` | Routes card payments through Moyasar — used in combination with the Checkout.com flag for payment gateway A/B testing |
| `AB_FINANCE_UX_ENHANCEMENT` | Controls enhanced styling and UX improvements in the finance flow. Currently always ON (hard-coded to add the CSS class on every page load) |
| `AB_SELL_MY_CAR_V3` | Tests the V3 version of the Sell My Car flow link and entry point |

---

## MiniApps Architecture

The codebase uses a pattern called "MiniApps" — self-contained feature modules that can be loaded and rendered independently across multiple pages. Each MiniApp has its own state management, UI components, and business logic. There are 14 MiniApps:

| MiniApp | What It Does | Where It Appears |
|---------|-------------|-----------------|
| **auth** | Complete authentication system — OTP login, session management, token handling | Global (AuthContext wraps entire app) |
| **CarCompare** | Side-by-side car comparison — selecting cars, comparison bar at bottom of screen, comparison table | Search results, Car detail |
| **Installment-calculator** | Interactive monthly payment calculator — adjust price, down payment, tenure | Car detail, Finance pages |
| **customized_promo_codes** | Exit-intent promotional system — tracks user drop-off behavior and presents personalized discount codes | Global (runs on all pages when enabled via feature flag) |
| **RemainingPaymentComponent** | Handles remaining balance payments for orders after initial deposit | Tracking pages, Remaining payment page |
| **CurrencyFont** | Custom number/currency formatting for Arabic and English | Used across all price displays |
| **Disclaimer** | Legal disclaimer notices and modals | Checkout, Finance flows |
| **EligibilityComponent** | Finance pre-qualification form and results display | Finance eligibility page |
| **NeedHelp** | Floating help/support widget | Various pages |
| **NewArrivalsNotification** | Push notification prompt for new car arrivals matching saved criteria | Home, Search |
| **RecentlyViewedContext** | Manages locally-stored browsing history of viewed cars | Home (carousel), Recently Viewed page |
| **SyarahLabs** | Debug/diagnostics panel — only visible when `SHOW_DEBUG_INFO` is true (non-production) | All pages (debug mode only) |
| **Tamweel** | Shared financing/installment calculation logic | Car detail, Finance pages |
| **VideoRenderer** | Video playback component for car videos | Car detail (global renderer) |

---

## Context Providers

The application uses React Context providers to share data between components that participate in complex multi-step flows. Each provider manages a specific domain of data and is attached to routes that need it:

| Context Provider | Purpose | Pages That Use It |
|-----------------|---------|-------------------|
| **AuthContext** | User session, login state, OTP management | Global (wraps entire application) |
| **CheckoutOrderContext** | Order data during the checkout flow (car, customer, payment) | Pre-checkout, Shop-Apply, Payment, Success/Failure |
| **PostDetailsContext** | Car detail data (specs, photos, pricing, inspection) | Car Detail, Car Info, Inspection Report |
| **TamaraFinanceContext** | Tamara BNPL checkout session data | Tamara application page |
| **TabbyFinanceContext** | Tabby BNPL checkout session data | Tabby application page |
| **AmwalFinanceContext** | Amwal BNPL checkout session data | Amwal application page |
| **PriceOfferContext** | Sell/Trade price offer flow data (car details, valuation, customer info) | Price Offer page |
| **DhamenContext** | Extended warranty selection and pricing data | Dhamen warranty page |
| **ConsentContext** | PDPL privacy consent state and versioning | Global (consent modal) |
| **LanguageContext** | Current language (AR/EN) and direction (RTL/LTR) | Global |
| **LocationContext** | User's selected location/city | Global |
| **IsMobileContext** | Device type detection (mobile vs. desktop) | Global |
| **FullPageContext** | SSR full-page data shared between layout and page components | Global |
| **ScreenNavigationContext** | Multi-step flow navigation (step forward, step back, progress tracking) | Multi-step forms (sell/trade, checkout) |
| **SellCarDataContext** | Sell/Trade flow data across steps | Sell My Car form |
| **ClarityContext** | Microsoft Clarity analytics session management | Global |
| **AribFinanceContext** | Arib finance engine multi-step application data | Arib finance pages |

---

## Server-Side Rendering (SSR)

The application uses Razzle for server-side rendering, meaning most pages are pre-rendered on the server before being sent to the browser. This is critical for two reasons: **SEO** (search engines can see fully rendered content) and **performance** (users see content faster).

Each route can define three types of server-side data loading:

| Function | When It Runs | What It Does |
|----------|-------------|-------------|
| `getFullPageData` | On server before render | Fetches the complete page data from Ta7akum/ERPNext APIs. This includes all car data, homepage sections, search results — everything the page needs to render. |
| `getSeoData` | On server before render | Generates SEO metadata (title tag, meta description, Open Graph tags) based on the page content and language. |
| `getHeaderTags` | On server before render | Generates additional HTML header tags (canonical URLs, hreflang tags, structured data). |

Pages with `getFullPageData` load significantly faster because all content is available immediately — no client-side loading spinners needed for the initial view. Pages without it show a loading state while data is fetched from the browser.

---

## Authentication Architecture

The authentication system deserves special attention because it affects many flows across the site.

When `shouldAuth` is set to `true` on a route, the application automatically redirects unauthenticated users to the signup/login page. The redirect includes a `returnTo` parameter so that after successful login, the user is sent back exactly where they were trying to go, and a `referralLocation` parameter for analytics tracking (e.g., "order_tracking" or "user-account").

Authentication is fully initialized before any page content renders. The `isAuthInitialized()` check in the App component shows a loading spinner until auth state is confirmed. This prevents the common flash of unauthenticated content.

The auth system is one of the MiniApps (`_MiniApps/auth/`), which means it's self-contained with its own context provider, cookie management, and UI components.

---

## Privacy & Consent

The application includes a PDPL (Personal Data Protection Law) consent management system. A `ConsentModal` overlay appears when the user's consent state requires an update — this is a blocking overlay that the user must interact with before accessing the website.

The consent system:
- Is version-tracked — each consent version is recorded via API.
- Appears only when the user hasn't consented to the current version.
- Blocks all interaction until consent is provided.
- Is backed by the `/consent` API module for server-side storage.

---

## Global Components

Several systems run on every page, independent of the current route:

| Component | What It Does |
|-----------|-------------|
| **GlobalPromoManager** | The exit-intent promo code system. When enabled (via `FE_CUTOMIZED_PROMO_CODE` flag), it tracks user behavior on all pages and presents personalized discount pop-ups when drop-off behavior is detected. Runs in "auto" display mode at the bottom of the screen. |
| **VideoRenderer** | A global video player that can be triggered from any page. Car detail pages use it for car walkthrough videos. |
| **ConfirmPopup** | A reusable confirmation dialog used across the app for destructive actions (cancel order, remove favorite, etc.). |
| **TamaraProvider** | Wraps the entire routing system with Tamara's BNPL SDK, making the Tamara widget available on any page. Configured with Tamara's public key, the current language, country (SA), and environment (production/sandbox). |
| **ConsentModal** | The PDPL privacy consent overlay described above. |
| **SyarahLabs** | A diagnostics panel only visible in debug mode — used by developers for testing feature flags, API delays, and environment configuration. |
| **Toaster/SonnerToast** | Toast notification systems for success/error messages. |
| **Unbxd Analytics** | Visitor tracking call fires on initial app load — registers the visit in Unbxd's analytics system. |
| **Sentry** | Error tracking initialized on every page load via the `useSentry` hook. |

---

## Platform Connections

The frontend connects to multiple backend systems and third-party services. Here is the complete API module inventory — each module in the `src/apis/` directory represents a distinct integration:

| API Module | External Service | What It Does |
|-----------|-----------------|-------------|
| `home/` | Ta7akum | Homepage sections (hero banners, deals, FAQs, testimonials) |
| `search/` | Unbxd | Car search queries, filters, autocomplete suggestions |
| `posts/` | Ta7akum | Car listing data, specs, photos, pricing |
| `checkout/` | Ta7akum | Order creation, payment session initiation |
| `customer/` | Ta7akum | User profile, login/signup, OTP management |
| `orders/` | Ta7akum | Order management, status queries |
| `orderTracking/` | Ta7akum | Real-time order tracking data |
| `compare/` | Ta7akum | Car comparison data |
| `finance-eligibility/` | Ta7akum + Arib | Pre-qualification checks |
| `freeFinance/` | Arib | Full finance application flow |
| `arib/` | Arib | Arib-specific finance operations |
| `tamara/` | Tamara | BNPL checkout sessions and status |
| `tabby/` | Tabby | BNPL checkout sessions and status |
| `amwal/` | Amwal | BNPL checkout sessions and status |
| `promoCode/` | Ta7akum | Promo code validation and discount calculation |
| `sell-my-car/` | ERPNext | Sell car request submission |
| `sellTradeForm/` | ERPNext | Sell/Trade form data |
| `price-offer/` | ERPNext | Price offer valuation |
| `scheduleApis/` | ERPNext | Appointment scheduling (available days, time slots, booking) |
| `reviews/` | Ta7akum | Customer reviews and ratings |
| `refferal/` | Ta7akum | Referral code management and rewards |
| `saved-search/` | Ta7akum | Saved search criteria and notifications |
| `recentlyViewed/` | Client-side | Recently viewed car IDs (localStorage) |
| `searchHistory/` | Client-side | Search query history |
| `cars-service-centers/` | Ta7akum | Service center directory data |
| `trend/` | Ta7akum | Trending cars and search data |
| `contact/` | Ta7akum | Contact form submission |
| `consent/` | Ta7akum | PDPL consent versioning and acceptance |
| `survey/` | Ta7akum | Post-purchase NPS survey data |
| `assets/` | CDN | Static asset URLs |
| `fullPageApis/` | Multiple | Consolidated full-page data fetching for SSR |

---

## Error Handling

The application handles errors at multiple levels:

1. **Route-Level 404** — Any unmatched URL renders the 404 page. The 404 component provides helpful navigation back to the homepage and a search bar.
2. **Sentry Integration** — JavaScript errors on both the client (browser) and server (SSR) are captured by Sentry. Errors are categorized by severity, frequency, and affected users.
3. **API Error Handling** — A centralized Axios instance (`common/axiosInstance.ts`) handles API failures, including automatic retries, timeout management, and user-friendly error messages.
4. **Webview Fallback** — When a non-supported page is loaded in webview mode, the system attempts to close the webview screen via the JavaScript interface. If that fails, it falls back to a direct URL redirect (`app://close`).

---

> **Next**: [Discovery & Search →](./02-discovery-and-search.md)
