# Insurance Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — InsuranceService.php, PolicyController.php, WebhookController.php, PolicyRequest.php, YasminaProvider.php, WebhookNotificationService.php, HealthCheckService.php, CacheService.php, LogController.php)  
> **Team**: SE Team

---

## What It Does

The Insurance Service manages **vehicle insurance policies** for cars sold through Syarah. When a customer purchases a car, it needs insurance before delivery and ownership transfer. This service automates the entire insurance lifecycle — requesting quotes, issuing policies, handling approvals/rejections, managing cancellations, and tracking policy documents — all through a unified API that abstracts away the complexity of dealing with insurance providers.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | Automates insurance policy management for car purchases. Without it, the insurance process would be manual — staff would need to contact providers, track document exchanges, and update systems by hand |
| **Who uses it?** | ERPNext (triggers policy requests during the sales pipeline), Ta7akum (monitors insurance status in order management), automated systems (webhook-driven status updates) |
| **What problem does it solve?** | Eliminates manual insurance processing by providing a single API for policy requests, cancellations, and status tracking across any insurance provider |
| **Regulation** | Vehicle insurance is mandatory in Saudi Arabia. Every car sold must have active third-party liability insurance at minimum |

---

## Insurance Provider: Yasmina

The service uses a **provider-based architecture**, similar to the Payment Service. Currently, the active provider is **Yasmina**:

| Aspect | Detail |
|--------|--------|
| **Provider** | Yasmina Insurance Platform |
| **Role** | Insurance aggregator that connects to multiple insurance companies |
| **Integration** | REST API with OAuth2 authentication |
| **Provider file** | `YasminaProvider.php` (19.7KB — the largest service file, indicating complex provider logic) |
| **Authentication** | `provider_client_id` + `provider_client_secret` with token-based session management |

> [!NOTE]
> The service is built on the `InsuranceProviderInterface`, making it possible to add new insurance providers (e.g., Tameeni, Direct Insurance) by implementing the interface without changing any core logic.

---

## Policy Lifecycle

Every insurance policy goes through a defined lifecycle:

```mermaid
stateDiagram-v2
    [*] --> pending: Policy requested
    pending --> approved: Provider approves (webhook)
    pending --> canceled: Provider rejects (webhook)
    approved --> canceled: Policy cancellation requested
    
    note right of pending: Policy created with UUID, awaiting provider response
    note right of approved: Documents generated (policy PDF, invoice)
    note right of canceled: Cancellation document may be required
```

### Policy Statuses

| Status | Code | Meaning |
|--------|:----:|---------|
| **pending** | — | Policy request submitted, awaiting provider decision |
| **approved** | `1` | Provider approved the policy — insurance is active |
| **canceled** | `0` | Policy rejected by provider, or cancelled after approval |

---

## How It Works

### Requesting a Policy

```mermaid
sequenceDiagram
    participant ERPNext as ERPNext / Ta7akum
    participant IS as Insurance Service
    participant Yasmina as Yasmina Provider
    participant Webhook as Webhook Callback

    ERPNext->>IS: POST /api/v1/policies (policy_data, email, meta_data)
    IS->>IS: Authenticate client
    IS->>IS: Look up active provider for client
    IS->>IS: Generate insurance_service_id (UUID v7)
    IS->>IS: Create PolicyRequest record (status: pending)
    IS->>IS: Attach metadata (service ID, client ID, environment)
    IS->>Yasmina: Forward policy request with extra_fields metadata
    Yasmina-->>IS: Response with provider policy ID
    IS->>IS: Update PolicyRequest with ref_id (provider policy ID)
    IS-->>ERPNext: Response with insurance_service_id + provider data
    
    Note over Yasmina,Webhook: Later, asynchronously...
    Yasmina->>IS: POST /api/v1/webhooks/status (policy approved/rejected)
    IS->>IS: Update PolicyRequest status
    IS->>Webhook: Dispatch SendWebhookNotificationJob (notify client)
```

### Cancelling a Policy

The service supports **two cancellation methods**:

