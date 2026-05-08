# ERPNext — CRM & Customer Support

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `syarahconnector` codebase via Syarah MCP)

---

## Overview

ERPNext manages customer relationships and support through a **dual CRM architecture** and integrated communication systems. With 95,000+ contacts, the system handles lead tracking, deal management, multi-channel customer communication (Five9 calls, WhatsApp, SMS), and post-sale support. The CRM is tightly connected to the sales pipeline, enabling seamless lead-to-order conversion and customer lifecycle management.

**Key fact**: The CRM is not limited to sales. Syarah runs a **separate Sourcing CRM** for car procurement, tracking dealer leads, fleet sale opportunities, and individual seller outreach through its own pipeline and agent assignments.

---

## Dual CRM Architecture

Syarah operates two distinct CRM systems within ERPNext, each serving a different business function:

```mermaid
graph TB
    subgraph "Sales CRM"
        A["Leads from<br/>13 channels"] --> B["Auto-assigned<br/>to sales agents"]
        B --> C["Lead qualification<br/>(6 stages)"]
        C --> D["Deal pipeline<br/>(9 stages)"]
        D --> E["Won → Sales Order"]
    end

    subgraph "Sourcing CRM"
        F["Sourcing leads from<br/>dealers & sellers"] --> G["Assigned to<br/>sourcing agents"]
        G --> H["Sourcing<br/>qualification"]
        H --> I["Deal pipeline"]
        I --> J["Won → Purchase Order"]
    end
```

| CRM System | Purpose | Used By | Pipeline |
|-----------|---------|---------|----------|
| **Frappe CRM (Sales)** | Standard sales CRM — leads from customers interested in buying cars | Sales team | Leads → Deals → Sales Orders |
| **Frappe CRM (Sourcing)** | Car procurement CRM — leads from dealers and individuals offering cars for sale | Procurement team | Sourcing Leads → Sourcing Deals → Purchase Orders |

### CRM Configuration Summary

| Setting | Count | Description |
|---------|:-----:|-------------|
| **Lead statuses** | 6 | Complete lifecycle from new lead through qualification to conversion |
| **Deal statuses** | 9 | Full pipeline from initial interest through closing |
| **Lead sources** | 13 | All channels where leads originate |
| **Industry categories** | 54 | For contact classification and segmentation |
| **Assignment rules** | 17 | Auto-routing leads and tasks to the right agents |

---

## Sales CRM

### Lead Management

```mermaid
graph TD
    A["Lead arrives<br/>(13 possible sources)"] --> B["Auto-assigned<br/>to sales agent<br/>(Assignment Rules)"]
    B --> C["Agent reviews<br/>lead details"]
    C --> D{"Qualified?"}
    D -->|"Yes"| E["Converted<br/>to Deal"]
    D -->|"No"| F["Lead marked<br/>as lost"]
    E --> G["Deal enters<br/>9-stage pipeline"]
```

### Lead Lifecycle — 6 Stages

Leads progress through 6 workflow states, each representing a distinct qualification checkpoint:

| Stage | What This Means | Who Acts |
|-------|----------------|----------|
| **New** | Lead just arrived — unreviewed by any agent | System auto-assigns |
| **Contacted** | Agent has made initial contact (call, WhatsApp, or email) | Sales agent |
| **Qualified** | Agent confirmed the lead has genuine purchase intent | Sales agent |
| **Unresponsive** | Multiple contact attempts made with no response | Sales agent |
| **Converted** | Lead successfully converted to a Deal (pipeline entry) | Sales agent |
| **Lost** | Lead closed with no conversion — reason captured for analytics | Sales agent |

### Lead Sources — 13 Channels

All 13 channels where leads can originate:

| Source Category | Channels | How Leads Enter |
|----------------|----------|----------------|
| **Digital** | Website inquiry, Mobile app inquiry, Social media | Automatic — forms and APIs create leads |
| **Marketing** | Google Ads, Social Ads, SEO organic | Auto-tagged from UTM parameters |
| **Call center** | Inbound call, Outbound call | Five9 creates leads from caller data |
| **Referral** | Customer referral, Dealer referral | Manual creation with source attribution |
| **Events** | Auto shows, Exhibitions, Partnerships | Manual creation after event follow-up |
| **Direct** | Walk-in, Direct contact | Manual creation by showroom or sales staff |

### Deal Pipeline — 9 Stages

Once a lead converts to a Deal, it enters a 9-stage pipeline mapped to the car sales lifecycle:

| Stage | What Happens | Key Actions |
|-------|-------------|-------------|
| **1. Initial Interest** | Customer has expressed interest in a specific car or car type | Agent assigns car options |
| **2. Car Selected** | Customer has narrowed down to a specific vehicle | Photos, specs, and pricing shared |
| **3. Test Drive** | Customer requests or completes a test drive | Test drive scheduled and tracked |
| **4. Offer Made** | Formal price offer presented to the customer | Pricing, financing options discussed |
| **5. Negotiation** | Price or terms being negotiated | Agent works with pricing team |
| **6. Agreement** | Customer agrees to terms | Verbal or written agreement reached |
| **7. Documentation** | Paperwork being processed | ID verification, financing applications |
| **8. Payment** | Customer makes payment | Payment Entry linked to deal |
| **9. Won / Lost** | Deal closed successfully or marked as lost | If Won → Sales Order created |

