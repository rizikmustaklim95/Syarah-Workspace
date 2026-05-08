# Backend API Integration

> **What it is**: The Syarah KMP app communicates with the Syarah backend (`newapi` — PHP/Yii2) via **18+ remote data sources** using the Ktor HTTP client.
>
> **How it connects**: All API calls go through Ktor `HttpClient` instances injected via Koin. Data sources are registered in `ApiModule` and consumed by use cases.

---

## Architecture

```
Feature ViewModel
    ↓
UseCase (business logic)
    ↓
RemoteDataSource (API call interface)
    ↓
RemoteDataSourceImp (Ktor HTTP implementation)
    ↓
Ktor HttpClient → Syarah Backend (newapi)
    ↓
Response → ResultData<T> → ViewModel state update
```

---

## Data Sources Catalog

### Search & Discovery

| Data Source | Module | Purpose |
|------------|--------|---------|
| `SearchRemoteDataSource` | `core/data` | Car listings, search results, filters |
| `AutoSuggestionDataSource` | `core/data` | Search autocomplete suggestions |
| `RecommendationRemoteDataSource` | `core/data` | AI-powered car recommendations |
| `RecentlyViewedDataSource` | `core/data` | Recently viewed cars (synced) |

### Home & Content

| Data Source | Module | Purpose |
|------------|--------|---------|
| `GeneralRemoteDataSource` | `core/data` | Cities, banks, general lookups |
| `SiteRemoteDataSource` | `core/data` | Site configuration, branding |
| `FaqRemoteDataSource` | `core/data` | FAQ content |
| `FeedbackListRemoteDataSource` | `core/data` | Customer reviews list |
| `PolicyTermsRemoteDataSource` | `core/data` | Legal terms and policies |

### Payment & Checkout

| Data Source | Module | Purpose |
|------------|--------|---------|
| `PaymentRemoteDataSource` | `core/data` | Payment processing, order submission |
| `DynamicFinanceFormDataSource` | `core/data` | Dynamic finance form schema |
| `UploadFilesDataSource` | `core/data` | Document uploads (ID, license, etc.) |
| `CheckWorkingTimeRemoteDataSource` | `core/data` | Business hours check |
| `CreateOrderOutsideWorkingHoursRemoteDataSource` | `core/data` | After-hours order submission |
| `FinancingConditionsRequiredDocumentsRemoteDataSource` | `core/data` | Finance document requirements |
| `TabbyRemoteDataSource` | `core/data` | Tabby BNPL eligibility check |

### User & Account

| Data Source | Module | Purpose |
|------------|--------|---------|
| `UserSessionDataSource` | `core/data` | Auth, login, OTP, profile |
| `FavoriteRemoteDataSource` | `core/data` | Wishlist CRUD operations |

### Communication

| Data Source | Module | Purpose |
|------------|--------|---------|
| `WhatsappNotificationDataSource` | `core/data` | WhatsApp opt-in/out |

### Event Pipeline

| Data Source | Module | Purpose |
|------------|--------|---------|
| `JitsuDataSource` | `core/data` | Event streaming bulk POST |

---

## HTTP Client Configuration

The app uses **Ktor** for all network communication:

| Aspect | Implementation |
|--------|---------------|
| **HTTP client** | Ktor `HttpClient` |
| **Serialization** | Kotlinx Serialization (JSON) |
| **Auth** | JWT token (generated from Remote Config secrets) |
| **Base URL** | Environment-specific (`EnvironmentManager`) |
| **Error handling** | `ResultData<T>` wrapper (Success/Error) |

---

## Key Difference from Frontend

| Aspect | Frontend | KMP |
|--------|---------|-----|
| **CMS/Config** | Ta7akum admin (20+ APIs) | Firebase Remote Config |
| **HTTP client** | Fetch / Axios | Ktor |
| **ERP integration** | Direct ERPNext API calls | No direct ERP access |
| **SSR** | Server-side rendering | N/A |
| **Search engine** | Unbxd | Backend API (same search endpoint) |

---

> **Related docs**: [Architecture Overview](../01-architecture/overview.md) · [Frontend Ta7akum](../../syarah-frontend-docs/14-integrations-with-frontend/ta7akum.md) · [Frontend ERPNext](../../syarah-frontend-docs/14-integrations-with-frontend/erpnext.md)
