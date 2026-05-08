# Notifications Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — OtpController.php, NewJobController.php, VendorSettingsController.php, ReportsController.php, Constants.php, api.php routes, Domain.php, VendorConfig.php, OtpCodes.php, IncomingRequestLog.php, HttpRequestsLog.php, JobsWatcher.php)  
> **Team**: SE Team

---

## What It Does

The Notifications Service is Syarah's **centralized messaging hub**. Every SMS, WhatsApp message, email, and OTP verification code sent by any Syarah platform goes through this service. It handles message queuing, delivery via third-party providers, duplicate detection, rate limiting, delivery tracking, and reporting.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Centralizes all customer communication into one service. Without it, every platform would need its own SMS, WhatsApp, and email integration — creating inconsistency, duplicated costs, and no central visibility into what's being sent |
| **Who uses it?** | Every Syarah platform — Syarah.com (registration OTPs), Mazad (auction OTPs), Ta7akum (order notifications), ERPNext (operational alerts), KMP mobile app (push/SMS), Moaqib (transfer updates) |
| **What problem does it solve?** | Provides a single API for sending any type of message, with built-in queue management, duplicate prevention, rate limiting, and delivery analytics |

---

## Communication Channels

The service supports **four messaging channels**:

| Channel | Provider | Use Cases |
|---------|----------|-----------|
| **SMS** | InfoBip | OTP codes, order confirmations, delivery notifications, appointment reminders |
| **WhatsApp** | InfoBip | Order status updates, inspection results, document sharing, interactive messages |
| **Email** | SMTP/configured provider | Invoice delivery, payment receipts, marketing communications, reports |
| **OTP** | InfoBip (SMS/WhatsApp) | One-time verification codes for login, registration, and sensitive operations |

### WhatsApp Message Types

WhatsApp messages support **four distinct types**:

| Type | Constant | Description |
|:----:|:--------:|-------------|
| **Template** | `1` | Pre-approved WhatsApp Business template messages (for outbound outside 24h window) |
| **Interactive** | `2` | Messages with buttons or list options for customer interaction |
| **Direct** | `3` | Free-form text messages (within 24h customer window) |
| **Location** | `4` | Location-sharing messages (e.g., warehouse pickup addresses) |

---

## OTP System

The OTP (One-Time Password) system is one of the most critical features — it handles verification for every login, registration, and sensitive operation across all Syarah platforms.

### OTP Send Flow

```mermaid
sequenceDiagram
    participant Platform as Calling Platform
    participant NS as Notifications Service
    participant Queue as SQS Queue (high priority)
    participant Provider as InfoBip
    participant Customer as Customer

    Platform->>NS: POST /api/otp/send (channel, destination, length, lang)
    NS->>NS: Authenticate via token + accessKey
    NS->>NS: Rate limit check
    
    alt QA/Dev number or non-prod environment
        NS->>NS: Generate fixed OTP (1234 or 123456)
    else Production
        NS->>NS: Generate random OTP
    end
    
    NS->>NS: Store OTP record (5-min expiry)
    NS->>Queue: Dispatch OtpJob (high priority queue)
    NS-->>Platform: 201 — Queued Successfully
    Queue->>Provider: Send OTP message
    Provider->>Customer: SMS/WhatsApp with verification code
```

### OTP Configuration

| Setting | Value |
|---------|-------|
| **OTP Lengths** | 4 digits (1000-9999) or 6 digits (100000-999999) |
| **Expiry** | 5 minutes from creation |
| **Languages** | Arabic (`ar`), English (`en`) |
| **OTP Types** | `default` (general Syarah OTP) or `auction` (Mazad-specific wording) |
| **QA/Dev Bypass** | Pre-defined test numbers always receive fixed OTPs (1234 / 123456) |
| **Non-prod environments** | All OTPs are fixed (1234 / 123456) — never sends real SMS |

### OTP Message Templates

| Language + Type | Message |
|:---------------:|---------|
| Arabic default | `الرمز الخاص بك من موقع سيارة : {OTP}` |
| English default | `Your Syarah OTP code is : {OTP}` |
| Arabic auction | `رمز التحقق الخاص بك لمزاد سيارة هو : {OTP}` |
| English auction | `Your Syarah auction verification code is : {OTP}` |

### OTP Verification

When a customer enters the OTP code:

1. Service looks up the OTP by **user ID** + **destination** + **OTP code**
2. Checks the code is **not already verified**
3. Checks the code **hasn't expired** (< 5 minutes)
4. Marks as verified with timestamp
5. Returns success/failure

**Error codes**:
- `404.1` — Invalid OTP code (no match found)
- `404.2` — OTP code expired

### OTP Unblock

If a phone number gets rate-limited (too many OTP requests in a short window), the service provides an **unblock** endpoint that clears the rate limit cache for that number. This is an authenticated operation.

---

## General Notification System

### Sending a Notification

Platforms send messages via `POST /api/notification/send`:

```mermaid
sequenceDiagram
    participant Platform as Calling Platform
    participant NS as Notifications Service
    participant Queue as SQS Queue
    participant Provider as SMS/WhatsApp/Email Provider
    participant Customer as Customer

    Platform->>NS: POST /api/notification/send
    NS->>NS: Authenticate (token + accessKey)
    NS->>NS: Validate request (channel, priority, messageTo, messageBody)
    
    alt Duplicate detected (same message within 5 min)
        NS->>NS: Log duplicate
        NS->>NS: Alert Slack
        NS-->>Platform: 201 (silently skipped)
    else Direct send requested
        NS->>Provider: Send immediately (bypass queue)
        NS-->>Platform: 201 — Sent Successfully
    else Standard queued delivery
        NS->>Queue: Dispatch NotificationJob
        NS-->>Platform: 201 — Queued Successfully
        Queue->>Provider: Send message
        Provider->>Customer: Deliver message
    end
```

### Message Priority System

| Priority | Level | Queue | Use Case |
|:--------:|:-----:|-------|----------|
| **1** | High | Dedicated high-priority SQS queue | OTPs, payment confirmations, urgent alerts |
| **2** | Medium/Default | Standard SQS queue | Order updates, appointment reminders |
| **3** | Low | Standard SQS queue | Marketing, reports, non-urgent notifications |

> [!NOTE]
> High-priority **SMS** messages go to a dedicated `queue_high_priority` SQS queue. High-priority **emails** go to a separate `queue_email_high_priority` queue. This ensures OTPs and critical messages are processed before bulk marketing emails or routine notifications.

### Duplicate Detection

The service implements **smart duplicate detection**:

1. Before queuing any SMS or OTP message, it checks the `IncomingRequestLog` collection
2. If the **same recipient + same message body** was sent in the **last 5 minutes**, it's flagged as a duplicate
3. Duplicates are **silently accepted** (201 returned) but **not actually sent**
4. A **Slack alert** is triggered for visibility

This prevents accidental double-sends from retry logic or race conditions across platforms.

### Direct Send Mode

When `direct = true` is passed in the request, the message **bypasses the queue entirely** and is sent immediately through the `DirectSender`. This is used for time-critical messages where queue latency is unacceptable.

### Scheduled Delivery

Messages can include a `sendingTime` parameter for **delayed delivery**. The job is queued with a delay, so it won't be processed until the specified time. This is used for scheduled appointment reminders and marketing campaigns.

---

## Vendor Management

The service supports a **multi-vendor architecture** for messaging providers, managed through the Vendor Settings system:

### Vendor Configuration API

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **GET** | `/api/vendors/list` | List all configured vendors |
| **POST** | `/api/vendors/add` | Register a new vendor |
| **POST** | `/api/vendors/update/{id}` | Update vendor configuration |
| **DELETE** | `/api/vendors/delete/{id}` | Remove a vendor |
| **GET** | `/api/vendors/view/{id}` | View specific vendor details |

Each vendor configuration includes:
- Vendor name and type (SMS, WhatsApp, Email)
- API credentials
- Rate limits
- Priority routing rules
- Fallback configuration

---

## Reporting & Analytics

The service provides built-in **reporting endpoints** for monitoring message delivery:

| Endpoint | Purpose |
|----------|---------|
| `GET /api/reports/stats` | Overall messaging statistics across all channels |
| `GET /api/reports/{channel}/logs` | Delivery logs for a specific channel (sms, whatsapp, email) |
| `GET /api/reports/{channel}/stats` | Channel-specific statistics |
| `GET /api/reports/emails/{order_id}/{type}` | Retrieve all emails sent for a specific order |

---

## Authentication & Security

### Domain-Based Authentication

Every API request must include:

| Header | Purpose |
|--------|---------|
| **token** | Access token for authentication |
| **accessKey** | Access key for the domain |

The service uses a **domain-based authentication model** — each calling platform is registered as a `Domain` with its own credentials. Authentication is verified via middleware before any request is processed.

### Authorized Domains

A separate controller (`AuthorizedDomains`) manages which platforms are allowed to use the service.

### Rate Limiting

OTP requests are **rate-limited per destination number**:
- The rate limit key is a hash of `token + otp-send-otp + destination`
- If limits are exceeded, the number is temporarily blocked
- The `unblock` endpoint allows manual clearing of the rate limit

---

## API Endpoint Summary

| Group | Method | Endpoint | Auth | Purpose |
|-------|:------:|----------|:----:|---------|
| **Health** | GET | `/api/health-check` | No | Service health check |
| **Auth** | GET | `/api/authenticate` | Domain | Verify domain credentials |
| **OTP** | POST | `/api/otp/send` | Auth + Rate Limit | Send OTP code |
| **OTP** | POST | `/api/otp/verify` | Auth | Verify OTP code |
| **OTP** | POST | `/api/otp/unblock` | Auth | Unblock rate-limited number |
| **Notification** | POST | `/api/notification/send` | Auth | Send notification (SMS/WhatsApp/Email) |
| **Vendors** | GET | `/api/vendors/list` | Auth | List messaging vendors |
| **Vendors** | POST | `/api/vendors/add` | Auth | Add new vendor |
| **Vendors** | POST | `/api/vendors/update/{id}` | Auth | Update vendor config |
| **Vendors** | DELETE | `/api/vendors/delete/{id}` | Auth | Remove vendor |
| **Vendors** | GET | `/api/vendors/view/{id}` | Auth | View vendor details |
| **Reports** | GET | `/api/reports/stats` | Auth | Overall statistics |
| **Reports** | GET | `/api/reports/{channel}/logs` | Auth | Channel delivery logs |
| **Reports** | GET | `/api/reports/{channel}/stats` | Auth | Channel statistics |
| **Reports** | GET | `/api/reports/emails/{order_id}/{type}` | Auth | Order-specific emails |

