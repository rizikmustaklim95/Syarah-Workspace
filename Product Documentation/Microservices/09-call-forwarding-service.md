# Call Forwarding Service

> **Audience**: Stakeholders, Product Managers, Business Teams  
> **Last Verified**: April 2026 (code-verified via Syarah MCP — ZiwoCallService, CallForwardingService, CallController, call-forwarding.php config)  
> **Team**: SE Team

---

## What It Does

The Call Forwarding Service routes **inspector-to-customer phone calls through Ziwo VoIP** so that the inspector's personal phone number is never revealed to the customer. Instead, calls appear to come from a Syarah number (DID). All calls are recorded, tracked, and linked to specific inspection appointments.

---

## Business Purpose

| Question | Answer |
|----------|--------|
| **Why does it exist?** | When inspectors call customers to schedule or confirm inspection appointments, the call should come from a Syarah number — not the inspector's personal phone. This protects inspector privacy, ensures call recording for quality/compliance, and enables centralized tracking |
| **Who uses it?** | Inspectors (via the SyarahOps mobile app flow and backend) when calling customers about inspection appointments |
| **What problem does it solve?** | Without VoIP routing, inspectors would use their personal phones — leaving no record, no privacy protection, and no QA capability |
| **Where is it active?** | Currently active in the **UAE market** (default country code `+971`) |

> [!IMPORTANT]
> **Not a mobile app feature**: Ziwo is NOT embedded in the KMP mobile app itself (zero references in the SyarahOps KMP codebase). The Call Forwarding Service is a **server-side microservice** that handles the VoIP routing. The inspector initiates the call from the appointment context, and the backend routes it through Ziwo.

> [!WARNING]
> **Don't confuse with Five9**: Five9 is the **sales agent call center** platform used in Ta7akum for outbound customer calls and auto-dialing. Ziwo (via Call Forwarding Service) is specifically for **inspector calls** to customers regarding inspection appointments. They are completely separate systems.

---

## How Call Forwarding Works

```mermaid
sequenceDiagram
    participant Inspector as Inspector
    participant CFS as Call Forwarding Service
    participant Ziwo as Ziwo VoIP (UAE)
    participant Customer as Customer
    participant CC as Call Center (fallback)

    Inspector->>CFS: Initiate call (appointment_id, customer_phone)
    CFS->>CFS: Create call room (30-min expiry)
    CFS->>CFS: Map inspector → customer via DID number
    CFS->>Ziwo: Route call via VoIP (Syarah DID number)
    Ziwo->>Customer: Call connects (shows Syarah number, NOT inspector's)
    
    Note over Ziwo: Call is recorded (30-sec timeout per attempt)
    
    alt Inspector doesn't answer
        Ziwo->>CC: Fallback → routes to call center number
    end
    
    Ziwo-->>CFS: Call completed (callID, recording URL)
    CFS-->>Inspector: Notify inspector via REST callback
    CFS->>CFS: Log call in MongoDB
```

---

## Key Concepts

### Call Rooms

Every call operates within a **Call Room** — a temporary session that ties together an inspector, a customer, and an appointment:

| Property | Description |
|----------|-------------|
| **Appointment ID** | Links the call to a specific inspection appointment |
| **Inspector number** | The inspector's phone number (masked from the customer) |
| **Customer number** | The customer being called |
| **DID number** | The Syarah "display" number the customer sees (Ziwo-assigned) |
| **Room expiry** | Rooms expire after **30 minutes** of inactivity |
| **Enable/Disable** | Rooms can be explicitly enabled or disabled via API |

### Number Masking

The core privacy feature. When the inspector calls:
1. The Call Forwarding Service maps the inspector's phone to a Ziwo DID number
2. Ziwo places the outbound call using that DID
3. The customer sees the **Syarah DID number** — never the inspector's personal number
4. The customer can call back on that same DID, and it routes back to the inspector (while the room is active)

### Fallback to Call Center

