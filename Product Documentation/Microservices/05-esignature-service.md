# E-Signature Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — ESignatureService.php, SignatureController.php, TemplateController.php, WebhookController.php, SignatureRequestStatus.php, ProviderResolver.php, SignItProvider.php, LogViewerController.php)  
> **Team**: SE Team

---

## What It Does

The E-Signature Service handles **digital document signing** for car ownership transfers. When a customer buys a car through Syarah, both the buyer and seller need to sign ownership transfer documents. Instead of requiring physical signatures, this service manages the entire signing process digitally — creating documents from templates, sending them to signatories, tracking signature status, and notifying systems when documents are completed.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Eliminates the need for physical document signing in car ownership transfers. Speeds up the transfer process from days to minutes by enabling remote digital signatures |
| **Who uses it?** | ERPNext (initiates ownership transfer signatures), Moaqib (tracks transfer document status), Ta7akum (monitors signature completion) |
| **What problem does it solve?** | Without digital signatures, buyers and sellers would need to physically meet or visit government offices to sign transfer documents. This service automates the creation, distribution, signing, and tracking of those documents |
| **Compliance** | Compliant with Saudi Arabia's digital signature regulations, which recognize digital signatures as legally binding |

---

## E-Signature Provider: SignIt

The service uses a **provider-based architecture**. The active provider is **SignIt**:

| Aspect | Detail |
|--------|--------|
| **Provider** | SignIt (digital signature platform) |
| **Provider file** | `SignItProvider.php` (22.4KB — the largest service file) |
| **Integration** | REST API with client-specific credentials |
| **Capabilities** | Document creation, template-based signing, signatory management, reminder sending, voiding requests |
| **Architecture** | `ESignatureProviderInterface` enables adding new providers (e.g., DocuSign, Adobe Sign) |

---

## Signature Request Lifecycle

Every document signing goes through a defined lifecycle with **seven possible statuses**:

```mermaid
stateDiagram-v2
    [*] --> CREATED: Request created (10)
    CREATED --> SIGNED: Signatory signed (60)
    CREATED --> REJECTED: Signatory rejected (50)
    CREATED --> VOIDED: Request voided (40)
    CREATED --> EXPIRED: Request expired (70)
    SIGNED --> TRANSFERRED: Signatory transferred (30)
    SIGNED --> VOIDED: Request voided (40)
    TRANSFERRED --> COMPLETED: All parties signed (20)
    TRANSFERRED --> VOIDED: Request voided (40)
    COMPLETED --> [*]
```

### Signature Statuses

| Status | Code | Provider Event | Meaning |
|--------|:----:|---------------|---------|
| **Created** | 10 | `SIGNATURE_REQUEST_CREATED` | Document created and sent to signatories |
| **Signed** | 60 | `SIGNATORY_SIGNED` | A signatory has signed (but not all parties yet) |
| **Transferred** | 30 | `SIGNATORY_TRANSFERRED` | Ownership is being transferred |
| **Completed** | 20 | `SIGNATURE_REQUEST_COMPLETED` | All parties signed — transfer complete |
| **Voided** | 40 | `SIGNATURE_REQUEST_VOIDED` | Request manually cancelled |
| **Rejected** | 50 | `SIGNATORY_REJECTED` | A signatory rejected the document |
| **Expired** | 70 | `SIGNATURE_REQUEST_EXPIRED` | Request expired before completion |

---

## Core Operations

### Creating a Signature Request from Template

The primary flow uses **pre-defined document templates** that are populated with transaction-specific data:

```mermaid
sequenceDiagram
    participant Platform as ERPNext / Moaqib
    participant ES as E-Signature Service
    participant SignIt as SignIt Provider
    participant Buyer as Buyer
    participant Seller as Seller

    Platform->>ES: POST /api/v1/signature-requests (template_id, signers, template_data)
    ES->>ES: Authenticate client
    ES->>ES: Resolve provider for client
    ES->>SignIt: Create signature request from template
    SignIt-->>ES: Provider request ID
    ES->>ES: Save SignatureRequest record (status: CREATED)
    ES-->>Platform: Signature request ID + signing URLs

    SignIt->>Buyer: Email/SMS with signing link
    SignIt->>Seller: Email/SMS with signing link
    
    Buyer->>SignIt: Signs document
    SignIt->>ES: Webhook: SIGNATORY_SIGNED
    ES->>ES: Update status to SIGNED
    ES->>Platform: Notify via webhook
    
    Seller->>SignIt: Signs document
    SignIt->>ES: Webhook: SIGNATURE_REQUEST_COMPLETED
    ES->>ES: Update status to COMPLETED
    ES->>Platform: Notify via webhook
```

