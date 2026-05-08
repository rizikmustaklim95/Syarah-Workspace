# ERPNext Integration

> **What it is**: ERPNext is Syarah's **ERP system** for managing car inventory, purchase orders, payment records, and financial operations.
>
> **How it connects**: The React frontend calls ERPNext APIs via `erpFetcher` — a dedicated Axios instance with base path `erpnext_v1`.

---

## Architecture

### Frontend Service Layer

```
src/common/fetchErpnextServices.ts
    │
    │  Creates Axios instance with base path: 'erpnext_v1'
    │  Points to: api/modules/erpnext/v1/ (backend)
    │
    └── Used by 12 API files across 3 areas:
        ├── Sell/Trade APIs (5 files)
        ├── Inspection Appointment APIs (6 files)
        └── Return Order APIs (1 file)
```

### Backend Module

```
api/modules/erpnext/v1/
    ├── controllers/
    │   ├── ErpNextController.php              (72.6KB — main controller)
    │   ├── SellTradeController.php            (11.3KB)
    │   ├── InspectionAppointmentController.php (17KB)
    │   ├── ReturnOrderController.php          (7.8KB)
    │   ├── PaymentController.php              (2.2KB)
    │   ├── CarReservationController.php       (15.2KB)
    │   ├── CarAvailabilityController.php      (4.3KB)
    │   ├── OrderCompletionController.php      (7.4KB)
    │   ├── PostErpNextController.php          (5.6KB)
    │   ├── ShippingDocumentController.php     (15.8KB)
    │   └── WarrantyController.php             (2.7KB)
    ├── models/
    ├── repositories/
    └── traits/
```

---

## 1. Sell/Trade APIs

The sell/trade flow is the **primary consumer** of ERPNext APIs on the frontend.

### API Reference

| Frontend File | HTTP Method | Endpoint | Description |
|--------------|:-----------:|----------|-------------|
| `SendSellTrade.ts` | POST | `sell-trade/send-sell-trade` | Submit a new sell/trade request |
| `UpdateSellTradeInfo.ts` | POST | `sell-trade/update-sell-trade` | Update request details |
| `UpdateAskingPrice.ts` | POST | `sell-trade/update-asking-price` | Update customer's asking price |
| `RequestInfo.ts` | GET | `sell-trade/get-request-info` | Fetch full request by ID |
| `GetSellTradeList.ts` | GET | `sell-trade/list` | List all requests (paginated) |

### Submit Sell/Trade Request

**`POST sell-trade/send-sell-trade`**

```typescript
interface ISendSellTrade {
  seller_name: string;
  seller_mobile?: number;
  car_make_id: number;
  car_model_id: number;
  color_id: number;
  car_trim_id: number;       // Falls back to "0" if empty
  year: number;
  odometer_range_id: number;
  city_id: number;
  asking_price: number;
  send_whatsApp_notification: number;  // 0 or 1
  car_condition_id: number;
  ownership_type: string;
}
```

**Flow**: Customer fills sell-car form → `SendSellTrade()` → ERPNext creates a sell/trade request → returns `request_id` → used in all subsequent API calls.

### Update Sell/Trade Info

**`POST sell-trade/update-sell-trade`**

```typescript
interface IUpdateSellTradeInfo {
  request_id: string;               // Required — links to original request
  city_id?: number;
  inspection_location_type?: string;
  inspection_location_name?: string;
  area_id?: string;
  location_freetext?: string;
  offer_price_status?: string;      // Customer's response to price offer
  customer_rating?: string;
  rejection_reason?: string;
  reject_reason_other_text?: string;
  latitude?: string;                // Map pin location
  longitude?: string;
  map_link?: string;
}
```

**Flow**: After initial submission, this API updates the request as the customer progresses through location selection, offer acceptance/rejection, and rating.

### Update Asking Price

**`POST sell-trade/update-asking-price`**

```typescript
interface IUpdateAskingPrice {
  request_id: string;
  asking_price?: number;
  note: number;     // Customer note about the price
}
```

### Get Request Info

**`GET sell-trade/get-request-info`**

```typescript
// Params: request_id, include (optional — for related data)
// Returns: Full request details including car info, status, inspection details
```

---

## 2. Inspection Appointment APIs

All inspection scheduling goes through ERPNext to manage branch availability and time slots.

### API Reference

