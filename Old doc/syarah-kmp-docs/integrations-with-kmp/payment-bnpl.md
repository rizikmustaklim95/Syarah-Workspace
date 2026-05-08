# Payment & BNPL Integration

> **What it is**: Payment gateways and Buy Now Pay Later (BNPL) providers integrated into the Syarah KMP checkout flow.
>
> **How it connects**: Tamara has native widget integration. Tabby uses an API-based eligibility check + WebView. Amwal and Arib are WebView-only via Remote Config URLs.

---

## Payment Architecture

```
Car Detail → Buy CTA
    ↓
PaymentViewModel (104KB — largest ViewModel)
    ├── Cash Checkout ───────────── Backend API form submission
    ├── Finance Checkout ────────── Backend API multi-step form
    ├── Tamara BNPL ─────────────── Native widget + form
    ├── Tabby BNPL ──────────────── API eligibility + WebView
    └── Amwal BNPL ──────────────── WebView (Remote Config URL)
```

---

## Tamara (Native BNPL)

### Implementation Level: **Native**

Tamara is the most deeply integrated BNPL in the KMP app:

```
Car Detail Page
    ├── Tamara widget (JS loaded via mobile_tamara_js_url)
    │   └── Shows installment options on car detail
    │       Analytics: tamara_widget_click
    ↓
User taps Tamara widget / selects Tamara at checkout
    ↓
Tamara form in checkout flow
    │   Form fields: user info, payment details
    │   Analytics: tamara_form_submit
    ↓
PaymentViewModel submits via TamaraFormSubmitUseCase
    ↓
Response screen (success/error)
```

### Remote Config Keys
| Key | Purpose |
|-----|---------|
| `mobile_tamara_url` | Tamara API base URL |
| `mobile_tamara_js_url` | Tamara widget JavaScript CDN |

### Analytics Events
| Event | Description |
|-------|-------------|
| `TamaraWidgetClick` | Widget tapped on car detail |
| `TamaraFormSubmit` | Tamara checkout form submitted |

---

## Tabby (API + WebView)

### Implementation Level: **API + WebView**

Tabby has a **native API eligibility check** but redirects to WebView for the actual payment:

```
Car Detail Page
    ↓
TabbyRemoteDataSource (Ktor HTTP client)
    │   Eligibility check via API
    │   class TabbyRemoteDataSourceImp(private val httpClient: HttpClient)
    ↓
If eligible → Open Tabby WebView
    │   URL from Remote Config: mobile_tabby_url
    ↓
User completes payment in WebView
```

### Remote Config Keys
| Key | Purpose |
|-----|---------|
| `mobile_tabby_url` | Tabby BNPL WebView URL |

---

## Amwal (WebView Only)

### Implementation Level: **WebView**

Amwal BNPL does **not** have a native implementation — it's loaded entirely via WebView:

```
PaymentViewModel checks Amwal flag
    ↓
is_amwal flag in BookCarEvent mappers
    ├── BookCarEventMapper (mixpanel): put("is_amwal", ...)
    ├── BookCarEventMapper (firebase): put("is_amwal", ...)
    └── BookCarEventMapper (moengage): put("is_amwal", ...)
    ↓
WebView loaded with URL from Remote Config: mobile_amwal_url
```

### Key Difference from Frontend

| Aspect | Frontend | KMP |
|--------|---------|-----|
| **Widget** | ✅ Native Amwal widget (`amwal_widget_click`: 95K) | ❌ No native widget |
| **Checkout form** | ✅ Native form | ❌ WebView |
| **Events** | `amwal_widget_click`, `amwal_form_submit`, `amwal_order_submit/approved/failed` | `book_car` with `is_amwal=yes` |

---

## Arib Finance (WebView Only)

### Implementation Level: **WebView**

Arib (finance aggregator for bank applications) is loaded via WebView:

```
Finance checkout option selected
    ↓
In-App WebView loaded with URL from Remote Config: arib_url
    ↓
User completes finance application in WebView
```

### Remote Config Keys
| Key | Purpose |
|-----|---------|
| `arib_url` | Arib finance aggregator URL |

---

## Cash Payment Flow (No External Gateway in KMP)

The KMP app's cash checkout submits directly to the **Syarah backend API**:

```
Cash Checkout Form (User Info + Payment tab)
    ↓
CashFormSubmitUseCase → Backend API
    ↓
Response: order ID, payment status
    ↓
Success/Error screen
```

**Key difference**: The frontend uses **Moyasar** and **Checkout.com** for card processing. The KMP app handles cash checkout via **backend API** only — card payment is done via `mobile_checkout_payment_url` WebView.

### Remote Config Keys
| Key | Purpose |
|-----|---------|
| `mobile_checkout_payment_url` | Payment processing WebView URL |

---

## Security

| Feature | Implementation |
|---------|---------------|
| **RSA Encryption** | `RSAEncryptUseCase` — encrypts sensitive payment data |
| **Base64 Encoding** | `EncodeBase64UseCase` / `DecodeBase64UseCase` |
| **JWT Auth** | Token generated from Remote Config secrets |

---

> **Related docs**: [Purchase & Payment Flow](../05-purchase-payment/checkout-and-payment.md) · [Frontend Payment Gateways](../../syarah-frontend-docs/14-integrations-with-frontend/payment-gateways.md)