---

## Sourcing CRM

A dedicated CRM pipeline for car procurement, managed separately from the sales pipeline:

| Component | Purpose |
|-----------|---------|
| **CRM Lead** | Incoming prospect — a dealer, fleet owner, or individual seller with cars to offer |
| **CRM Deal** | Active sourcing opportunity — negotiation underway for specific cars |
| **CRM Contact** | Contact information for the seller (phone, email, company details) |
| **CRM Task** | Follow-up tasks within the sourcing workflow (callback, inspection scheduling, price negotiation) |
| **CRM Settings** | Configuration specific to the sourcing pipeline (stages, assignment rules, SLA) |

### Sourcing-Specific Features

- **Car data capture** — Sourcing leads include vehicle details (make, model, year, condition, asking price)
- **Inspection scheduling** — Leads that pass initial screening get inspection appointments directly from the CRM
- **Price negotiation tracking** — Each stage of negotiation is captured for analytics and training

---

## Assignment Rules — Automatic Lead & Task Routing

ERPNext uses 17 assignment rules to automatically route work items to the right agents. These are custom-configured in the `syarahconnector`.

### How Assignment Rules Work

```mermaid
graph TD
    A["New document<br/>created/updated"] --> B["System checks<br/>17 assignment rules"]
    B --> C{"Rule<br/>matches?"}
    C -->|"Yes"| D["Auto-assign to<br/>designated agent/team"]
    C -->|"No"| E["Check next<br/>rule"]
    E --> C
```

| Feature | Description |
|---------|-------------|
| **Day-based applicability** | Rules can be configured to only apply on certain days of the week |
| **Conditional matching** | Rules match based on document type, field values, and custom conditions |
| **Target field assignment** | Rules can fill a specific field (e.g., `assigned_to`) with the auto-selected agent |
| **Un-assignment** | Rules can also remove assignments when conditions change |
| **Priority ordering** | Rules are evaluated in priority order — first match wins |
| **Monkey-patched enhancement** | Syarah extends ERPNext's standard assignment logic with custom routing capabilities (e.g., skipping rules during certain operations, custom field population) |

### Types of Auto-Assignment

| Routing Type | Example Use Case |
|-------------|-----------------|
| **Lead-to-agent** | New website inquiry → assigned to next available sales agent |
| **Issue-to-team** | Customer complaint about quality → assigned to warranty team |
| **Task-to-agent** | Follow-up call reminder → assigned to the original sales agent |
| **Sourcing-to-agent** | New fleet lead → assigned to fleet sourcing specialist |

---

## Call Center Integration (Five9)

Syarah uses **Five9** as its cloud contact center platform, fully integrated with ERPNext for call tracking, recording, and customer context.

### Five9 Architecture

```mermaid
graph LR
    subgraph "Five9 Cloud"
        A["Inbound calls"]
        B["Outbound calls"]
        C["Call recordings"]
    end

    subgraph "ERPNext"
        D["Five9 Calls<br/>(doctype)"]
        E["Communication Log"]
        F["Inspector Calls<br/>(tracking)"]
        G["Customer / Lead<br/>records"]
    end

    A & B --> D
    D --> E --> G
    C --> D
    B --> F
```

### Five9 Integration Components

| Component | Description |
|-----------|-------------|
| **Five9 Calls** | Custom doctype storing call metadata — caller ID, duration, agent, recording link, call outcome |
| **Five9 Doctypes** | Configuration doctype defining which ERPNext doctypes have integrated call tracking and what mobile field to use for matching |
| **Inspector Calls** | Calls related to inspection appointments tracked separately for inspection operations analytics |
| **Communication Log** | Standard ERPNext Communication Log entries created from Five9 calls, linking them to customer/lead records |
| **Call recordings** | Audio recordings stored in S3, streamed via a proxy endpoint for playback within ERPNext |
| **Call verification** | Automatic verification of call quality and agent adherence |

### Five9 Background Jobs

Three scheduled jobs run every **2 minutes** to keep the call data synchronized:

| Job | Purpose |
|-----|---------|
| **process_five9_calls** | Fetches new call records from Five9 and creates Five9 Calls documents in ERPNext |
| **process_five9_call_verification** | Runs call quality verification checks on recent calls |
| **process_five9_recordings** | Downloads and stores call recordings, linking them to the corresponding Five9 Calls documents |

---

## WhatsApp Messaging Integration

ERPNext includes a comprehensive WhatsApp integration for customer communication, managed through dedicated doctypes.

### WhatsApp Architecture

