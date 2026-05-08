# Profile & Support

> Documentation of user profile settings, deposit management, refund flow, support channels, and account states.
>
> **Frontend**: `frontend/src/features/user/Profile.tsx`
> **Backend**: `AuthController`, `SiteUsersService`, `JWTBlacklistService`

## Profile Screen

| | |
|---|---|
| **URL** | `mazad.syarah.com/profile` |
| **Route** | `ROUTES.USER.PROFILE` — protected route (requires auth) |
| **API** | `GET /api/site-user/me` |

### Profile Information

| Field | Source | Editable |
|-------|--------|----------|
| **Phone Number** | `site_user.phone` | ❌ Read-only |
| **Name** | `site_user.name` | ✅ Via `PUT /api/site-user/profile` |
| **Email** | `site_user.email` | ✅ Optional |
| **Language** | `site_user.language` | ✅ `ar` or `en` |
| **Deposit Status** | `site_user.deposit_status` | ❌ System-managed |
| **Deposit Amount** | `site_user.deposit_amount` | ❌ System-managed |
| **WhatsApp Notifications** | `site_user.whatsapp_notifications` | ✅ Boolean toggle |
| **Push Notifications** | `site_user.push_notifications` | ✅ Boolean toggle |

### Notification Preferences

| Setting | Default | Effect When Off |
|---------|---------|-----------------|
| WhatsApp notifications | ✅ `true` | No WhatsApp templates sent (signup, outbid, reminders, etc.) |
| Push notifications | ✅ `true` | No browser push notifications |

---

## Deposit Status Display

The profile prominently shows the current deposit state:

| Status | Display | Action Available |
|--------|---------|-----------------|
| `draft` | No payment initiated | CTA: "Pay Deposit" |
| `pending_payment` | Invoice generated, awaiting payment | Show payment instructions |
| `paid` | ✅ "مؤهل للمزايدة" (Eligible to bid) | CTA: "Request Refund" |
| `refund_requested` | ⏳ Refund in progress | No actions |
| `refunded` | Deposit returned | CTA: "Pay Deposit" again |
| `cancelled` | Payment cancelled | CTA: "Pay Deposit" |
| `expired` | Invoice expired | CTA: "Pay Deposit" |

---

## Refund Flow

Users with a `paid` deposit can request a refund.

### Refund Process

```
User taps "Request Refund" in Profile
    ↓
RefundConfirmationDialog → "Are you sure?"
    ↓
User confirms
    ↓
POST /api/site-user/refund-payment
    ↓
Backend determines payment method:
    ├── payment_service → PaymentService.refund(transactionId)
    │   (Moyasar/Checkout.com refund API)
    └── erp_service → ErpService handles Sadad refund
    ↓
deposit_status → 'refund_requested'
    ↓
RefundRequestedModal shown → "Refund is being processed"
    ↓
When confirmed → ERP webhook:
POST /api/webhooks/erp/update-deposit-status
{ mobile_number, status: "refunded" }
    ↓
deposit_status → 'refunded'
```

### Refund by Payment Method

| Payment Method | Refund Mechanism |
|----------------|-----------------|
| `payment_service` (credit card) | `PaymentService.refund()` → POST to payment gateway `/v2/payment/{id}/refund` |
| `erp_service` (Sadad) | Manual ERP process → webhook callback when complete |

### Refund Blocking Rules

While deposit status is `refund_requested`, the user **cannot**:
- Place bids on any car
- Use "Start Now" or any deposit-requiring CTA
- The system checks `SiteUser.doUserHaveDeposit()` → returns `false` for any status other than `paid`

---

## Support Channels

### Navbar Support (Customer Support)

The **Support (الدعم)** button in the navigation bar opens the `SupportModal`:

| Channel | Details |
|---------|---------|
| **Phone** | Direct call to customer support |
| **WhatsApp** | Opens WhatsApp chat with support team |

### Car Detail Page Agent CTA (Sales Agent)

On the car detail page, the `SupportModal` (4.4KB component) connects to the **sales agent for that auction**:

| Field | Source |
|-------|--------|
| Agent Name | `auction.agent_name` (configured in admin Step 3) |
| Agent Phone | `auction.agent_phone` (configured in admin Step 3) |

### Key Distinction

| CTA | Location | Connects To | Purpose |
|-----|----------|-------------|---------|
| **Support (الدعم)** | Navbar | Customer support team | General platform help |
| **Call Agent** | Car detail page | Per-auction sales agent | Car-specific questions |

---

## User Account States

From `SiteUser` model constants:

| Status | Constant | Description |
|--------|----------|-------------|
| `active` | `USER_STATUS_ACTIVE` | Normal active account |
| `inactive` | `USER_STATUS_INACTIVE` | Deactivated (soft delete) |
| `suspended` | `USER_STATUS_SUSPENDED` | Admin-suspended — forced logout, blocked |
| `pending_verification` | `USER_STATUS_PENDING_VERIFICATION` | OTP not yet verified |

### Account Suspension

When admin suspends a user:

1. `status` → `suspended`
2. **JWT Blacklisting**: `JWTBlacklistService` invalidates all active tokens
3. **Forced logout** from all devices (tokens become invalid)
4. User **cannot log back in** — login endpoint checks status
5. **Soft Delete**: `SiteUser` uses Laravel `SoftDeletes` trait — data is preserved

> **No notification** is sent to the user about suspension.

### Logout

| | |
|---|---|
| **Endpoint** | `POST /api/site-user/logout` |
| **Behavior** | Invalidates current JWT token via `JWTBlacklistService` |
| **Effect** | Immediate — token is no longer accepted |

### Token Refresh

| | |
|---|---|
| **Endpoint** | `POST /api/site-user/refresh` |
| **Behavior** | Returns new JWT token, invalidates old one |