| Frontend File | HTTP Method | Endpoint | Description |
|--------------|:-----------:|----------|-------------|
| `getAppointmentDays.ts` | POST | `inspection-appointment/reschedule-days-final` | Get available days |
| `getAppointmentTimeSlots.ts` | POST | `inspection-appointment/reschedule-times-final` | Get time slots for a day |
| `postAppointmentData.ts` | POST | `inspection-appointment/reschedule` | Book/reschedule appointment |
| `appointmentDelete.ts` | — | ERPNext endpoint | Cancel an appointment |
| `appointmentView.ts` | — | ERPNext endpoint | View appointment details |
| `api__inspectionSchedule.ts` | — | ERPNext endpoint | Price offer scheduling |

### Get Available Days

**`POST inspection-appointment/reschedule-days-final`**

```typescript
// Request
{
  request_id: string;
  inspection_site_type: string;     // "company_location" | "customer_location"
  inspection_location?: string;     // Branch name
  area_id?: string;
  page: 1,                          // Default pagination
  limit: 7                          // Shows 7 days
}

// Response
{
  available_days: [
    { "2026-03-20": 1 },   // Key = date, Value = slots available
    { "2026-03-21": 3 },
    ...
  ]
}
```

### Get Time Slots

**`POST inspection-appointment/reschedule-times-final`**

```typescript
// Request
{
  request_id: string;
  inspection_site_type: string;
  inspection_location: string;
  area_id: string;
  daystamp: string;        // Selected day from previous API
}

// Response
TypeScheduleAvailableDay[] = [
  {
    from_timestamp: number;
    to_timestamp: number;
    from_time: "2026-03-20 09:00:00";
    to_time: "2026-03-20 10:00:00";
    is_active: boolean;
  }
]
```

### Book/Reschedule Appointment

**`POST inspection-appointment/reschedule`**

```typescript
{
  request_id: string;
  rescheduled_datestamp?: string;
  rescheduled_from_timestamp: string;
  rescheduled_to_timestamp: string;
  rescheduling_reason_id: number;
  is_reschedule: number;        // 0 = new, 1 = reschedule
}
```

### Create Appointment (Final)

**`POST inspection-appointment/reschedule-final`**

```typescript
{
  request_id: string;
  city_id: number;
  inspection_site_type: string;
  inspection_location: string;
  area_id: string;
  location: string;
  daystamp: string;
  from_timestamp: string;
  to_timestamp: string;
}
```

---

## 3. Return Order APIs

Customers can request returns from the order tracking page. Documents are uploaded via AWS S3 pre-signed URLs.

### API Reference

| Frontend Function | HTTP Method | Endpoint | Description |
|------------------|:-----------:|----------|-------------|
| `api__returnUploadDocument` | POST | `return-order/get-presigned-url` | Get S3 pre-signed URLs |
| (direct upload) | PUT | AWS S3 URL | Upload files directly to S3 |
| `api__createReturnOrder` | POST | `return-order/return-order` | Submit return request |

### Document Upload Flow

```
Customer clicks "Return" on tracking page
    │
    ▼
Select photos (odometer + car condition photos)
    │
    ▼
api__returnUploadDocument()
    │  1. Build document paths:
    │     path: "{order_type}/{orderUUID}/{doc_type}-{index}"
    │     extension: file extension
    │
    │  2. POST return-order/get-presigned-url
    │     Sends: document_type (1=odometer, 2=customer), documents{}
    │     Returns: pre-signed S3 URLs
    │
    │  3. PUT each file to its pre-signed URL
    │     Content-Type: file.type
    │
    ▼
api__createReturnOrder()
    │  POST return-order/return-order
    │  Sends:
    │  {
    │    send_whatsapp_notification: 1,
    │    order_id: string,        // Original order UUID
    │    order_type: number,      // 1=Cash, 2=Finance
    │    customer_city: string,
    │    return_reason: string,
    │    customer_notes: string,
    │    odometer_photo: Document[],    // S3 paths from upload
    │    customer_photos: Document[]    // S3 paths from upload
    │  }
    ▼
Return request created in ERPNext → Admin notified
```

---

## 4. Payment Status Sync (Server-Side)

ERPNext is **not called directly** by the frontend for payment processing. Instead:

