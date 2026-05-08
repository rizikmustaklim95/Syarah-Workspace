# Registration & Deposit

> Documentation of user registration (phone/OTP), dual deposit payment (credit card + Sadad), and all deposit lifecycle states.
>
> **Frontend**: `frontend/src/features/auth/` + `frontend/src/features/deposit/`
> **Backend**: `AuthController`, `OtpService`, `PaymentService`, `ErpService`, `SiteUsersService`

## Registration Flow

### Phone Number Entry

Users register by entering their Saudi mobile phone number. No email required.

| Field | Validation |
|-------|-----------|
| Phone | Saudi format: `05XXXXXXXX` (normalized to `9665XXXXXXXX` on backend) |

### OTP Verification

| | |
|---|---|
| **API** | `POST /api/auth/login-or-signup` → `POST /api/auth/verify-otp` |
| **OTP Length** | 6 digits |
| **OTP Provider** | External Syarah Notifications Service (`OtpService`) |
| **Rate Limit** | 20 requests/minute per endpoint |

```
User enters phone number
    ↓
POST /api/auth/login-or-signup
    ↓
Backend calls OtpService.requestOtp()
    ↓ (External API: POST notifications-service/api/otp/send)
OTP sent via SMS
    ↓
User enters 6-digit OTP
    ↓
POST /api/auth/verify-otp
    ↓
Backend calls OtpService.validateOtp()
    ↓ (External API: POST notifications-service/api/otp/verify)
Success → JWT token returned
    ↓
User auto-created if new (status: 'active', deposit_status: 'draft')
```

### OTP Error Handling

| Code | Error | Behavior |
|------|-------|----------|
| `401` / `404.1` | Invalid OTP | Show "OTP invalid" message |
| `404.2` | Expired OTP | Show "OTP expired" message |
| `402` | Insufficient balance | Show "service balance error" |
| `403` / `429.25` | Blocked (too many) | Show "blocked for 24 hours" |
| `429.24` | Rate limited | Show "too many attempts" |

### Test Numbers

In non-production environments:
- Numbers starting with `9627` bypass OTP
- Phone range `966500004000–966500004100` are testing phones
- Test OTP codes: `123456` or `111111`

### JWT Authentication

After successful OTP verification, the backend returns a **JWT token** with claims:

```json
{
  "is_guest": false,
  "site_user_id": 42,
  "language": "ar",
  "guest_id": null
}
```

The token is stored client-side and sent as `Authorization: Bearer <token>` on all API calls.

---

## Deposit Payment

A deposit is required before bidding. The system supports **two payment methods**:

### Payment Methods

| Method | Service | How It Works |
|--------|---------|-------------|
| **Credit Card** | Moyasar / Checkout.com (via Syarah Payment Service) | Redirects to payment gateway, callback URL handles result |
| **Sadad** (bank transfer) | ERP Service | Generates Sadad invoice number, user pays via banking app |

### Deposit Amount

The deposit amount is **configurable per environment** — typically **2,000 SAR**.

---

### Credit Card Payment Flow

```
User taps "Pay by Card"
    ↓
POST /api/site-user/create-payment-session
    ↓
Backend → PaymentService.createSession({
    amount, reference: "mazad-deposit-{user_id}-{random}",
    success_url, failure_url, currency: "SAR"
})
    ↓
Payment Service returns session URL
    ↓
User redirected to Moyasar/Checkout.com payment page
    ↓
Payment complete → redirected back to mazad.syarah.com
    ↓
Frontend reads URL params: ?status=paid&message=APPROVED&id=xxx
    ↓
If paid: Show CreditCardSuccess modal → refresh user profile
If failed: Show error toast → reopen payment modal
    ↓
Webhook: POST /api/webhooks/payment/update-payment-status
    ↓
Deposit status → 'paid', method → 'payment_service'
```

> **Implementation**: Payment callbacks are handled in `frontend/src/pages/index.tsx` via URL query params. Both `id` and `cko-payment-id` params are supported (Moyasar vs Checkout.com).

### Sadad Payment Flow

```
User taps "Pay by Sadad"
    ↓
POST /api/site-user/request-payment
    ↓
Backend → ErpService.createSadadPayment({ mobile_number })
    ↓
ERP generates Sadad invoice → sends SMS to user
    ↓
User pays via banking app using invoice number
    ↓
ERP confirms payment → webhook:
POST /api/webhooks/erp/update-deposit-status
    { mobile_number, status: "payed" }
    ↓
Deposit status → 'paid', method → 'erp_service'
```

---

### Deposit Statuses

The `SiteUser` model tracks deposit status with 7 possible values:

| Status | Constant | Description | Can Bid? |
|--------|----------|-------------|----------|
| `draft` | `DEPOSIT_STATUS_DRAFT` | No payment initiated yet | ❌ |
| `pending_payment` | `DEPOSIT_STATUS_PENDING_PAYMENT` | Invoice generated, awaiting payment | ❌ |
| `paid` | `DEPOSIT_STATUS_PAID` | Deposit confirmed — eligible to bid | ✅ |
| `refund_requested` | `DEPOSIT_STATUS_REFUND_REQUESTED` | User requested refund | ❌ |
| `refunded` | `DEPOSIT_STATUS_REFUNDED` | Deposit returned to user | ❌ |
| `cancelled` | `DEPOSIT_STATUS_CANCELLED` | Payment cancelled | ❌ |
| `expired` | `DEPOSIT_STATUS_EXPIRED` | Invoice expired without payment | ❌ |

### Deposit Check API

| | |
|---|---|
| **Endpoint** | `GET /api/site-user/check-deposit-status` |
| **Auth** | Bearer JWT |
| **Response** | Current deposit status, amount, expiry date |

---

## Frontend Deposit Modals

The deposit flow uses modal-based UI with 4 dedicated components:

| Component | When Shown |
|-----------|-----------|
| `InvoiceModal` | When user chooses Sadad — shows invoice number and payment instructions |
| `PendingPaymentModal` | When payment is pending — shows waiting state |
| `RefundConfirmationDialog` | When user taps "Request Refund" — confirmation prompt |
| `RefundRequestedModal` | After refund request submitted — shows pending refund status |
| `CreditCardSuccess` | After successful credit card payment — success confirmation |

> **Implementation**: `frontend/src/features/deposit/` — `hooks/useDepositStatusModals.tsx` orchestrates which modal to show based on current deposit status.

## URL Hash Deep Links

The frontend supports `#deposit` hash in the URL to directly open the deposit flow:

```
mazad.syarah.com/#deposit
    ↓
Triggers login (if needed) → then deposit status modal
```

> **Implementation**: `useCheckUrlHash` hook in `frontend/src/pages/index.tsx`
