# Abandoned & Funnel Drop-off Events

These are new events that don't exist today. Each fires when a user starts an action but leaves without completing it.

**Abandoned** means that the user has reached a step but made no action within 30 minutes (session timeout), exited the page (pressed back button, closed the tab, or closed the browser).

---

## TITLE: [Frontend] Implement Abandoned Funnel Events on Web

### Description
> As the marketing team, we need abandoned funnel events tracked on the website so that we can measure drop-off rates and retarget users who didn't complete key actions.

These are **new events** that don't exist today. Each fires when a user starts an action but leaves without completing it.

**Abandoned** means: user made no action within 30 minutes (session timeout), exited the page (pressed back button, closed the tab, or closed the browser).

**Event definitions:**

#### 1. `contact_us_abandoned`
- **Trigger**: User taps/clicks **"Call Us To Book" / "اتصل بنا للحجز"** on the car detail page but does NOT choose WhatsApp or Call number
- **Where in code**: Car detail page → "Call Us To Book" CTA button → WhatsApp or Call number
- **Note**: Car details (`post_make`, `post_model`, etc.) are NOT on the `online_contact` event — pull from page context
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_year`, `post_condition`, `post_price`, `contact_type`, `contact_location`, `referral_location`

#### 2. `lead_abandoned`
- **Trigger**: User starts a **finance order after checkout** but does NOT complete the financing process
- **Flow**: User clicks "Finance It" on car detail page → goes through `checkout` → enters finance eligibility → starts application → **leaves without submitting**
- **Related existing events**: the abandonment happens between `checkout` and `finance_form_submit` or between `finance_form_submit` and `finance_order_submit`
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `inventory_type`, `booking_type`, `finance_type`, `last_completed_step` (which step they dropped at)

#### 3. `add_to_cart_abandoned`
- **Trigger**: User **books a car** (`book_car` event fires) but does NOT proceed further in the funnel
- **Related existing event**: `book_car` (fires on booking) — abandonment = `book_car` happened but no `checkout` followed
- **Where in flow**: Car detail page → user books the car → leaves without going to checkout
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `post_exterior_color`, `inventory_type`, `is_finance`, `is_tamara`, `is_tabby`, `is_amwal`, `marketing_theme`

#### 4. `add_to_wishlist_still`
- **Trigger**: User adds a car to **favorites** (`add_favorite`) but does NOT complete a purchase within 7 days
- **Related existing event**: `add_favorite` — user saved a car but never reached `cash_order_submit` or any order submit within 7 days
- **Implementation**: This is NOT a real-time frontend event. Requires a **backend scheduled job** that checks users who favorited a car 7 days ago but didn't purchase. Car details (`post_make`, `post_model`, etc.) must be looked up from the database using the `post_id` stored in the original `add_favorite` event.
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_year`, `post_condition`, `post_price`

#### 5. `start_checkout_abandoned`
- **Trigger**: User enters the **checkout page** and starts filling in their info (name, phone, national ID, city) but does NOT proceed to payment
- **Flow**: Cash funnel: Click "Buy Cash" or "Finance" → `checkout` event → Step 1: Customer Info → user leaves without reaching Step 2 (payment) or filling "معلومات العمل / work information"
- **Related existing events**: `checkout` fires at entry — abandonment = `checkout` happened but no `cash_form_submit` or `finance_form_submit` followed
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `post_exterior_color`, `inventory_type`, `booking_type`, `from_finance_calculator`, `referral_location`

