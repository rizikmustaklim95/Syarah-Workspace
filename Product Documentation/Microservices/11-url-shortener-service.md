# URL Shortener Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — UrlController.php, MediaController.php, Url model, MediaLog model, routes/api.php)  
> **Team**: SE Team

---

## What It Does

The URL Shortener Service provides **two critical capabilities**: (1) shortening long URLs into compact shareable links, and (2) serving as a **secure file download gateway** for media assets and warranty documents stored in S3. It converts lengthy Syarah URLs into 6-character short codes for SMS messages, QR codes, and marketing campaigns, while also providing hash-based access to downloadable files without exposing internal storage paths.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | SMS messages have character limits, and long URLs with query parameters break in text messages. This service creates clean, short URLs like `syar.ah/AbCd12` that fit in SMS and look professional in campaigns |
| **Who uses it?** | Notifications Service (short links in SMS), marketing campaigns, customer communications, warranty document downloads |
| **What problem does it solve?** | (1) Long URLs break in SMS messages and look unprofessional. (2) Direct S3 links to download files would be insecure — this service provides hash-based access control |

---

## URL Shortening

### How It Works

```mermaid
sequenceDiagram
    participant System as Notifications / Marketing
    participant Short as Shortener Service
    participant DB as Database
    participant User as Customer

    System->>Short: POST /api/urls/shorten (original_url, validity)
    Short->>Short: Generate unique 6-char random code
    Short->>Short: Check code uniqueness (retry if exists)
    Short->>DB: Store: code → original_url + validity + counter
    Short-->>System: Short URL: syar.ah/{code}
    
    Note over System,User: Later, when customer clicks the link...
    
    User->>Short: GET /{code}
    Short->>DB: Look up code → original_url
    Short->>DB: Increment visit counter
    Short->>User: 302 Redirect to original URL
```

### URL Validity Options

Each shortened URL can have an expiration policy:

| Validity Code | Duration | Use Case |
|:------------:|----------|----------|
| **1** | Never expires | Permanent links — policy documents, customer portals |
| **2** | One week | Time-limited promotions, temporary offers |
| **3** | One month | Campaign links, appointment reminders |

### Short Code Generation

- **Length**: 6 random characters (alphanumeric)
- **Uniqueness**: The service loops until it generates a code that doesn't exist in the database
- **Collision handling**: Automatic retry — guarantees unique codes

### Visit Tracking

Every time a short URL is visited:
- The `counter` field is incremented
- The visit is logged with IP address and user agent
- This enables click-through analytics for marketing campaigns

### Statistics Endpoint

The `GET /api/urls/list` endpoint returns:
- **totalVisits** — Total visits across all short URLs
- **totalShortened** — Total number of short URLs created
- **Paginated URL list** — 20 per page, sorted by creation date (newest first)

---

## Secure File Download Gateway

Beyond URL shortening, the service provides **hash-based file downloads** — a security layer for distributing files without exposing internal S3 paths.

### General Asset Downloads

**Endpoint**: `GET /download/{hash}`

| Step | What Happens |
|------|-------------|
| 1 | Hash is validated (must be 30+ characters — short hashes are rejected) |
| 2 | Hash is looked up in Syarah's `media` table |
| 3 | The S3 path is constructed from the model name and file name |
| 4 | File is streamed from S3 directly to the user (not downloaded to server first) |
| 5 | If the file doesn't exist, user is redirected to syarah.com |

**Use case**: Inspection reports, car documents, any file attached to a Syarah entity that needs to be downloadable via a secure link.

### Warranty PDF Downloads

**Endpoint**: `GET /download-warranty/{hash}`

| Step | What Happens |
|------|-------------|
| 1 | UUID hash is looked up in the `warranty_pdf_request` table |
| 2 | The warranty PDF path is constructed (`syarah/warranty/pdfs/{filename}`) |
| 3 | PDF is streamed from S3 to the user |
| 4 | Download errors are logged to `MediaLog` for debugging |

**Use case**: Customers receive warranty links via SMS/email. Clicking the link downloads their warranty PDF directly from S3 through this secure gateway.

---

## API Endpoints

| Method | Endpoint | Purpose | Auth |
|:------:|----------|---------|:----:|
| **POST** | `/api/urls/shorten` | Create a shortened URL | Token |
| **GET** | `/api/urls/list` | List all URLs with stats (paginated) | Token |
| **GET** | `/{code}` | Redirect short URL to original (public) | None |
| **GET** | `/download/{hash}` | Download an S3 asset by hash | Token |
| **GET** | `/download-warranty/{hash}` | Download a warranty PDF by UUID | Token |

---

## Error Handling

| Scenario | Behavior |
|----------|----------|
| **Short code not found** | Redirects to `https://syarah.com` (no 404, graceful redirect) |
| **Invalid download hash** | Redirects to `https://syarah.com` |
| **S3 file not found** | Error logged to `MediaLog` table with full trace |
| **Warranty UUID not found** | Redirects to `https://syarah.com` |

---

## Data Model

| Entity | Purpose | Key Fields |
|--------|---------|------------|
| **Url** | Shortened URL record | shortener_url (6-char code), original_url, validity, valid_until, counter |
| **MediaLog** | Download error tracking | model_name, file_name, file_url, error_text, error_trace |

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **Notifications Service** | Inbound | Requests to shorten URLs for SMS messages |
| **Marketing systems** | Inbound | Campaign URL shortening |
| **Syarah.com** | Inbound | Media hash lookups for document downloads |
| **AWS S3** | Outbound | File streaming for downloads |
| **Syarah MySQL** | Read-only | Media table lookups, warranty document lookups |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **SMS optimization** | Short URLs fit within SMS character limits, reducing costs (multiple SMS segments = higher cost) |
| **Click analytics** | Visit counter tracks campaign effectiveness per link |
| **Security** | S3 files are never directly accessible — hash-based authentication prevents unauthorized downloads |
| **Graceful failure** | Invalid/expired links redirect to syarah.com instead of showing an error page |
| **Warranty compliance** | Warranty PDF download tracking provides audit trail for regulatory compliance |
| **Streaming** | Files are streamed from S3, not buffered in memory — handles large PDFs efficiently |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [Notifications Service](03-notifications-service.md) | Primary consumer — shortens URLs for SMS messages |
| [Insurance Service](04-insurance-service.md) | Policy documents may use secure download links |
| [E-Signature Service](05-esignature-service.md) | Signed documents may be downloaded through this gateway |

---

*Verified against: `shortner-service` repository — `app/Http/Controllers/Api/UrlController.php` (183 lines: create with 6-char random code + validity 1/2/3, list with totalVisits + totalShortened + pagination, shortenLink with counter increment + redirect/fallback to syarah.com), `app/Http/Controllers/Api/MediaController.php` (174 lines: downloadAsset with hash validation 30+ chars + S3 stream download + MediaLog error logging, downloadWarranty with UUID lookup in warranty_pdf_request table + S3 stream), `app/Http/Controllers/Api/BaseApiController.php` (2.5KB: responseSuccess/responseFailed helpers), `app/Models/Url.php` (setValidity method), `app/Models/MediaLog.php`.*