### Voiding a Signature Request

If a sale is cancelled or the request needs to be withdrawn, the document can be **voided**:

| Voidable From | Can Void? |
|:-------------:|:---------:|
| Created | ✅ Yes |
| Signed | ✅ Yes (partial signatures can be voided) |
| Transferred | ✅ Yes |
| Completed | ❌ No (already finalized) |
| Voided | ❌ No (already voided) |
| Expired | ❌ No (already expired) |
| Rejected | ❌ No (already rejected) |

### Sending Reminders

If a signatory hasn't signed within a reasonable time, the service can send a **reminder**:

1. Looks up the signature request
2. Fetches current signatory information from the provider
3. Extracts the first signatory ID (using flexible field mapping: `id`, `signatory_id`, `recipientId`, `userId`)
4. Sends a reminder notification through the provider

**Reminder eligibility**:
- Only requests in `CREATED`, `SIGNED`, or `TRANSFERRED` status can receive reminders
- Completed, voided, rejected, and expired requests cannot

### Getting Signature Request Info

The info endpoint merges **provider data** with **local data**:

| Data Source | What's Included |
|------------|-----------------|
| **Provider (SignIt)** | Current signing status, signatory details, document access URLs |
| **Local DB** | Internal signature_request_id, template_id, provider_request_id, provider_name, status with code + label + provider_status mapping, creation/update timestamps, custom metadata |

---

## Template Management

Templates define reusable document structures for common document types:

### Template Operations

| Method | Endpoint | Purpose |
|:------:|----------|---------|
| **GET** | `/api/v1/templates/{templateId}` | Get template details from provider |
| **POST** | `/api/v1/signature-requests` | Create a signature request from a template |

Template data includes placeholders that are filled with transaction-specific information (buyer name, seller name, car details, VIN, price, etc.).

---

## API Endpoints

| Method | Endpoint | Purpose | Auth |
|:------:|----------|---------|:----:|
| **POST** | `/api/v1/signature-requests` | Create signature request from template | Client API |
| **GET** | `/api/v1/signature-requests/{id}` | Get signature request info | Client API |
| **DELETE** | `/api/v1/signature-requests/{id}` | Void a signature request | Client API |
| **POST** | `/api/v1/signature-requests/{id}/reminder` | Send signing reminder | Client API |
| **GET** | `/api/v1/templates/{id}` | Get template info | Client API |
| **POST** | `/api/v1/webhooks/{provider}` | Receive provider webhooks | Webhook auth |
| **GET** | `/api/v1/logs` | View request/response logs | Client API |

---

## Webhook Processing

The service receives webhooks from SignIt for document status changes:

### Webhook Events

| Provider Event | Internal Status | Description |
|---------------|:---------------:|-------------|
| `SIGNATURE_REQUEST_CREATED` | CREATED (10) | Document sent to signatories |
| `SIGNATORY_SIGNED` | SIGNED (60) | A party has signed |
| `SIGNATORY_TRANSFERRED` | TRANSFERRED (30) | Transfer in progress |
| `SIGNATURE_REQUEST_COMPLETED` | COMPLETED (20) | All parties signed |
| `SIGNATURE_REQUEST_VOIDED` | VOIDED (40) | Request cancelled |
| `SIGNATORY_REJECTED` | REJECTED (50) | A party rejected |
| `SIGNATURE_REQUEST_EXPIRED` | EXPIRED (70) | Timed out |

### Webhook Flow

1. SignIt sends event to `/api/v1/webhooks/signit`
2. Service authenticates the webhook
3. Maps provider status to internal `SignatureRequestStatus` enum
4. Updates the `SignatureRequest` record
5. Logs the entire provider response
6. Notifies the calling platform via configured webhook URL

---

## Client-Provider Architecture

```mermaid
flowchart TD
    C1[Client: ERPNext] --> CP1[ClientProvider Config]
    C2[Client: Moaqib] --> CP2[ClientProvider Config]
    CP1 --> P1[SignIt Provider]
    CP2 --> P1
```

