# Syarah MySQL Database Schema Reference

> **Source**: QA environment (`syarah_db`) — schema mirrors production structure.  
> **Total Tables**: 521  
> **Last Updated**: April 2026  
> **Access**: Read-only via MCP `db_query` tool (environments: `production`, `qa`, `preprod`)

---

## Table of Contents

1. [Car Listings (Inventory)](#1-car-listings-inventory)
2. [Vehicle Taxonomy](#2-vehicle-taxonomy)
3. [Geography](#3-geography)
4. [Users & Authentication](#4-users--authentication)
5. [Dealers](#5-dealers)
6. [Cash Orders](#6-cash-orders)
7. [Finance Orders](#7-finance-orders)
8. [BNPL (Buy Now Pay Later)](#8-bnpl-buy-now-pay-later)
9. [Payments & Billing](#9-payments--billing)
10. [Shipping & Logistics](#10-shipping--logistics)
11. [Inspections](#11-inspections)
12. [Value-Added Services (VAS)](#12-value-added-services-vas)
13. [Sell to Syarah](#13-sell-to-syarah)
14. [Referrals & Promo Codes](#14-referrals--promo-codes)
15. [Returns & Refunds](#15-returns--refunds)
16. [Marketing & Campaigns](#16-marketing--campaigns)
17. [Moaqib (Vehicle Registration)](#17-moaqib-vehicle-registration)
18. [Admin & Operations](#18-admin--operations)
19. [Uncategorized / Supporting Tables](#19-uncategorized--supporting-tables)

---

## 1. Car Listings (Inventory)

### `c_post_online` — Main Car Listing (Live Posts)
The central table for all car listings displayed on Syarah.com. Each row is a unique car post.

| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Post ID |
| `c_post_id` | int(11) | MUL | Legacy post reference |
| `dealer_id` | int(11) | MUL | FK → `c_dealer.id` |
| `dealer_name` | varchar(255) | MUL | Denormalized dealer name |
| `city_id` | int(5) | MUL | FK → `c_city.id` |
| `make_id` | int(5) | MUL | FK → `c_make.id` |
| `model_id` | int(5) | MUL | FK → `c_model.id` |
| `extension_id` | int(11) | MUL | FK → `c_model_extension.id` (trim) |
| `year` | int(5) | MUL | Model year |
| `title` | varchar(255) | | Arabic title |
| `title_ar` | varchar(255) | | Arabic title (explicit) |
| `title_en` | varchar(255) | | English title |
| `description_ar` | text | | Arabic description |
| `description_en` | text | | English description |
| `price_original` | double | | Listed price (SAR) |
| `price_excludes_vat` | double | | Price excluding VAT |
| `base_price` | int(11) | | Cost/purchase price |
| `sale_price` | int(11) | | Sale price |
| `profit_margin` | double | | Margin percentage |
| `drop_price` | double | | Price drop amount |
| `milage` | int(8) | MUL | Odometer reading |
| `is_new` | int(1) | MUL | 1 = New car, 0 = Used |
| `is_mile` | int(1) | MUL | 1 = Miles, 0 = KM |
| `owned_by_us` | tinyint(1) | MUL | 1 = Syarah-owned inventory |
| `preowned` | tinyint(1) | MUL | Certified preowned flag |
| `status` | int(11) | MUL | Post status |
| `featured` | tinyint(1) | MUL | Premium listing flag |
| `featured_type` | int(11) | MUL | Type of premium placement |
| `color` | int(11) | MUL | FK → `color.id` (exterior) |
| `interior_color` | int(11) | | FK → `color.id` (interior) |
| `cylindars` | tinyint(2) | MUL | Number of cylinders |
| `transmission_type` | smallint(6) | MUL | Manual/Auto/CVT |
| `fuel_type` | int(11) | MUL | Fuel type enum |
| `engine_size` | int(2) | MUL | Engine size |
| `drivetrain_type` | tinyint(4) | MUL | FWD/RWD/AWD/4WD |
| `car_options` | smallint(10) | MUL | Options/features level |
| `car_origin` | smallint(6) | MUL | Import origin (GCC/US/etc.) |
| `car_shape` | int(11) | MUL | FK → `car_shape.id` (SUV/Sedan/etc.) |
| `number_of_items` | int(11) | MUL | Available stock count |
| `chassisNumber` | char(30) | MUL | VIN number |
| `plateNumber` | char(30) | | License plate number |
| `serial_number` | varchar(255) | MUL | Serial/stock number |
| `template_id` | int(11) | MUL | FK → `car_specs_template.id` |
| `have_warranty` | tinyint(1) | MUL | Has warranty attached |
| `have_inspection` | tinyint(1) | MUL | Has inspection report |
| `have_road_service` | tinyint(1) | MUL | Has roadside assistance |
| `no_accident` | tinyint(1) | MUL | Accident-free verified |
| `free_shipping` | int(11) | MUL | Free shipping eligible |
| `zero_vat` | tinyint(4) | MUL | VAT-exempt |
| `zero_registration` | tinyint(4) | MUL | Registration fee waived |
| `reserved_status` | int(1) | MUL | 0 = Available, 1 = Reserved |
| `reserve_order_id` | int(11) | MUL | Linked order ID |
| `reserve_order_type` | int(11) | MUL | Cash or Finance order |
| `monthly_installment` | double | | Calculated monthly payment |
| `first_payment` | double | | Down payment amount |
| `last_payment` | double | | Balloon payment |
| `installment_period` | double | | Financing term (months) |
| `erpnext_item_code` | varchar(255) | | ERP item code |
| `erpnext_car_id` | varchar(255) | | ERP car document ID |
| `featured_image_name` | varchar(500) | | Primary photo filename |
| `video_link` | text | | Video URL |
| `mojaz_link` | text | | Mojaz report link |
| `inspection_only` | tinyint(1) | MUL | Only for inspection (not for sale) |
| `record_insert_date` | datetime | MUL | Created timestamp |
| `record_updated_date` | datetime | MUL | Last updated |
| `record_delete_date` | datetime | MUL | Soft-delete timestamp |
| `delete_source` | int(11) | MUL | Source of deletion |
| `app_source` | tinyint(3) | MUL | Interface used (Web/App/API) |

### `c_post_online_views` — Post View Tracking
| Column | Type | Description |
|--------|------|-------------|
| Records page views and engagement metrics per car listing. |

### `c_post_car_options` — Car Feature Flags
Links individual features/options to car posts.

### `car_specs_template` — Car Specification Templates
Pre-defined specifications for make/model/trim/year combinations. Re-used across posts to normalize specifications.

| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Template ID |
| `c_post_online_id` | int(11) | MUL | Reference post |
| `make_id` | int(11) | MUL | FK → `c_make.id` |
| `model_id` | int(11) | MUL | FK → `c_model.id` |
| `extension_id` | int(11) | MUL | FK → `c_model_extension.id` |
| `year` | int(11) | MUL | Model year |
| `doors` | int(2) | | Number of doors |
| `seats` | int(2) | | Number of seats |
| `horse_power` | int(5) | | Horsepower |
| `fuel_tank` | int(5) | | Fuel tank capacity (L) |
| `fuel_economy` | double | | Fuel efficiency (km/L) |
| `battery_capacity` | double | | EV battery capacity (kWh) |
| `engine_ability` | double | | Engine displacement (L) |

### `car_specs_template_color` — Template Color Variants
Maps available color combinations (exterior + interior) to spec templates.

---

## 2. Vehicle Taxonomy

### `c_make` — Car Manufacturers (Brands)
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Make ID |
| `name` | varchar(255) | | Arabic name |
| `name_en` | varchar(255) | | English name |
| `country` | tinyint(3) | MUL | Country of origin |
| `image_path` | varchar(255) | | Brand logo |
| `active` | tinyint(1) | MUL | Active flag |
| `order` | int(11) | MUL | Display order |

### `c_model` — Car Models
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Model ID |
| `name` | varchar(45) | | Arabic name |
| `name_en` | varchar(255) | | English name |
| `make_id` | int(11) | MUL | FK → `c_make.id` |
| `car_shape` | int(11) | MUL | FK → `car_shape.id` |
| `have_cylindars` | tinyint(1) | MUL | Has cylinder variants |
| `have_cabin` | tinyint(1) | MUL | Has cabin count variants |

### `c_model_extension` — Trim Levels
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Extension/Trim ID |
| `model_id` | int(11) | MUL | FK → `c_model.id` |
| `name` | varchar(255) | | Arabic trim name |
| `name_en` | varchar(255) | | English trim name |
| `is_deleted` | tinyint(1) | | Soft delete flag |

### `c_model_type` — Model Type Classification
Maps models to vehicle type categories (Sedan, SUV, Truck, etc.)

### `car_shape` — Body Types
| Column | Type | Description |
|--------|------|-------------|
| `id` | int(11) | Body type ID |
| `shape` | varchar(100) | Arabic name |
| `shape_en` | varchar(100) | English name |
| `have_drivetrain` | tinyint(2) | Whether drivetrain applies |

### `color` — Color Catalog
| Column | Type | Description |
|--------|------|-------------|
| `id` | int(11) | Color ID |
| `color_name_ar` | varchar(255) | Arabic name |
| `color_name_en` | varchar(255) | English name |
| `hex_color` | varchar(255) | Hex color code |

---

## 3. Geography

### `c_country` — Countries
Basic country reference (Saudi Arabia, UAE, etc.)

### `c_city` — Cities
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | City ID |
| `name` | varchar(255) | | Arabic name |
| `name_english` | varchar(255) | | English name |
| `is_online` | tinyint(1) | MUL | Supports online ordering |
| `include_free_shipping` | tinyint(1) | | Free shipping zone |
| `show_in_inspection` | tinyint(1) | | Has inspection service |

### `c_area` — City Neighborhoods/Areas
| Column | Type | Description |
|--------|------|-------------|
| `city_id` | int(11) | FK → `c_city.id` |
| `area_name_ar` | varchar(255) | Arabic area name |
| `area_name_en` | varchar(255) | English area name |

### `sub_city` — Sub-cities / Districts

---

## 4. Users & Authentication

### `c_user` — End Customers
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Customer ID |
| `user_uuid` | varchar(36) | MUL | UUID for cross-service identity |
| `full_name` | varchar(255) | | Full name |
| `first_name` | varchar(255) | | First name |
| `last_name` | varchar(255) | | Last name |
| `phone_number` | varchar(60) | MUL | Verified phone (primary) |
| `email` | varchar(50) | MUL | Email address |
| `password_hash` | varchar(255) | | Bcrypt password hash |
| `status` | int(1) | | Account status |
| `is_verified` | int(11) | | Phone verification status |
| `source` | smallint(3) | | Registration source (Web/App) |
| `dealer_id` | int(11) | MUL | If user is linked to a dealer |
| `user_type` | int(11) | MUL | Customer type classification |
| `city_id` | int(11) | MUL | Customer city |
| `language` | int(11) | | Preferred language (1=AR, 2=EN) |
| `wa_promote_optin` | tinyint(4) | | WhatsApp marketing opt-in |
| `record_insert_date` | datetime | | Registration date |
| `last_login_date` | datetime | | Last login timestamp |
| `recent_view_cars` | longtext | | JSON of recently viewed cars |

### `auth_assignment` / `auth_item` / `auth_item_child` / `auth_rule` — RBAC Authorization
Role-based access control for the admin panel (Yii2 framework).

---

## 5. Dealers

### `c_dealer` — Dealer/Showroom Profiles
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Dealer ID |
| `company_name` | varchar(255) | | Business name |
| `email` | varchar(45) | | Contact email |
| `city_id` | int(11) | MUL | FK → `c_city.id` |
| `owned_by_syarah` | int(11) | MUL | **1 = Syarah-owned**, 0 = Third-party |
| `type_id` | int(11) | MUL | FK → `c_dealer_type.id` |
| `active` | int(1) | MUL | Active status |
| `show_online` | tinyint(1) | MUL | Visible on marketplace |
| `show_syarah_cars` | int(11) | MUL | Can list Syarah inventory |
| `have_installement` | int(11) | MUL | Finance-eligible dealer |
| `individuals` | tinyint(1) | MUL | Individual seller account |
| `location_lat` / `location_lng` | float | | GPS coordinates |
| `tax_number` | varchar(20) | | VAT registration |
| `erp_next_supplier_id` | varchar(255) | | ERPNext supplier link |
| `erp_next_customer_id` | varchar(255) | | ERPNext customer link |
| `dealer_source_type` | varchar(255) | | Inspection type override |

### `c_dealer_type` — Dealer Categories
Types: OEM, Showroom, Enterprise, Individual, etc.

### `c_dealer_phone` — Dealer Contact Numbers
### `c_dealer_banks` — Dealer Bank Accounts
### `c_dealer_calls` — Dealer Call Records

---

## 6. Cash Orders

### `order_car_online` — Cash Purchase Orders (Main)
The primary order table for cash (non-financed) car purchases.

| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Order ID |
| `order_uuid` | varchar(36) | MUL | UUID for cross-system reference |
| `flow_type` | tinyint(3) | MUL | Order flow variant |
| `post_id` | int(11) | MUL | FK → `c_post_online.id` |
| `full_name` | varchar(100) | MUL | Customer name |
| `phone_number` | varchar(60) | MUL | Customer phone |
| `email` | varchar(255) | | Customer email |
| `city_id` | int(11) | MUL | Customer city |
| `total_price` | double(11,2) | | Total order value |
| `original_car_price` | double(13,2) | | Car price at order time |
| `remaining_price` | double(13,2) | | Amount owed after deposit |
| `vat` | double(11,2) | | VAT amount |
| `price_discount` | double(11,2) | MUL | Applied discount |
| `total_discount` | double(11,2) | | Total discounts |
| `coupon_fees` | decimal(10,2) | | Coupon discount value |
| `registration_fees` | double(11,2) | | Gov registration fees |
| `shipping_fees` | double(11,2) | | Shipping cost |
| `warranty_fees` | double(11,2) | | Warranty cost |
| `road_service_fees` | double | | Roadside assistance cost |
| `insurance_fees` | double | | Insurance cost |
| `total_accessories_fees` | double | | Accessories total |
| `status` | tinyint(2) | MUL | **Current order status** |
| `sub_status` | tinyint(3) | MUL | Sub-status for tracking |
| `agent_id` | int(5) | MUL | Assigned sales agent |
| `sales_user` | int(11) | MUL | Sales representative |
| `booking_agent` | int(11) | MUL | Booking agent |
| `insurance_agent` | int(11) | MUL | Insurance handler |
| `shipping_agent` | int(11) | MUL | Shipping coordinator |
| `finance_agent` | int(11) | MUL | Finance handler |
| `source` | int(2) | | Order source (Web/App) |
| `payment_type` | varchar(50) | | Payment method |
| `payment_id` | varchar(500) | | Payment gateway ref |
| `warranty_id` | int(5) | MUL | FK → warranty config |
| `road_service_id` | int(5) | | FK → road service config |
| `order_delivery_date` | datetime | MUL | Actual delivery date |
| `expected_delivery_date` | date | | Estimated delivery |
| `booked_date` | datetime | MUL | When deposit was paid |
| `identity_number` | varchar(255) | | National ID |
| `birth_date` | date | | Customer DOB |
| `bnpl_status` | int(11) | MUL | BNPL status (1=pending → 10=partially_refunded) |
| `has_bnpl_activity` | tinyint(3) | MUL | BNPL attempted |
| `bnpl_provider_flags` | longtext | | JSON of BNPL provider states |
| `referral` | varchar(255) | | Referral code used |
| `moaqib_order_uuid` | varchar(255) | | Linked Moaqib registration |
| `chassis_number` | varchar(17) | MUL | VIN at time of order |
| `is_new_business_order` | tinyint(1) | MUL | New customer flag |
| `serious_customer` | tinyint(1) | MUL | Qualified lead flag |
| `full_payment_sadad` | tinyint(1) | | Full payment via SADAD |
| `return_status_flag` | tinyint(1) | | 1 = Returned, 2 = Failed |

### `order_car_online_status` — Order Status History
| Column | Type | Description |
|--------|------|-------------|
| `order_id` | int(11) | FK → `order_car_online.id` |
| `status` | int(5) | Status code |
| `source` | smallint(6) | Change source (manual/auto) |
| `reject_reason_id` | int(5) | Rejection reason |
| `record_insert_date` | datetime | Timestamp of status change |

### `order_car_online_details` — Order Financial Details
Captures confirmed financial calculations at the point of order.

### `order_car_online_note` — Order Agent Notes
### `order_car_online_call_status` — Call Tracking
### `order_car_online_accessories` — Order Accessories
### `order_car_online_companies` — B2B Company Buyers
### `order_car_online_invoice_request` — Invoice Requests
### `order_car_online_survey` — Post-Delivery Satisfaction Survey
### `order_car_online_survey_cancelled` — Cancellation Survey
### `order_car_availability` — Car Availability Checks

---

## 7. Finance Orders

### `online_finance_order` — Finance/Installment Orders (Main)
Orders where the customer purchases via bank financing (تمويل).

| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Finance order ID |
| `order_uuid` | varchar(36) | MUL | UUID |
| `flow_type` | tinyint(3) | MUL | Flow variant |
| `cash_order_id` | int(11) | MUL | Converted from cash order |
| `post_id` | int(11) | MUL | FK → `c_post_online.id` |
| `applicant_name` | varchar(255) | | Customer name |
| `mobile_number` | varchar(60) | MUL | Phone number |
| `id_number` | varchar(255) | MUL | National ID / Iqama |
| `salary` | double(13,2) | | Monthly salary |
| `salary_transfer_method` | int(11) | MUL | Salary transfer bank |
| `customer_score` | decimal(5,2) | MUL | Internal credit score |
| `work_sector` | int(11) | | Gov/Private/Military |
| `employer_name` | varchar(255) | | Employer |
| `finance_by_bank` | int(5) | | FK → `finance_banks.id` |
| `monthly_installment` | double(13,2) | | Monthly payment |
| `first_payment` | double(13,2) | | Down payment |
| `installment_period` | int(11) | | Term in months |
| `status` | tinyint(2) | MUL | Order status |
| `is_approved` | tinyint(3) | | Bank approval status |
| `is_completed` | tinyint(3) | MUL | Order completed |
| `agent_id` | int(11) | MUL | Sales agent |
| `sourcing_agent` | int(11) | MUL | Car sourcing agent |
| `sales_agent` | int(11) | MUL | Sales agent |
| `accounting_agent` | int(11) | MUL | Accounting handler |
| `back_office` | int(11) | MUL | Back office agent |
| `after_sales` | int(11) | MUL | After-sales agent |
| `car_price` | double | | Car price |
| `total_price` | double | | Total order value |
| `used_finance_type` | int(11) | MUL | Finance product type |

### `online_finance_order_status` — Finance Order Status History
### `online_finance_order_payment` — Finance Order Payments
### `online_finance_order_call_status` — Finance Order Calls
### `online_finance_order_accessories` — Finance Order Accessories

### `finance_banks` — Financing Banks Configuration
| Column | Type | Description |
|--------|------|-------------|
| `id` | int(11) | Bank ID |
| `name_ar` / `name_en` | varchar(200) | Bank names |
| `finance_options` | int(11) | Supported products |
| `financed_through_us` | tinyint(1) | Direct vs. referral |
| `rank_banks` | int(11) | Display ranking |

### `finance_campaigns_management` — Finance Promotions
Manages campaigns like "0 down payment" or subsidized installments.

### `finance_order_customer_documents` — Customer Docs (Finance)
### `finance_order_accounting_documents` — Accounting Docs (Finance)
### `finance_order_shipping_request` — Shipping for Finance Orders
### `finance_purchase_documents` — Supplier Purchase Docs
### `order_finance_campaigns_management` — Campaign ↔ Order Link

---

## 8. BNPL (Buy Now Pay Later)

### `tamara_sessions` — Tamara Checkout Sessions
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Session ID |
| `post_id` | int(11) | MUL | Car being purchased |
| `user_id` | int(11) | MUL | Customer |
| `checkout_id` | varchar(255) | MUL | Tamara checkout ID |
| `tamara_order_id` | varchar(255) | MUL | Tamara order ID (post-approval) |
| `status` | int(11) | MUL | 1=pending, 2=approved, 3=authorized, 4=declined, 5=canceled, 6=expired, 7=captured, 8=partially_captured, 9=refunded, 10=partially_refunded |
| `installments` | int(2) | | Number of installments |
| `expires_at` | datetime | | Session expiration (30 min) |

### `tamara_order_status_history` — Tamara Status Audit Trail
Full webhook/redirect/manual change history with payload logging.

### `tabby_sessions` — Tabby Checkout Sessions
Same structure as Tamara, with `external_id` instead of `checkout_id`.

### `tabby_order_status_history` — Tabby Status Audit Trail
### `tabby_pre_scoring_logs` — Tabby Eligibility Pre-Score Checks

### `amwal_sessions` — Amwal Checkout Sessions
### `amwal_order_status_history` — Amwal Status Audit Trail

### `bnpl_pending_holds` — BNPL Car Reservation Holds
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `post_id` | int(11) | MUL | Car being held |
| `user_id` | int(11) | | Customer ID |
| `payment_type` | varchar(20) | MUL | `tamara` / `tabby` |
| `status` | enum | | `active`, `confirmed`, `released`, `expired` |
| `expires_at` | datetime | | Hold expiration time |

---

## 9. Payments & Billing

### `cash_order_payment` — Cash Order Payment Records
Stores payment transactions (card, bank transfer, SADAD) for cash orders.

| Column | Type | Description |
|--------|------|-------------|
| `order_id` | int(11) | FK → `order_car_online.id` |
| `payment_method` | int(11) | Payment method type |
| `payment_gateway` | tinyint(4) | Gateway provider |
| `payment_type` | varchar(50) | Card/Transfer/SADAD |
| `payment_amount` | varchar(255) | Transaction amount |
| `payment_completed` | int(11) | Completion status |
| `payment_id` | varchar(500) | Gateway transaction ID |
| `erp_next_entry_id` | varchar(255) | ERPNext journal entry |
| `refund_status` | int(11) | Refund status if applicable |

### `saddad_invoice_request` — SADAD Invoice Requests
Generates SADAD bills for customer payments via Saudi banks.

### `saddad_callback_response` — SADAD Payment Confirmations
Webhook responses from SADAD payment system.

### `virtual_iban_order` — Virtual IBAN Assignments
Maps orders to virtual IBAN accounts for bank transfer tracking.

### `refunded_payments` — Refund Records
Tracks all payment refunds across order types.

### `e_invoicing` — Electronic Invoicing (ZATCA)

---

## 10. Shipping & Logistics

### `shipping_companies` — Carrier Companies
### `shipping_rates` — City-to-City Shipping Rates
| Column | Type | Description |
|--------|------|-------------|
| `car_city_id` | int(11) | Origin city |
| `city_id` | int(11) | Destination city |
| `company_id` | int(11) | Carrier company |
| `rate` | int(11) | Standard price (SAR) |
| `express_cost` | int(11) | Express shipping cost |
| `min/max_expected_days` | int(11) | Standard delivery window |
| `express_min/max_expected_days` | int(11) | Express delivery window |

### `shipping_provinces` — Province Groupings
### `shipping_provinces_cities_relation` — Province ↔ City Mapping
### `express_shipping_routes` — Express Routes Configuration
### `order_shipping_request` — Shipping Requests (Cash Orders)

---

## 11. Inspections

### `inspection_car` — Inspection Records (Legacy)
Main inspection data for each car evaluation.

| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Inspection ID |
| `post_id` | int(11) | MUL | FK → post (pending) |
| `post_online_id` | int(11) | MUL | FK → published post |
| `dealer_id` | int(11) | MUL | Dealer where inspected |
| `make_id` / `model_id` / `extension_id` | int(11) | | Car identification |
| `year` | varchar(255) | | Model year |
| `status` | tinyint(4) | MUL | Inspection status |
| `type` | tinyint(4) | MUL | Inspection type |
| `score` | double | | Overall inspection score |
| `naaa_score` | float | | NAAA grading score |
| `chassisNumber` | text | | VIN |
| `inspector_car` | tinyint(1) | MUL | Inspector's own car flag |
| `published` | tinyint(4) | MUL | Published to listing |
| `source` | tinyint(5) | | Creation source |
| `archived` | tinyint(1) | MUL | Archived flag |

### `inspections` — New Inspection Framework
Modern inspection records with richer status tracking.

| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | bigint(20) | PK | New inspection ID |
| `syarah_id` | bigint(20) | UNI | Cross-reference to legacy |
| `post_id` | bigint(20) | MUL | Car post ID |
| `template_type_id` | bigint(20) | MUL | Which template type used |
| `inspector_id` | bigint(20) | | Assigned inspector |
| `status` | enum | MUL | `pending`, `completed`, `deleted`, `drafted`, `inactive`, `updated_tfw` |
| `naaa_score` | int(11) | | NAAA score |
| `score` | varchar(255) | | Overall score |

### `inspections_metadata` — Inspection Metadata
Extended car/plate/VIN data for each inspection.

### `inspection_requests` — Inspection Requests
| Column | Type | Description |
|--------|------|-------------|
| `type` | enum | `ONLINE_POST`, `OWNED_RETURNED`, `OWNED_PRE_PURCHASE`, `DEALER_PDI`, etc. |
| `status` | enum | `pending`, `inspected`, `inactive` |
| `vin` | varchar(20) | VIN number |

### `inspection_category` — Inspection Checklist Categories
### `inspection_sub_category` — Checklist Sub-Items
### `inspection_specified_fields` — Inspection Ratings per Item
### `inspection_body_points` — Body Damage Points
### `inspection_damage` — Damage Records
### `inspection_branches` — Inspection Location Branches
### `inspection_users` — Inspector User Accounts
### `inspection_users_team` — Inspector ↔ Team Mapping
### `inspection_user_branch` — Inspector ↔ Branch Assignment
### `inspection_recommendations` — Inspection Pass/Fail Decisions
### `inspection_update_request` — Re-inspection Requests
### `inspection_tasks_log` — Inspection Task Audit Log

---

## 12. Value-Added Services (VAS)

### `online_warranties_configuration` — Warranty Plans
| Column | Type | Description |
|--------|------|-------------|
| `id` | int(11) | Warranty plan ID |
| `name` / `name_en` | varchar(255) | Plan name (AR/EN) |
| `years` | float | Coverage period (years) |
| `kilometers` | int(11) | Mileage limit |
| `cost` | int(11) | Internal cost |
| `price` | int(11) | Customer price |
| `finance_price` | int(11) | Price for finance orders |
| `car_condition` | int(11) | New/Used |
| `warranty_type` | int(11) | FK → `warranty_types.id` |
| `free` | tinyint(1) | Free warranty flag |

### `online_warranties` — Warranty ↔ Post Assignments
### `classified_warranties` — Classified Post Warranties
### `warranty_types` — Warranty Type Master

### `online_road_service_configuration` — Roadside Assistance Plans
| Column | Type | Description |
|--------|------|-------------|
| `name` / `name_en` | varchar(255) | Plan name |
| `years` / `kilometers` | int(11) | Coverage limits |
| `cost` / `price` | int(11) | Cost/Price |
| `free` | tinyint(1) | Free flag |

### `online_road_service` — Road Service ↔ Post Assignments

### `accessories` — Accessories Catalog
| Column | Type | Description |
|--------|------|-------------|
| `name_ar` / `name_en` | varchar(255) | Accessory name |
| `base_cost` | double | Internal cost |
| `base_price_used` / `base_price_new` | double | Price for used/new cars |
| `erp_next_id` | varchar(255) | ERPNext item code |

---

## 13. Sell to Syarah

### `sell_to_syarah` — Sell Your Car Submissions
| Column | Type | Description |
|--------|------|-------------|
| `id` | int(11) | Request ID |
| `make_id` / `model_id` / `extension_id` | int(11) | Car identification |
| `year` | char(255) | Model year |
| `milage` | int(11) | Odometer |
| `city_id` | int(11) | Seller city |
| `full_name` | char(255) | Seller name |
| `phone_number` | char(255) | Phone |
| `zoho_id` | char(255) | CRM reference |

### `sell_syarah_config` — Eligibility Rules
Defines which make/model/year/mileage combinations qualify for buy-back.

### `sell_syarah_call_agent` — Follow-up Call Tracking
### `sell_trade_steps` — Trade-In Funnel Steps
Tracks step progression in the sell/trade-in wizard.

### `individual_sellers` — Individual Seller Profiles
Private sellers (non-dealer) with ERPNext supplier linkage.

---

## 14. Referrals & Promo Codes

### `order_car_online_referral_code` — Promo/Referral Codes
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Code ID |
| `code` | mediumtext | MUL | Promo code string |
| `type` | int(11) | MUL | Code type |
| `reward_type` | tinyint(3) | | Cash/Warranty/Bundle |
| `cash_amount` | int(11) | | Discount value (SAR) |
| `status` | tinyint(3) | | Active/Expired |
| `single_use` | tinyint(1) | | One-time use flag |
| `is_personalized` | tinyint(1) | MUL | Personalized promo code |
| `affiliate_id` | int(11) unsigned | | Trackier affiliate ID |

### `order_car_online_referral_used` — Code Redemption Records
### `order_car_online_referral` — UTM Attribution Tracking
First-touch and last-touch UTM parameters for orders.

### `referrer_rewards` — Referrer Cash Rewards
| Column | Type | Description |
|--------|------|-------------|
| `referral_code` | text | The referral code used |
| `order_id` | int(11) | Qualifying order |
| `reward_type` | tinyint(3) | Reward category |
| `reward_amount` | double(12,2) | Amount (SAR) |
| `referrer_name`/`phone` | varchar | Referrer details |
| `referee_name`/`phone` | varchar | Referee details |

### `referrer_rewards_status` — Reward Payout Status
### `referrer_rewards_call_status` — Reward Follow-up Calls
### `referrer_reward_documents` — Reward Documentation

---

## 15. Returns & Refunds

### `returned_orders` — Return Requests
| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Return ID |
| `order_id` | int(11) | MUL | Original order |
| `order_model_type` | tinyint(1) | | Cash or Finance |
| `type` | tinyint(1) | | Return type |
| `return_reason` | varchar(255) | | Customer reason |
| `approval_status` | tinyint(1) | | Manager approval status |
| `status` | int(11) | MUL | Current return status |
| `total_value` | double | | Total refund value |
| `cash_compensation` | double | | Cash compensation amount |
| `new_dealer_id` | int(11) | | Destination dealer |
| `inspection_car_id` | int(11) | | Post-return inspection |

### `returned_order_notes` — Return Agent Notes
### `return_car_requests` — Car Re-listing After Return
### `return_order_process_status` — Customer-Facing Return Status

---

## 16. Marketing & Campaigns

### `hero_area` / `hero_area_v2` — Homepage Hero Banners
Configurable hero sliders with AR/EN images, CTA buttons, gradient colors, and search filters.

### `banner` — Site-wide Banners
### `popup_campaign` — Modal Popup Campaigns
### `marketing_landing_pages` — Custom Landing Pages
With countdown timers, video URLs, and curated post selections.

### `marketing_theme_campaign` — Themed Car Collections
Campaign-curated car groupings (e.g., "Ramadan Deals", "Under 50K").

### `online_campaigns` — Campaign Rules
Controls free shipping/registration promotions for specific time periods.

### `seo_metadata` — SEO Configuration
| Column | Type | Description |
|--------|------|-------------|
| `entity_id` | int(11) | Make or Model ID |
| `entity_type` | varchar(255) | `make` or `model` |
| `additional_data` | longtext | JSON with title, description, H1, etc. |

---

## 17. Moaqib (Vehicle Registration)

### `moaqib_orders` — Registration/Transfer Orders
Vehicle ownership transfer and registration management via Moaqib agents.

| Column | Type | Key | Description |
|--------|------|-----|-------------|
| `id` | int(11) | PK | Moaqib order ID |
| `order_id` | int(11) | MUL | Linked Syarah order |
| `order_type` | tinyint(3) | | Cash/Finance |
| `status` | tinyint(3) | | Current status |
| `moaqib_id` | int(11) | MUL | Assigned Moaqib agent |
| `registration_fees` | decimal(10,2) | | Gov registration |
| `taqeeb_fees` | decimal(10,2) | | Syarah service fees |
| `fines_amount` | decimal(10,2) | | Outstanding traffic fines |
| `fees_paid` | tinyint(1) | MUL | Payment confirmation |

### `moaqib_order_statuses` — Moaqib Status History
### `moaqib_order_notes` — Moaqib Agent Notes
### `moaqib_order_documents` — Registration Documents
### `moaqib_users` — Moaqib Agent Accounts
### `taqeeb_requests` — Taqeeb (Legacy Registration) Requests
### `taqeeb_batch_payment_requests` — Batch Payments to Moaqib

### `wakalat` — OEM Dealership (Wakeel) Reference
| Column | Type | Description |
|--------|------|-------------|
| `name_ar` / `name_en` | text | Wakeel name |
| `make_id` | int(5) | Associated car brand |

### `wakalat_warranty` — Wakeel ↔ Warranty Mapping

---

## 18. Admin & Operations

### `admin` — Back-Office Users
| Column | Type | Description |
|--------|------|-------------|
| `id` | int(11) | Admin user ID |
| `name` / `name_en` | varchar(255) | Agent name |
| `email` | varchar(255) | Email |
| `job_roles` | text | JSON role assignments |
| `user_teams` | text | Team membership |
| `dealer_ids` | text | Assigned dealer IDs |
| `erp_next_id` | varchar(255) | ERPNext user link |

### `admin_logs` — Admin Change Audit Log

### `customers` — Customer Master (Unified)
| Column | Type | Description |
|--------|------|-------------|
| `full_name` | varchar(255) | Customer name |
| `mobile` | varchar(255) | Phone |
| `erp_next_id` | varchar(255) | ERPNext customer ID |

### `customer_scoring_factor` — Finance Scoring Factors
Weighted factors for customer creditworthiness (salary, installments, employer, age, documents).

### `customer_scoring_range` — Scoring Ranges
Condition-based scoring rules (e.g., salary > 10000 → 90% score).

---

## 19. Uncategorized / Supporting Tables

### Communications & Notifications
| Table | Description |
|-------|-------------|
| `notification_configurations` | Notification rule configs |
| `notification_templates` | Template definitions |
| `notification_history` | Sent notification log |
| `notification_reminders` | Scheduled reminders |
| `push_notifications` | Push notification records |
| `fcm_tokens` / `fcm_users` / `fcm_groups` | Firebase FCM tokens |
| `sms_msg` / `sms_msg_bulk` / `sms_msg_template` | SMS messages |
| `email_settings` / `email_template_configuration` | Email configs |

### Search & Analytics
| Table | Description |
|-------|-------------|
| `search_log_archive` | Archived search queries |
| `saved_search` / `saved_search_result` | User saved searches |
| `search_settings` | Search configuration |
| `search_feed_management` | Feed ranking rules |
| `user_recent_search` / `user_saved_search` | Per-user search history |
| `elastic` / `elastic_city` / `elastic_make` / `elastic_model` / `elastic_online` | Elasticsearch sync tracking |
| `looker_configuration` | Looker BI settings |

### Third-Party Integrations
| Table | Description |
|-------|-------------|
| `mojaz_data` / `mojaz_order` / `mojaz_payment` / `mojaz_requests` | Mojaz vehicle history reports |
| `tawuniya_elm` | Tawuniya/Elm insurance integration |
| `infobip_otp_verification` / `infobip_converstations` | Infobip messaging |
| `five9_auto_dialer_configuration` / `five9_auto_dialer_status` | Five9 call center |
| `genesys_call_notes` | Genesys call center notes |
| `alj_activation` / `aljfs_message` | ALJ Finance System |
| `arb_*` | Al Rajhi Bank finance integration |

### ERP Integration
| Table | Description |
|-------|-------------|
| `cars_erpnext` | Car ↔ ERPNext sync |
| `orders_erpnext` | Order ↔ ERPNext sync |
| `erp_mappings` | General ERP field mappings |
| `authorization_erpnext` | ERPNext auth tokens |

### Photography & Media
| Table | Description |
|-------|-------------|
| `photography_tasks` | Photo assignment tasks |
| `photography_task_submissions` | Submitted photo sets |
| `photography_task_media` | Individual photos/videos |
| `photography_task_comments` | Reviewer comments |
| `photographers_inspection_branches` | Photographer ↔ Branch |
| `c_image_online` / `c_image_online_temp` | Car images |
| `image_categories` / `image_tags` | Image classification |
| `camera_configuration` | App camera settings |

### Miscellaneous
| Table | Description |
|-------|-------------|
| `language` / `language_source` / `language_translate` | i18n translations |
| `migration` / `migrations` | Schema migration tracking |
| `jobs` / `failed_jobs` / `queue` | Job queue (Laravel) |
| `telescope_entries` | Laravel Telescope debugging |
| `site_options` | Global site settings |
| `c_configurations` | Dynamic app config (key-value) |
| `rate_app` | App store ratings |
| `survey` / `survey_question` / `survey_question_answer` | General surveys |
| `cron_jobs_watcher` | Cron job monitoring |

---

## Entity Relationship Overview

```mermaid
erDiagram
    c_make ||--o{ c_model : "has models"
    c_model ||--o{ c_model_extension : "has trims"
    c_model }o--|| car_shape : "body type"
    
    c_dealer ||--o{ c_post_online : "lists cars"
    c_city ||--o{ c_post_online : "located in"
    c_make ||--o{ c_post_online : "brand"
    c_model ||--o{ c_post_online : "model"
    
    c_post_online ||--o{ order_car_online : "cash orders"
    c_post_online ||--o{ online_finance_order : "finance orders"
    c_post_online ||--o{ inspection_car : "inspections"
    c_post_online ||--o{ tamara_sessions : "BNPL sessions"
    c_post_online ||--o{ tabby_sessions : "Tabby sessions"
    
    order_car_online ||--o{ order_car_online_status : "status history"
    order_car_online ||--o{ cash_order_payment : "payments"
    order_car_online ||--o{ order_shipping_request : "shipping"
    order_car_online ||--o{ moaqib_orders : "registration"
    order_car_online ||--o{ returned_orders : "returns"
    
    online_finance_order ||--o{ online_finance_order_status : "status history"
    online_finance_order ||--o{ online_finance_order_payment : "payments"
    online_finance_order }o--|| finance_banks : "financing bank"
    
    c_user ||--o{ order_car_online : "places orders"
    c_user ||--o{ tamara_sessions : "BNPL sessions"
```

---

## Notes

> [!IMPORTANT]
> - **Schema Source**: QA environment. Matches production structure but may have minor column additions in dev/staging.
> - **Access**: Production DB blocked for this MCP session. Use `env='qa'` or `env='preprod'` for queries.
> - **Enum Values**: Many status fields use integer codes. Check codebase constants files for mappings (`StatusHelper`, `OrderStatus`, etc.)
> - **Soft Deletes**: Most tables use `record_delete_date` or `status` flags rather than hard deletes.
> - **Bilingual**: Almost all user-facing text has `_ar` / `_en` suffixes for Arabic and English.