| Method | Endpoint | Use Case |
|--------|----------|----------|
| **By Policy ID** | `DELETE /api/v1/policies/{policyId}` | Cancel a specific known policy. Accepts both internal UUID and provider policy ID |
| **By VIN** | `POST /api/v1/policies/cancel-by-vin` | Cancel a policy by Vehicle Identification Number — useful when you know the car but not the policy ID |

**Cancellation rules**:
- Only **approved** policies can be cancelled (checked via `canBeCanceled()`)
- A **cancellation document** can optionally be uploaded (as a file attachment or base64 content)
- An **email** for confirmation can optionally be provided
- The cancellation is forwarded to the provider for processing

### Listing Policies

The `GET /api/v1/policies` endpoint retrieves all policies for the authenticated client from the insurance provider. The response is transformed through `PolicyResponseTransformer` to provide a consistent format regardless of the provider's response structure.

---

## API Endpoints

| Method | Endpoint | Purpose | Auth |
|:------:|----------|---------|:----:|
| **POST** | `/api/v1/policies` | Request a new insurance policy | Client API key |
| **DELETE** | `/api/v1/policies/{policyId}` | Cancel a policy by ID | Client API key |
| **POST** | `/api/v1/policies/cancel-by-vin` | Cancel a policy by VIN | Client API key |
| **GET** | `/api/v1/policies` | List all policies for client | Client API key |
| **POST** | `/api/v1/webhooks/status` | Receive policy status update from provider | Webhook auth |
| **POST** | `/api/v1/webhooks/document` | Receive document update from provider | Webhook auth |
| **GET** | `/api/v1/logs` | View API request/response logs | Client API key |
| **GET** | `/health` | Service health check | None |

---

## Webhook Processing

The Insurance Service receives **two types of webhooks** from insurance providers:

### Status Update Webhook

When Yasmina processes a policy request, it calls back with the approval/rejection status:

| Field | Description |
|-------|-------------|
| **policy.id** | Yasmina's policy ID |
| **policy.provider_policy_id** | The underlying insurance company's policy ID |
| **policy.status** | `1` = Approved, `0` = Rejected/Canceled |

**What happens**:
1. Service validates the webhook against the client
2. Updates the `PolicyRequest` status (approved → active, rejected → canceled)
3. Stores the full provider response including `yasmina_policy_id` and `provider_policy_id`
4. Dispatches `SendWebhookNotificationJob` to notify the calling platform
5. The notification includes `event_type: status_updated` and the new status

### Document Update Webhook

When policy documents are ready (PDF policy document, invoice), Yasmina sends a document webhook:

| Field | Description |
|-------|-------------|
| **policy.policy_url** | URL to download the insurance policy PDF |
| **policy.invoice_url** | URL to download the invoice |
| **policy.provider_policy** | Provider's policy document reference |
| **policy.invoice** | Invoice document reference |
| **policy.cancellation_document** | Cancellation document (if applicable) |

**What happens**:
1. Updates the `PolicyRequest.provider_response` with document URLs
2. Dispatches `SendWebhookNotificationJob` with `event_type: document_updated`
3. Document notifications have a **3-second delay** (vs. immediate for status updates) to ensure documents are fully processed

---

## Client-Provider Architecture

The service supports **multi-client, multi-provider** configuration:

```mermaid
flowchart TD
    C1[Client: ERPNext] --> CP1[Client-Provider Config]
    C2[Client: Ta7akum] --> CP2[Client-Provider Config]
    CP1 --> P1[Yasmina Provider]
    CP2 --> P1
    P1 --> IC1[Insurance Company A]
    P1 --> IC2[Insurance Company B]
    P1 --> IC3[Insurance Company C]
```

| Component | Description |
|-----------|-------------|
| **Client** | A registered platform with `client_id`, authentication credentials, and `is_active` flag |
| **Provider** | An insurance provider (e.g., Yasmina) with `base_url` and configuration |
| **Client-Provider Pivot** | Links a client to a provider with `provider_client_id`, `provider_client_secret`, and `additional_config` |
| **Active Provider** | Each client selects its active provider through the `activeProviders()` relationship |

---

## Data Model