#### 6. `add_payment_info_abandoned`
- **Trigger**: User **submits the payment form** (`cash_form_submit` fires) but does NOT complete the down payment (no `cash_order_submit`)
- **Flow**: Checkout Step 2 → user selects payment method → submits → payment is attempted but not completed or user leaves
- **Related existing events**: `cash_form_submit` → `cash_order_submit`. Abandonment = `cash_form_submit` happened but `cash_order_submit` didn't
- **Where in flow**: CheckoutV2 → Step 3 (Pay Deposit — 500 SAR)
- **Params**: `user_id`, `order_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `post_exterior_color`, `total_amount`, `inventory_type`, `discount_code`, `marketing_theme`, `referral_location`

**Must be tracked on:** GA4 + Mixpanel

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Frontend** | New events to be added to GTM dataLayer and Mixpanel |
| **Backend** | `add_to_wishlist_still` requires a backend scheduled job (7-day check) |

### UAC
- [ ] `contact_us_abandoned` fires when user clicks "Call Us To Book" but doesn't choose WhatsApp or Call — verified on GA4 + Mixpanel
- [ ] `lead_abandoned` fires when user starts finance after checkout but doesn't complete — verified on GA4 + Mixpanel
- [ ] `add_to_cart_abandoned` fires when user books a car but doesn't proceed to checkout — verified on GA4 + Mixpanel
- [ ] `add_to_wishlist_still` fires 7 days after user adds favorite without purchasing — verified on GA4 + Mixpanel
- [ ] `start_checkout_abandoned` fires when user enters checkout info but doesn't reach payment — verified on GA4 + Mixpanel
- [ ] `add_payment_info_abandoned` fires when `cash_form_submit` happens but `cash_order_submit` doesn't — verified on GA4 + Mixpanel
- [ ] Each event includes its specific params as listed in the event definitions above
- [ ] `user_id` is included on ALL events when user is logged in, omitted when not

### Out of Scope
- Mobile app (separate ticket)

### Dependencies
- `add_to_wishlist_still` depends on backend team for the scheduled job

---

## TITLE: [Mobile] Implement Abandoned Funnel Events on App

### Description
> As the marketing team, we need abandoned funnel events tracked on iOS and Android so that we can measure drop-off rates and retarget users who didn't complete key actions.

These are **new events** that don't exist today. Each fires when a user starts an action but leaves without completing it.

**Abandoned** means: user made no action within 30 minutes (session timeout), exited the page (pressed back button, or closed the app).

**Event definitions:**

#### 1. `contact_us_abandoned`
- **Trigger**: User taps **"Call Us To Book" / "اتصل بنا للحجز"** on the car detail page but does NOT choose WhatsApp or Call number
- **Note**: Car details must be pulled from page context (not on `online_contact` event)
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_year`, `post_condition`, `post_price`, `contact_type`, `contact_location`, `referral_location`

#### 2. `lead_abandoned`
- **Trigger**: User starts a **finance order after checkout** but does NOT complete the financing process
- **Flow**: `checkout` → finance flow → **leaves before `finance_order_submit`**
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `inventory_type`, `booking_type`, `finance_type`, `last_completed_step`

#### 3. `add_to_cart_abandoned`
- **Trigger**: User **books a car** (`book_car`) but does NOT proceed to checkout
- **Related existing event**: `book_car` happened but no `checkout` followed
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `post_exterior_color`, `inventory_type`, `is_finance`, `is_tamara`, `is_tabby`, `is_amwal`, `marketing_theme`

#### 4. `add_to_wishlist_still`
- **Trigger**: User adds a car to **favorites** but does NOT complete a purchase within 7 days
- **Implementation**: Backend scheduled job — checks users who favorited 7 days ago but didn't purchase. Car details looked up from DB using `post_id`.
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_year`, `post_condition`, `post_price`

#### 5. `start_checkout_abandoned`
- **Trigger**: User enters **checkout** and starts filling in their info but does NOT proceed to payment
- **Related existing events**: `checkout` happened but no `cash_form_submit` or `finance_form_submit` followed
- **Params**: `user_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `post_exterior_color`, `inventory_type`, `booking_type`, `from_finance_calculator`, `referral_location`

#### 6. `add_payment_info_abandoned`
- **Trigger**: User **submits the payment form** (`cash_form_submit`) but does NOT place the down payment (`cash_order_submit`)
- **Related existing events**: `cash_form_submit` happened but `cash_order_submit` didn't
- **Params**: `user_id`, `order_id`, `post_id`, `post_make`, `post_model`, `post_trim`, `post_year`, `post_condition`, `post_price`, `post_exterior_color`, `total_amount`, `inventory_type`, `discount_code`, `marketing_theme`, `referral_location`

**Must be tracked on:** GA4 (Firebase) + Mixpanel + MoEngage

### Figma
- N/A

### Affected Areas

| Layer | Details |
|-------|---------|
| **Mobile** | New events in KMP analytics layer — iOS and Android |
| **Backend** | `add_to_wishlist_still` requires a backend scheduled job (7-day check) |

### UAC
- [ ] `contact_us_abandoned` fires on iOS and Android — verified on GA4, Mixpanel, MoEngage
- [ ] `lead_abandoned` fires on iOS and Android — verified on GA4, Mixpanel, MoEngage
- [ ] `add_to_cart_abandoned` fires on iOS and Android — verified on GA4, Mixpanel, MoEngage
- [ ] `add_to_wishlist_still` fires 7 days after favorite without purchase — verified on GA4, Mixpanel, MoEngage
- [ ] `start_checkout_abandoned` fires on iOS and Android — verified on GA4, Mixpanel, MoEngage
- [ ] `add_payment_info_abandoned` fires on iOS and Android — verified on GA4, Mixpanel, MoEngage
- [ ] Each event includes its specific params as listed in the event definitions above
- [ ] `user_id` is included on ALL events when user is logged in, omitted when not

### Out of Scope
- Web (separate ticket)

### Dependencies
- `add_to_wishlist_still` depends on backend team for the scheduled job
