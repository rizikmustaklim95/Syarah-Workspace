# Sell & Trade — Overview

> **What the customer experiences**: The complete **car selling/trade-in journey** — get a price offer for their current car.

---

## Available Flows

| Flow | URL | Purpose |
|------|-----|---------| 
| **Sell My Car** | `/sell-my-car` | Sell your car to Syarah outright |
| **Trade-In** | `/sell-trade-v2` | Trade your current car toward a new purchase |
| **Price Offer** | `/price-offer` | Get an instant valuation estimate |

---

## The Funnel

```
Entry Points:
├── Homepage "Sell Your Car" link
├── Navbar "Sell/Trade" button
├── Car detail "Trade Your Car" option
└── Marketing landing pages

    ▼                                    Mixpanel Event:

Price Offer / Valuation                  sell_car_started (134K)
    │  Enter car details                 sell_car_form_landing (37K)
    │  (make, model, year, mileage)
    │  Or enter VIN / plate number
    ▼
Contact Submit                           sell_car_contact_submit (12K)
    │  Phone, name, city
    ▼
Car Details Submit                       sell_car_details_submit (29K)
    │  Ownership, condition, odometer
    ▼
Instant Price Estimate
    │  System generates offer
    ▼
├── Accept → Schedule inspection
│   │
│   ▼
│   Location Select                      sell_car_location_select (548)
│   │  Pick city + branch               sell_car_location_pick (4K)
│   ▼
│   Appointment Booking                  sell_car_appointment_book (2.2K)
│   │  Select date/time slot
│   ▼
│   Inspection at Branch
│   │  Physical inspection → adjust offer
│   ▼
│   Final Offer → Accept/Reject          offer_accepted (323) / offer_rejected (256)
│   │
│   ├── Accept → Complete sale
│   └── Reject → No obligation
│
├── Cancel Request                        sell_car_request_cancel (16.6K) ⚠️ High!
│
└── Reject → Exit or modify details
```

---

## ERPNext API Integration (Frontend → Backend)

The sell/trade flow is the **primary consumer of ERPNext APIs** on the frontend. All sell-trade API calls go through `erpFetcher` (base path: `erpnext_v1`).

### API Endpoints Called from Frontend

| API File | ERPNext Endpoint | Purpose |
|----------|-----------------|---------|
| `SendSellTrade.ts` | `POST sell-trade/send-sell-trade` | Submit initial sell/trade request with car details (make, model, year, color, trim, odometer, city, asking price, ownership type) |
| `UpdateSellTradeInfo.ts` | `POST sell-trade/update-sell-trade` | Update request info: inspection location, offer price status, customer rating, rejection reason, lat/lng coordinates |
| `UpdateAskingPrice.ts` | `POST sell-trade/update-asking-price` | Customer updates their asking price + note |
| `RequestInfo.ts` | `GET sell-trade/get-request-info` | Fetch full request details by request_id |
| `GetSellTradeList.ts` | `GET sell-trade/list` | List all sell/trade requests (paginated) — uses standard fetcher, not ERPNext |

### Inspection Appointment APIs (via ERPNext)

| API File | ERPNext Endpoint | Purpose |
|----------|-----------------|---------|
| `getAppointmentDays.ts` | `POST inspection-appointment/reschedule-days-final` | Get available inspection days for a location |
| `getAppointmentTimeSlots.ts` | `POST inspection-appointment/reschedule-times-final` | Get time slots for a specific day |
| `postAppointmentData.ts` | `POST inspection-appointment/reschedule` | Book/reschedule an inspection appointment |
| `appointmentDelete.ts` | ERPNext endpoint | Cancel an inspection appointment |
| `appointmentView.ts` | ERPNext endpoint | View appointment details |
| `api__inspectionSchedule.ts` | ERPNext endpoint | Price offer inspection scheduling |

### Data Flow

```
Frontend (React)
    │
    ├── erpFetcher() → POST erpnext_v1/sell-trade/send-sell-trade
    │   Sends: seller_name, car_make_id, car_model_id, year, color_id,
    │          car_trim_id, odometer_range_id, city_id, asking_price,
    │          ownership_type, car_condition_id
    │
    ├── erpFetcher() → POST erpnext_v1/sell-trade/update-sell-trade
    │   Sends: request_id, inspection_location_type, inspection_location_name,
    │          offer_price_status, customer_rating, rejection_reason, lat/lng
    │
    ├── erpFetcher() → POST erpnext_v1/inspection-appointment/reschedule-days-final
    │   Sends: request_id, inspection_site_type, inspection_location, area_id
    │   Returns: available_days[]
    │
    └── erpFetcher() → POST erpnext_v1/inspection-appointment/reschedule-final
        Sends: request_id, city_id, inspection_site_type, from/to_timestamp
        Returns: appointment confirmation
```

---

## Analytics Events (Mixpanel)

| Stage | Event | Volume | Key Properties |
|-------|-------|-------:|---------------|
| Start flow | `sell_car_started` | 134K | — |
| Form landing | `sell_car_form_landing` | 37K | version (902 queries!) |
| Contact submit | `sell_car_contact_submit` | 12K | fail_reason |
| Details submit | `sell_car_details_submit` | 29K | car_make, car_model, car_year, car_odometer_range, ownership_type |
| Location select | `sell_car_location_select` | 548 | — |
| Location pick | `sell_car_location_pick` | 4K | latitude, longitude |
| Appointment book | `sell_car_appointment_book` | 2.2K | inspection_city (230 queries), inspection_location |
| Request cancel | `sell_car_request_cancel` | 16.6K | — |
| Offer accepted | `offer_accepted` | 323 | — |
| Offer rejected | `offer_rejected` | 256 | — |
| City too far | `sell_car_cities_far` | 2.8K | — |

> ⚠️ **Critical insight**: 134K start → 2.2K bookings = **1.6% completion rate**. Then 16.6K cancellations vs. 2.2K bookings = **88% post-booking cancellation**.

---

## Admin Connection

| Admin Setting | Sell/Trade Effect |
|--------------|-------------------| 
| Cars Admin → Sell to Syarah Config | → Eligibility rules, offer algorithm parameters |
| Site Settings → Sell Syarah Scrape Leads | → Competitor price benchmarking |

---

> **Next**: [Sell My Car →](./sell-my-car.md)

