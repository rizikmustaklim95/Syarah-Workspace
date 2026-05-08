# Mixpanel Event Properties Matrix

> **Detailed reference** of business-critical properties sent with each Mixpanel event.
>
> Only custom/business properties are listed. Standard Mixpanel SDK properties (`$browser`, `$os`, `$city`, `$region`, UTMs, etc.) are auto-collected and not listed here.

---

## Property Categories

### 🚗 Car Properties (`post_*`)

Sent with: `car_view`, `checkout`, `book_car`, `*_form_submit`, `*_order_submit`

| Property | Type | Description | Query Volume |
|----------|------|-------------|:------------:|
| `post_id` | string | Car listing ID | 30 |
| `post_make` | string | Make (Toyota, Hyundai, etc.) | 92 |
| `post_model` | string | Model (Camry, Accent, etc.) | 82 |
| `post_year` | string | Year | 4 |
| `post_price` | number | Price in SAR | 26 |
| `post_condition` | string | new / used | 38 |
| `post_trim` | string | Trim level | 4 |
| `post_mileage` | string | Mileage | — |
| `post_city` | string | City where car is located | — |
| `post_exterior_color` | string | Exterior color | — |
| `post_interior_color` | string | Interior color | — |
| `post_fuel` | string | Fuel type | — |
| `post_transmission` | string | Transmission | — |
| `post_drivetrain` | string | Drivetrain | — |
| `post_engine_size` | string | Engine size | — |
| `post_cylinder` | string | Cylinders | — |
| `post_cabin` | string | Cabin type | — |
| `post_origin` | string | Car origin | — |
| `post_discount` | string/number | Discount info | 2 |
| `post_ext` | string | Extension/variant | — |

---

### 📦 Order & Payment Properties

Sent with: `*_order_submit`, `*_form_submit`

| Property | Type | Used In | Query Volume |
|----------|------|---------|:------------:|
| `order_id` | string | All order events | 18 |
| `payment_status` | string | cash/finance order submit, sell_car | 25 |
| `total_amount` | number/string | All order submit events | — |
| `response_code` | string | cash/finance order submit | — |
| `response_message` | string | cash/finance order submit | — |
| `booking_type` | string | **`checkout` only** — cash/finance/tamara/amwal | **354** |
| `from_finance_calculator` | number/boolean | checkout, finance events | 111 |
| `discount_code` | string | cash_form/order_submit | 6 |
| `ppc_code` | string | cash_order_submit | — |
| `ppc_type` | string | cash_order_submit | — |
| `ppc_discount_amount` | number | cash_form/order_submit | — |
| `ppc_warranty_duration` | string | cash_form/order_submit | — |
| `payment_option` | string | cash_order_submit, sell_car_appointment | 11 |

#### Payment Data Flow (Backend → ERPNext → Analytics)

`payment_status` and `response_code` are **not generated on the frontend** — they originate from backend systems and flow through the pipeline:

```
Payment Gateway (Checkout.com / bank)
    │
    ▼
Syarah Backend (MySQL) ── stores in ──→ Multiple tables:
    │                                    • finance_purchase_documents.payment_status
    │                                    • CashOrderPayment.payment_status_description
    │                                    • OnlineFinanceOrderPayment.payment_status_description
    │
    ├──→ ERPNext sync (api/modules/erpnext/v1/ErpNextController.php)
    │    Sets: $model->payment_status = $params['payment_status']
    │    Used to: create purchase invoices when payment_status == 1
    │    Email: ErpNextPurchaseOrder.php shows "Paid" / "Not Paid"
    │
    ├──→ API Transformers → Frontend JSON responses:
    │    OrderPostTransformer:              payment_status → 'success' / 'fail'
    │    OrderCarOnlineDetailsTransformer:  payment_status → 'success' / 'fail'
    │
    └──→ Frontend reads API response → sends to Analytics:
         gtmEvents.ts includes "payment_status" + "response_code"
         Sent to both Mixpanel (*_order_submit) and GA4 (dataLayer)
```

> **Primary source of truth**: MySQL database + ERPNext (financial records). Mixpanel only receives a copy for analytics purposes.

---

### 💰 Finance-Specific Properties

Sent with: `finance_form_submit`, `finance_order_submit`

| Property | Type | Description | Query Volume |
|----------|------|-------------|:------------:|
| `finance_type` | string | Finance product type | — |
| `salary` | string | Customer salary | — |
| `salary_transfer_method` | string | Bank transfer method | — |
| `salary_transfer` | string | Alternative salary field | — |
| `fees` | number | Finance fees | 120 |
| `is_new` | number | New car flag | — |
| `status` | string | Application status | — |

