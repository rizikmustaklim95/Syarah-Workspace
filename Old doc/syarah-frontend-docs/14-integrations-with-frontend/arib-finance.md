# Arib Finance Integration

> **What it is**: Arib is a **finance aggregator** — it connects customers to multiple banks for car financing applications through a single form.
>
> **How it connects**: Dedicated `AribFinanceContext` + API layer (`apis/arib/*`), with bank/work lookup data fetched at build-time from CDN.

---

## Architecture

```
src/common/Contexts/AribFinanceContext.tsx
    │
    ├── API calls:
    │   ├── api__createArib       — Create finance application
    │   ├── api__aribSendOtp      — Send OTP for verification
    │   ├── api__verifyAribOtp    — Verify OTP
    │   └── api__createAribOrder  — Submit finance order
    │
    ├── Build-time data (from CDN):
    │   ├── arib_bank_list_ar.json   — Bank list (Arabic)
    │   ├── arib_bank_list_en.json   — Bank list (English)
    │   ├── arib_work_list_ar.json   — Work type list (Arabic)
    │   └── arib_work_list_en.json   — Work type list (English)
    │
    └── Integration with checkout:
        └── PURCHASE_METHOD_ARIB = "arib" (CheckoutOrderContext)
```

---

## Flow

```
Customer chooses "Finance" on car detail page
    │
    ▼
AribFinanceContext loads:
    │  1. Load bank list (from build-time data)
    │  2. Load work type list
    │  3. Check URL param: ref === 'aribForm'
    │  4. Load stored user info from localStorage
    │
    ▼
Finance Form
    │  Customer fills: salary, employer, bank, car choice
    │  api__createArib() → Create application
    │
    ▼
OTP Verification
    │  api__aribSendOtp() → Send OTP to customer phone
    │  api__verifyAribOtp() → Customer enters code
    │
    ▼
Order Submission
    │  api__createAribOrder() → Submit to banks
    │
    ▼
Payment (if approved)
    │  Payment via Moyasar or Checkout.com
    │  Callback URL: /process-payment-moyasar-callback
    │
    ▼
Analytics:
    ├── Mixpanel: finance_form_submit (40K), finance_order_submit (10K)
    └── GA4: finance_checkout_1, purchase
```

---

## Key Context Properties

| Property | Type | Purpose |
|----------|------|---------|
| `ref` | `"aribForm" | null` | Deep link into Arib form |
| Bank list | JSON array | Dropdown of supported banks |
| Work list | JSON array | Employment type options |
| `PURCHASE_METHOD_ARIB` | `"arib"` constant | Checkout method identifier |

---

> **Related docs**: [Finance Funnel](../04-purchase-finance/finance-funnel-overview.md) · [Payment Gateways](./payment-gateways.md)