---

## Data Model (MongoDB)

| Collection | Purpose | Key Fields |
|------------|---------|------------|
| **otp_codes** | OTP records | user_id, destination, otp, status, expires_at, verified, verified_at |
| **incoming_requests_log** | All incoming API requests | channel, domain, ip, message_details, created_at |
| **http_requests_log** | Outbound HTTP calls to providers | url, method, status_code, response_time |
| **failed_jobs** | Failed queue jobs | payload, exception, failed_at |
| **notifications_log** | Delivery records | channel, status, destination, message |
| **failed_requests_log** | Validation failures | request data, errors, status code |
| **blocked_otp_destinations** | Rate-limited phone numbers | destination, blocked_until |
| **overlimits_request_log** | Rate limit exceeded logs | destination, domain, timestamp |
| **jobs_watcher** | Queue job monitoring | job_id, status, queue, attempts |
| **vendor_configs** | Provider configurations | vendor_name, type, credentials, limits |
| **domains** | Registered platforms | name, token, access_key, settings |

---

## Queue Architecture

| Queue | Purpose | Priority |
|-------|---------|:--------:|
| **Default SQS Queue** | Standard notifications (SMS, WhatsApp, Email) | Normal |
| **High Priority SMS Queue** | OTPs and urgent SMS messages | High |
| **High Priority Email Queue** | Urgent email notifications | High |

All queues use **AWS SQS** for reliable, scalable message processing. Failed jobs are automatically retried and eventually moved to the failed jobs collection for manual review.

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **Syarah.com** | Inbound | Registration OTPs, order confirmations, payment receipts |
| **Mazad** | Inbound | Auction OTPs, bid notifications, auction status updates |
| **Ta7akum** | Inbound | Order status updates, appointment reminders |
| **ERPNext** | Inbound | Transfer notifications, payment alerts |
| **KMP Mobile App** | Inbound | Inspector/photographer notifications |
| **Moaqib** | Inbound | Ownership transfer status updates |
| **InfoBip** | Outbound | SMS and WhatsApp message delivery |
| **SMTP Provider** | Outbound | Email delivery |
| **AWS SQS** | Internal | Message queuing and job processing |
| **Slack** | Outbound | Duplicate detection alerts |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Cost control** | Duplicate detection prevents accidental double-sends, saving SMS costs |
| **Delivery reliability** | SQS queuing ensures no messages are lost during traffic spikes |
| **Priority routing** | Critical messages (OTPs) skip the standard queue for faster delivery |
| **Compliance** | All messages are logged for regulatory compliance and dispute resolution |
| **Test safety** | Non-production environments never send real messages — all OTPs are fixed |
| **Multi-tenant** | Domain-based auth allows different rate limits and vendor configs per platform |
| **Monitoring** | Built-in reporting endpoints + Slack alerts for operational visibility |
| **Scalability** | Stateless workers can be scaled horizontally to handle increased load |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [Payment Service](02-payment-service.md) | Triggers payment confirmation notifications |
| [URL Shortener Service](11-url-shortener-service.md) | Short links used in SMS messages to save characters |
| [Moaqib Portal](../Moaqib/01-moaqib-portal.md) | InfoBip WhatsApp notifications for transfer updates |
| [Ta7akum — Order Management](../Ta7akum/04-order-management.md) | Order status change notifications |
| [ERPNext — CRM](../ERPNext/08-crm-and-customer-support.md) | CRM-triggered messaging |

---

*Verified against: `notifications-service` repository — `app/Http/Controllers/OtpController.php` (send: OTP generation with test/prod split, 5-min expiry, SQS high-priority queue; verify: lookup by user+destination+otp, expiry check, verified flag; unblock: cache-based rate limit clearing), `app/Http/Controllers/NewJobController.php` (subscribe: duplicate detection via 5-min window, direct send mode, priority-based queue routing, scheduled delivery via sendingTime), `app/Http/Controllers/VendorSettingsController.php` (CRUD for vendor configs), `app/Http/Controllers/ReportsController.php` (stats, logs, channelStats, emailList endpoints), `app/Models/Constants.php` (4 channels: sms/whatsapp/email/otp, 3 priorities: high/medium/low, 4 WhatsApp types: template/interactive/direct/location, QaTestingNumber/MobileDevelopers arrays, OTP message templates in ar/en for default/auction), `routes/api.php` (16 API routes across 5 groups), `app/Models/Domain.php`, `app/Models/VendorConfig.php`, `app/Models/OtpCodes.php`, `app/Models/IncomingRequestLog.php`.*