---

### 🛒 BNPL-Specific Properties

#### Tamara (`tamara_form_submit`, `tamara_order_submit`)

| Property | Type | Description | Query Volume |
|----------|------|-------------|:------------:|
| `tamara_status` | string | Tamara order status | 109 |
| `purchase_value` | number | Purchase amount | — |
| `content_type` | string | Content category | — |
| `post_currency` | string | Currency code | — |
| `mobile_number` | string | Customer phone | — |
| `user_city` | string | Customer city | — |
| `experiment_variant` | string | A/B test variant | — |

#### Amwal (`amwal_form_submit`, `amwal_order_submit`)

| Property | Type | Description | Query Volume |
|----------|------|-------------|:------------:|
| `amwal_status` | string | Amwal order status | 76 |
| `failure_reason` | string | Why order failed | 1 |
| `purchase_value` | number | Purchase amount | — |
| `content_type` | string | Content category | — |
| `post_currency` | string | Currency code | — |
| `mobile_number` | string | Customer phone | — |
| `user_city` | string | Customer city | — |

---

### 🚙 Sell Car Properties (`car_*`)

Sent with: `sell_car_details_submit`, `sell_car_contact_submit`, `sell_car_appointment_book`

| Property | Type | Description | Query Volume |
|----------|------|-------------|:------------:|
| `car_make` | string | Seller's car make | — |
| `car_model` | string | Seller's car model | — |
| `car_year` | string | Seller's car year | — |
| `car_trim` | string | Seller's car trim | — |
| `car_odometer_range` | string | Mileage range | — |
| `car_color` | string | Car color | — |
| `car_status` | string | Car status/condition | — |
| `car_city` | string | Car location city | — |
| `inspection_city` | string | Inspection branch city | **230** |
| `inspection_location` | string | Inspection branch name | **230** |
| `ownership_type` | string | Ownership type | — |
| `version` | string | Sell form version (A/B) | **902** |
| `estimated_price` | string | System estimated price | — |
| `suggested_price` | number | Suggested price to seller | — |
| `fail_reason` | string | Why contact failed | — |
| `payment_status` | string | Payment status | 25 |
| `appointment_type` | string | Appointment type | — |
| `request_id` | string | Sell request ID | — |

---

### 🔀 Context & Segmentation Properties

Sent with most events:

| Property | Type | Description | Query Volume |
|----------|------|-------------|:------------:|
| `referral_location` | string | Where user came from in-app | **227** |
| `screen_view_referral` | string | Previous screen | — |
| `section_type` | string | Section user is in | — |
| `is_rec` | boolean | From recommendation? | 18 |
| `is_finance` | string | Finance-eligible flag | — |
| `is_tamara` | string | Tamara-eligible | — |
| `is_amwal` | string | Amwal-eligible | — |
| `is_tabby` | string | Tabby-eligible | — |
| `marketing_theme` | string | Active marketing theme | 14 |
| `inventory_type` | string | online/offline/marketplace | 4 |
| `experiment_variant` | string | A/B test variant | — |
| `has_timer` | boolean/number | Has countdown timer | — |
| `theme_type` | string | Theme type | — |
| `listing_type` | string | Listing type | — |
| `page_number` | number | Pagination position | 4 |
| `product_position` | number | Product position in list | — |
| `list_date` | datetime | When car was listed | — |
| `lot_age` | number | Days since listing | — |

---

## Most-Queried Properties (Team Usage)

These properties are queried most frequently by the analytics team — indicating their business importance:

| Rank | Property | Total Queries | Primary Events |
|:----:|----------|:------------:|----------------|
| 1 | `mp_country_code` | 9,865 | All events |
| 2 | `current_url_path` | 1,767 | `$mp_web_page_view` |
| 3 | `mp_lib` | 1,661 | All events |
| 4 | `version` | 902 | `sell_car_*` events |
| 5 | `booking_type` | 354 | `checkout` |
| 6 | `inspection_city` | 230 | `sell_car_appointment_book/contact_submit` |
| 7 | `referral_location` | 227 | Most events |
| 8 | `$city` | 148 | All events |
| 9 | `is_amwal` | 120 | `book_car` |
| 10 | `is_tamara` | 140 | `book_car` |
| 11 | `$current_url` | 120 | Web events |
| 12 | `from_finance_calculator` | 111 | `checkout`, `finance_*` |
| 13 | `tamara_status` | 109 | `tamara_order_submit` |
| 14 | `post_make` | 92 | All car events |
| 15 | `post_model` | 82 | All car events |

---

> **Parent**: [← Analytics](../README.md)
