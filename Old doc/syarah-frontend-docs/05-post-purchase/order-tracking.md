# Order Tracking

> **URL**: `/tracking`  
> **What the customer sees**: **Real-time order progress** — every step from deposit paid through car delivery.

---

## Tracking Timeline

The customer sees a step-by-step timeline showing where their order is:

### Cash Order Steps
```
1. ✅ Order Placed — Deposit paid, car reserved
2. ⏳ Payment Completion — Pay remaining balance
3. ⏳ Document Collection — Upload ID, address proof
4. ⏳ Moaqib Registration — Government registration in progress
5. ⏳ Preparation — Car being prepared for delivery
6. ⏳ Quality Check — Final inspection before handover
7. ⏳ Delivery Scheduled — Delivery date confirmed
8. ⏳ Delivered — Car delivered to your door
```

### Finance Order Steps
```
1. ✅ Application Submitted — Finance request sent to bank
2. ⏳ Bank Review — Bank processing your application
3. ⏳ Approved / Rejected — Bank decision
4. ⏳ Contract Signing — Sign finance agreement
5. ⏳ Document Collection — Upload required documents
6. ⏳ Registration — Government registration
7. ⏳ Delivery — Car delivery
```

---

## Step Details

Each step can be expanded to show:
- **Status description** — what's happening
- **Date/time** — when it happened or expected completion
- **Documents** — uploaded or needed documents (`ViewOfferedDocuments`)
- **Action required** — if the customer needs to do something

---

## Document Uploads

Customers can upload documents directly in tracking:
- National ID / Iqama
- Address proof
- Income certificate (finance orders)
- Wakalat authorization

---

## Return Order (via ERPNext)

Customers can request a return directly from the tracking page. This flow uses **ERPNext APIs**:

| API Function | ERPNext Endpoint | Purpose |
|-------------|-----------------|---------|
| `api__returnUploadDocument` | `POST return-order/get-presigned-url` | Get AWS pre-signed URLs for document upload |
| (direct upload) | `PUT` to AWS S3 | Upload odometer photos + customer photos |
| `api__createReturnOrder` | `POST return-order/return-order` | Submit the return request |

### Return Request Data Sent

```
{
  order_id,           // Original order UUID
  order_type,         // 1 = Cash, 2 = Finance
  customer_city,
  return_reason,      // Why they want to return
  customer_notes,     // Free-text notes
  odometer_photo[],   // Uploaded photo paths (via S3)
  customer_photos[]   // Additional evidence photos (via S3)
}
```

---

## Analytics Events (Mixpanel)

| Stage | Event | Volume | Properties |
|-------|-------|-------:|------------|
| Document upload | `order_document_upload` | 24K | document_type |
| Document download | `order_document_download` | 127 | — |
| Upload error | `validation_error` | 1K | error_description |
| Return button click | `return_button_click` | 107 | — |
| Return form start | `return_request_form_start` | 107 | — |
| Return submitted | `return_request_submit` | 65 | — |
| Edit appointment | `edit_appointment` | 612 | — |
| Book tracking appointment | `tracking_book_appointment_click` | 364 | — |

---

## Admin Connection

| Admin Setting | Tracking Effect |
|--------------|----------------|
| Online Cars Admin → Cash/Finance Orders | → Status transitions reflected in timeline |
| Dashboard Admins → SLA Management | → Expected completion times |
| Content → Automated Messaging | → Notifications at each status change |

---

> **Parent**: [← Post-Purchase](../README.md)