```
Payment Gateway (Moyasar / Checkout.com / SADDAD)
    │
    ▼
Syarah Backend (MySQL)
    │  Stores in:
    │  ├── OrderCarOnline.payment_status
    │  ├── CashOrderPayment.payment_status_description
    │  ├── OnlineFinanceOrderPayment.payment_status_description
    │  └── finance_purchase_documents.payment_status
    │
    ├──→ ERPNext sync (ErpNextController.php:342)
    │    $model->payment_status = $params['payment_status']
    │    Creates purchase invoice when payment_status == 1
    │    Sends ErpNextPurchaseOrder email (Paid/Not Paid)
    │
    └──→ API Transformers → Frontend
         OrderPostTransformer: payment_status → 'success' / 'fail'
         OrderCarOnlineDetailsTransformer: payment_status → 'success' / 'fail'
```

### Key Backend Models

| Model | Table | Payment Fields |
|-------|-------|---------------|
| `OrderCarOnline` | `order_car_online` | `payment_status`, `payment_type` |
| `CashOrderPayment` | `cash_order_payment` | `payment_status_description`, `payment_code`, `payment_id`, `response_code` |
| `OnlineFinanceOrderPayment` | `online_finance_order_payment` | `payment_status_description`, `payment_completed`, `payment_code` |
| `FinancePurchaseDocuments` | `finance_purchase_documents` | `payment_status`, `erp_next_id` |

---

## Analytics Events Related to ERPNext Flows

### Sell/Trade Events (Mixpanel)

| Event | Volume | Trigger |
|-------|-------:|---------|
| `sell_car_started` | 134K | User starts sell flow |
| `sell_car_form_landing` | 37K | Form page loads |
| `sell_car_contact_submit` | 12K | After `SendSellTrade` API |
| `sell_car_details_submit` | 29K | Car details confirmed |
| `sell_car_appointment_book` | 2.2K | After appointment API |
| `sell_car_request_cancel` | 16.6K | Request cancelled |

### Post-Purchase Events

| Event | Volume | Trigger |
|-------|-------:|---------|
| `order_document_upload` | 24K | Document uploaded |
| `return_request_submit` | 65 | After `api__createReturnOrder` |

### Payment Events

| Event | Volume | Trigger |
|-------|-------:|---------|
| `cash_order_submit` | 1.4K | Payment result received (includes `payment_status`) |
| `finance_order_submit` | 10K | Finance payment result (includes `payment_status`) |

---

## 5. Full Architecture: How Frontend Reaches ERPNext

The frontend doesn't talk to ERPNext directly. The full data flow is:

```
React Frontend → erpFetcher (erpnext_v1) → Yii2 Backend → SingleView API → ERPNext
                                                           ↑
                                              (qa-singleview.ta7akum.com)
                                              Consumer ID: "ERP"
```

The **SingleView API** (`qa-singleview.ta7akum.com`) is the central middleware that connects ERPNext to all Syarah platforms (Frontend, Ta7akum Admin, Mazad). This means the Yii2 backend controllers listed in Section 1 ultimately proxy requests through SingleView to ERPNext.

### What Happens Inside ERPNext (Behind the Scenes)

| Frontend Action | ERPNext Doctype Created/Updated |
|----------------|-------------------------------|
| Submit sell/trade request | `Individual Opportunity` → `Inspection Appointment` |
| Book inspection appointment | `Inspection Appointment` (with GPS, inspector, time slot) |
| Create return order | `Workshop Request` (with return reason, photos, inspection tasks) |
| Car purchase completes | `Sales Order` (with `Ta7akum Order Id` linking both systems) |
| Warranty claim | `Warranty Request` (linked to Sales Order and car Item) |

### ERPNext Sync Flags on Car Items

Each car item in ERPNext has sync flags that control which platforms receive its data:

| Flag | Controls |
|------|----------|
| `Sync With syarah` | Whether car appears on syarah.com frontend |
| `Sync With Thkm` | Whether car syncs to Ta7akum admin panel |
| `Sync With ZOHO` | Whether car data goes to Zoho CRM |
| `Synced With EWorkshop` | Whether car data syncs to E-Workshop system |

---

> **Related docs**: [Sell/Trade Overview](../06-sell-trade/sell-trade-overview.md) · [Order Tracking](../05-post-purchase/order-tracking.md) · [Cash Checkout](../03-purchase-cash/checkout-flow.md)
>
> **ERPNext deep-dive**: [ERPNext Full Documentation](../../erpnext-docs/README.md) · [Integration Map](../../erpnext-docs/07-integrations/integration-map.md)