If the **target number doesn't answer** within the configured timeout (default: 30 seconds), Ziwo automatically routes the call to the **call center fallback number** configured in the system. This ensures the customer always reaches someone.

---

## API Endpoints

| Endpoint | What It Does |
|----------|-------------|
| **POST /calls/initiate** | Starts a new call — creates a room and initiates routing |
| **POST /calls/mapping** | Handles incoming Ziwo webhook when a call arrives — maps DID → inspector/customer |
| **POST /calls/end** | Handles call completion webhook — logs the call and notifies the inspector |
| **POST /calls/room/enable** | Enables a call room for a specific appointment ID |
| **POST /calls/room/disable** | Disables a call room (e.g., after appointment is completed) |
| **GET /calls/logs** | Retrieves call log history |

### gRPC Support

In addition to REST, the service also exposes a **gRPC interface** (`CallServiceImplementation`) for high-performance, low-latency call handling from internal services. The gRPC endpoint runs on port `50051`.

---

## Configuration

| Setting | Default | Purpose |
|---------|---------|---------|
| **CALL_PROVIDER** | `ziwo` | Which VoIP provider to use (currently only Ziwo) |
| **ZIWO_CALL_TIMEOUT** | 30 seconds | How long to ring before fallback |
| **ZIWO_CALL_CENTER_NUMBER** | Configured per env | Fallback number if no answer |
| **CALL_ROOM_EXPIRY_MINUTES** | 30 minutes | How long a call room stays active |
| **DEFAULT_COUNTRY_CODE** | `971` (UAE) | Default phone number prefix |
| **CALL_LOG_RETENTION_DAYS** | 30 days | How long call logs are kept |

---

## Inspector Notification Callback

After a call completes, the service notifies the SyarahOps backend (REST API) so the inspector's appointment record is updated:

| Config | Value |
|--------|-------|
| **Notification URL** | `{restapi}/inspection_v3/call/notify-inspector` |
| **Authentication** | Bearer token (configured per environment) |
| **Purpose** | Updates the appointment record with call outcome |

---

## Integration Map

| System | Direction | What Flows |
|--------|-----------|-----------|
| **SyarahOps backend** | Inbound | Call initiation requests (appointment_id, phone numbers) |
| **Ziwo VoIP** | Bidirectional | Outbound call routing → Inbound webhooks (call status, recording) |
| **SyarahOps REST API** | Outbound | Inspector notification callbacks after call completion |
| **MongoDB** | Internal | Call logs, room state, call mapping records |

---

## Key Business Considerations

| Consideration | Detail |
|---------------|--------|
| **UAE-only (currently)** | Ziwo integration is configured for the UAE market. Expanding to KSA would require new DID provisioning |
| **Privacy compliance** | Number masking ensures inspector personal numbers are never exposed to customers |
| **Call recording** | All calls are recorded for quality assurance, dispute resolution, and compliance |
| **Agent performance** | Call data (duration, outcome, time-to-answer) enables QA review and coaching |
| **30-min room expiry** | Call rooms auto-expire, preventing stale mappings |
| **Fallback safety net** | If an inspector doesn't answer, the call automatically routes to the call center — the customer is never left hanging |
| **Cost** | VoIP calls have per-minute costs and recording storage costs on Ziwo's infrastructure |

---

## Related Documentation

| Document | Relevance |
|----------|-----------|
| [SyarahOps — Car Inspections](../Syarah%20Ops/02-car-inspections-inspector-flow.md) | Inspector workflow that triggers calls to customers |
| [SyarahOps — Ta7akum & ERPNext Integration](../Syarah%20Ops/09-ta7akum-erpnext-integration.md) | How inspection appointments flow from Ta7akum |
| [ERPNext — CRM & Customer Support](../ERPNext/08-crm-and-customer-support.md) | Five9 (separate system) for sales agent calls |
| [Ta7akum — Order Management](../Ta7akum/04-order-management.md) | Five9 auto-dialer for sales orders (not inspections) |