| Entity | Purpose | Key Fields |
|--------|---------|------------|
| **PolicyRequest** | Core policy record | insurance_service_id (UUID v7), client_id, provider_name, status, ref_id (provider policy ID), meta_data, provider_response |
| **Client** | Registered platform | client_id, is_active, providers (relationship) |
| **Provider** | Insurance provider definition | name, base_url, config |
| **ProviderLog** | Provider API call logging | request, response, provider, timestamp |
| **RequestResponseLog** | All API request/response pairs | request data, response data, status code |
| **WebhookNotificationLog** | Outgoing webhook notifications | policy_request_id, event_type, payload, response |
| **ImageContentLog** | Document/image processing logs | content references, processing status |

---

## Metadata Tracking

Every policy request is tagged with standardized metadata:

| Metadata Key | Value | Purpose |
|-------------|-------|---------|
| `insurance_service_id` | UUID v7 | Internal tracking ID |
| `insurance_service_client_id` | Client ID | Which platform requested it |
| `insurance_service_env` | prod/qa/preprod | Environment isolation |

This metadata is sent to the insurance provider as `extra_fields` and returned in webhooks, enabling the service to match each webhook to the correct internal record and prevent cross-environment processing.

---

## Health Monitoring

The service includes a comprehensive `HealthCheckService` (8.9KB) that monitors:

| Check | What It Verifies |
|-------|-----------------|
| **Database** | MySQL connectivity and query performance |
| **Cache** | Redis/cache availability |
| **Provider API** | Yasmina API accessibility |
| **Queue** | SQS queue connectivity |

---

## Caching

The `CacheService` (4.4KB) manages:
- Provider authentication tokens (OAuth2 tokens from Yasmina)
- Frequently accessed policy data
- Configuration caching to reduce database queries

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **ERPNext** | Inbound | Policy requests during car sales pipeline |
| **Ta7akum** | Inbound | Insurance status checks, policy management |
| **Yasmina** | Outbound/Inbound | Policy requests → approval/rejection webhooks + document webhooks |
| **Calling platforms** | Outbound | Webhook notifications for status + document updates |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **Provider abstraction** | Built on interfaces — switching insurance providers requires zero core changes |
| **VIN-based lookup** | Policies can be cancelled by car VIN, not just policy ID — useful for inventory management |
| **Document management** | Automatic tracking of policy PDFs, invoices, and cancellation documents |
| **Audit trail** | Full request/response logging, webhook notification logging, and provider call logging |
| **Environment safety** | Metadata tagging prevents QA policy requests from being processed in production |
| **Cancellation guards** | Only approved policies can be cancelled — preventing invalid state transitions |
| **Compliance** | Every policy interaction is logged for Saudi insurance regulatory compliance |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [ERPNext — Sales Operations](../ERPNext/04-sales-and-order-management.md) | Insurance is triggered during the car sales pipeline |
| [Payment Service](02-payment-service.md) | Insurance premium payments |
| [E-Signature Service](05-esignature-service.md) | Insurance documents may require digital signatures |
| [Ta7akum — Order Management](../Ta7akum/04-order-management.md) | Insurance status visibility in order management |

---

*Verified against: `insurance-service` repository — `app/Services/InsuranceService.php` (264 lines: requestPolicy with UUID v7 + metadata tagging, cancelPolicy by ID/UUID with canBeCanceled guard, cancelPolicyByVin with VIN-based lookup, listPolicies, getProviderForClient → InsuranceProviderFactory), `app/Http/Controllers/PolicyController.php` (212 lines: requestPolicy, cancelPolicy, cancelPolicyByVin, listPolicies with PolicyResponseTransformer), `app/Http/Controllers/WebhookController.php` (155 lines: updateStatus with status→approved/canceled mapping + SendWebhookNotificationJob dispatch, updateDocument with 3-sec delay + document URL extraction), `app/Models/PolicyRequest.php` (STATUS_PENDING/APPROVED/CANCELED, canBeCanceled, updateRefId), `app/Services/Providers/YasminaProvider.php` (19.7KB — full Yasmina REST API integration), `app/Services/WebhookNotificationService.php` (7.5KB — outgoing client notifications), `app/Services/HealthCheckService.php` (8.9KB), `app/Services/CacheService.php` (4.4KB).*