| Component | Description |
|-----------|-------------|
| **Client** | Registered platform with unique ID |
| **Provider** | E-signature provider (currently SignIt) |
| **ClientProvider** | Links client to provider with specific credentials and configuration |
| **ProviderResolver** | Factory that creates the correct provider instance based on client configuration |
| **ESignatureService** | Fluent interface — `$service->forClient($clientId)->createDocument(...)` |

### Provider Resolver

The `ProviderResolver` (4.9KB) handles:
- Looking up which provider a client is configured to use
- Loading the correct credentials for that client-provider pair
- Instantiating the provider with the right configuration
- Caching the provider instance for performance

---

## Full Service Capabilities

The `ESignatureService` provides these operations through the provider interface:

| Capability | Method | Description |
|------------|--------|-------------|
| **Create Document** | `createDocument()` | Create a document for signing |
| **Send for Signature** | `sendForSignature()` | Send document to signatories |
| **Get Status** | `getDocumentStatus()` | Check signing status |
| **Download** | `downloadDocument()` | Download signed document |
| **Cancel** | `cancelDocument()` | Cancel a pending document |
| **Get Signers** | `getSigners()` | List signatories and their statuses |
| **Template Request** | `createSignatureRequestFromTemplate()` | Create signing request from template |
| **Void Request** | `voidSignatureRequest()` | Void a signing request |
| **Get Info** | `getSignatureRequestInfo()` | Get detailed request info |
| **Send Reminder** | `sendReminderToSignatory()` | Remind a signatory to sign |
| **Get Template** | `getTemplateInfo()` | Get template details |

---

## Log Viewer

The service includes a built-in **log viewer** (`LogViewerController.php`, 8.4KB) that provides:

- Request/response log browsing
- Filtering by date, status, client
- Detailed view of each API call and webhook
- Performance metrics (response_time_ms is included in every API response)

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **ERPNext** | Inbound | Ownership transfer document requests |
| **Moaqib** | Inbound | Transfer document tracking and management |
| **Ta7akum** | Inbound | Signature status monitoring |
| **SignIt** | Outbound/Inbound | Document creation/signing → webhook status updates |
| **Calling platforms** | Outbound | Webhook notifications for signature status changes |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Legal validity** | Digital signatures are legally binding in Saudi Arabia |
| **Buyer + Seller flow** | Both parties sign remotely — no need to be in the same location |
| **Template-based** | Standard transfer documents are pre-defined, reducing errors |
| **Reminder system** | Automated reminders for unsigned documents reduce delays |
| **Void capability** | Supports voiding even partially-signed documents if the sale falls through |
| **Provider flexibility** | Provider interface allows switching from SignIt to DocuSign/Adobe Sign without changing business logic |
| **Performance tracking** | Every API response includes `response_time_ms` for monitoring |
| **Audit trail** | Full request/response + webhook logging for legal compliance |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [ERPNext — Sales Operations](../ERPNext/04-sales-and-order-management.md) | Initiates ownership transfer signatures |
| [Moaqib Portal](../Moaqib/01-moaqib-portal.md) | Tracks transfer document completion |
| [Insurance Service](04-insurance-service.md) | Insurance documents may also require signatures |
| [Ta7akum — Order Management](../Ta7akum/04-order-management.md) | Monitors signature progress in order workflow |

---

*Verified against: `esignature-service` repository — `app/Services/ESignature/ESignatureService.php` (222 lines: forClient, withProvider, createDocument, sendForSignature, getDocumentStatus, downloadDocument, cancelDocument, getSigners, handleWebhook, getTemplateInfo, createSignatureRequestFromTemplate, voidSignatureRequest, getSignatureRequestInfo, sendReminderToSignatory), `app/Http/Controllers/Api/V1/SignatureController.php` (382 lines: voidSignatureRequest with canBeVoided guard, sendReminder with signatory extraction, getSignatureRequestInfo with local+provider merge), `app/Http/Controllers/Api/V1/TemplateController.php` (8.4KB), `app/Http/Controllers/Api/V1/WebhookController.php` (7.6KB), `app/Enums/SignatureRequestStatus.php` (7 statuses: CREATED=10, COMPLETED=20, TRANSFERRED=30, VOIDED=40, REJECTED=50, SIGNED=60, EXPIRED=70 with provider status mapping), `app/Services/ESignature/ProviderResolver.php` (4.9KB), `app/Services/ESignature/Providers/SignItProvider.php` (22.4KB).*