| Component | Description |
|-----------|-------------|
| **WhatsApp Settings** | Central configuration — gateway URL, access key with expiration tracking, API parameters |
| **WhatsApp Event** | Trigger definitions — which workflow transitions send WhatsApp messages |
| **WhatsApp Parameter** | Template variables — dynamic fields inserted into message templates (e.g., customer name, order number) |
| **WhatsApp Log** | Audit trail — every sent message logged with status, recipient, and content |

### How WhatsApp Messages Are Triggered

WhatsApp messages are triggered through the **Workflow Event** system (shared with SMS):

1. **Blueprint-driven** — When a document transitions between workflow states, the system checks for matching Workflow Events
2. **Channel selection** — Each Workflow Event specifies a channel (WhatsApp, SMS, Email). If the channel is WhatsApp, the WhatsApp sending flow is invoked
3. **Template processing** — The message template is populated with WhatsApp Parameters (customer name, order details, dates)
4. **API call** — Message sent via the configured WhatsApp gateway with authentication
5. **Logging** — The WhatsApp Log captures the send status, recipient number, and message content

### WhatsApp Settings Configuration

| Setting | Description |
|---------|-------------|
| **Gateway URL** | The API endpoint for the WhatsApp messaging service |
| **Access key** | Authentication token for the gateway |
| **Key expiration** | Automatic tracking of when the access key expires (auto-refreshed via a cron job in `cron_jop/utils.py`) |
| **Parameters table** | WhatsApp Parameters defining the dynamic data fields available for templates |

---

## Customer Support

### Issue Management

| Feature | Description |
|---------|-------------|
| **Issue types** | Categorized support ticket types — each type can be linked to specific Sales Order steps |
| **Priority levels** | Severity classification for triaging (Critical, High, Medium, Low) |
| **SLA definitions** | Response and resolution time targets per priority level |
| **SLA compliance report** | First Response Time tracking — measures how quickly agents respond |
| **Customer complaints** | Dedicated complaint workflow for formal customer grievances |

### Issue-to-Sales Order Step Mapping

One of the most powerful CRM features is the ability to map issue types to specific steps in the car sales process:

| Configuration | Purpose |
|--------------|---------|
| **Issue Type Applicable Sales Order Step Blocks** | Linking table that maps each issue type to the Sales Order step where it's most relevant |
| **Routing logic** | When a customer files a support issue, the system can identify which stage of the sales process the issue relates to and route it to the appropriate team |

For example:
- A **delivery timing complaint** routes to the logistics team (Shipping step)
- A **car quality issue** routes to the workshop team (Pre-delivery inspection step)
- A **payment confusion** routes to the finance team (Payment step)

### Customer Complaints

| Component | Description |
|-----------|-------------|
| **Complaint doctype** | Dedicated tracking for formal customer complaints |
| **Complaint workflow** | Status management from "New" through "Under Investigation" to "Resolved" |
| **Resolution tracking** | What was done to resolve the complaint, linked to any compensation or follow-up actions |

---

## Contact Management

With 95,000+ contacts, the system manages:

| Data | Description |
|------|-------------|
| **Customer records** | All buyers and potential buyers — linked to Sales Orders, Returns, and Warranty Claims |
| **Supplier contacts** | Car dealers, fleet partners, individual sellers — linked to Purchase Orders |
| **Organization records** | Company-level contact groupings for fleet sales and B2B relationships |
| **Communication history** | All calls (Five9), WhatsApp messages, emails, and internal notes linked to contacts |
| **National ID** | Saudi national ID validation (10 digits, must start with 1, 2, or 7) on customer records |
| **Bank accounts** | Customer bank accounts with IBAN validation for refund processing |

---

## Maintenance Visits

For issues requiring physical inspection:

| Component | Description |
|-----------|-------------|
| **Maintenance schedule** | Planned visit calendar based on SLA commitments |
| **Maintenance visit** | On-site visit records with detailed findings |
| **Link to workshop** | If the visit identifies a repair need, it can trigger a workshop work order |

---

## Cross-Platform CRM Connections

| System | Data Flow |
|--------|-----------|
| **Zoho CRM** | Bidirectional sync — car data, leads, and deals shared between ERPNext and Zoho. Sync flags on records control which direction data flows |
| **Syarah.com** | Customer sign-ups, inquiries, and website behavior feed into CRM contacts and leads |
| **Ta7akum** | Customer contacts and order history visible in the Ta7akum admin panel |
| **Five9** | Call logs from the cloud contact center auto-create records in ERPNext every 2 minutes |
| **WhatsApp** | Message sending via gateway API; all messages logged; auto-triggered by workflow events |
| **Mazad** | Auction participants become leads/contacts in the CRM for follow-up |
| **Syarah Ops** | Inspector call tracking uses the [Call Forwarding Service](../Microservices/09-call-forwarding-service.md) (Ziwo VoIP, separate from Five9) for number-masked calls to customers during inspection scheduling |
