# ERPNext — CRM & Customer Support

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

ERPNext manages customer relationships and support through a dual CRM architecture and integrated call center. With 95,000+ contacts, the system handles lead tracking, deal management, customer communication, and post-sale support.

---

## Dual CRM Architecture

Syarah operates two CRM systems within ERPNext, each serving a different business need:

| CRM System | Purpose | Used By |
|-----------|---------|---------|
| **Frappe CRM (Sales)** | Standard sales CRM — leads, deals, pipeline management | Sales team |
| **Frappe CRM (Sourcing)** | Car procurement CRM — sourcing leads and supplier deals | Procurement team |

### CRM Configuration

| Setting | Details |
|---------|---------|
| **Lead statuses** | 6 stages in the lead lifecycle |
| **Deal statuses** | 9 stages in the deal pipeline |
| **Lead sources** | 13 different channels where leads originate |
| **Industry categories** | 54 industries for contact classification |
| **Assignment rules** | 17 auto-assignment rules for routing leads to agents |

---

## Sales CRM

### Lead Management

```mermaid
graph LR
    A["Lead arrives<br/>(13 possible sources)"] --> B["Auto-assigned<br/>to sales agent"]
    B --> C["Agent qualifies<br/>the lead"]
    C --> D{"Qualified?"}
    D -->|"Yes"| E["Converted<br/>to Deal"]
    D -->|"No"| F["Lead<br/>closed"]
    E --> G["Deal progresses<br/>through 9 stages"]
    G --> H["Won / Lost"]
```

### Deal Pipeline

Deals progress through 9 stages — the exact stages correspond to the car sales lifecycle, from initial interest through test drive, offer, and closing.

---

## Sourcing CRM

A dedicated CRM pipeline for car procurement:

| Component | Purpose |
|-----------|---------|
| **CRM Lead** | Incoming prospect (dealer or seller with cars to offer) |
| **CRM Deal** | Active sourcing opportunity |
| **CRM Contact** | Contact information for the prospect |
| **CRM Task** | Follow-up tasks within the sourcing workflow |
| **Settings** | Configuration specific to the sourcing pipeline |

---

## Call Center Integration (Five9)

Syarah uses **Five9** as its cloud contact center platform, fully integrated with ERPNext:

| Feature | Business Purpose |
|---------|-----------------|
| **Inbound calls** | Customer calls logged automatically in ERPNext |
| **Outbound calls** | Sales team uses customer data for outbound calling |
| **Call recordings** | Stored and linked to customer records |
| **Inspector calls** | Calls related to inspection appointments tracked separately |
| **Communication log** | Complete history of all customer interactions |

---

## Contact Management

With 95,000+ contacts, the system manages:

| Data | Description |
|------|-------------|
| **Customer records** | All buyers and potential buyers |
| **Supplier contacts** | Car dealers, fleet partners, individual sellers |
| **Organization records** | Company-level contact groupings |
| **Communication history** | All calls, emails, WhatsApp messages linked to contacts |

---

## Customer Support

### Issue Management

| Feature | Description |
|---------|-------------|
| **Issue types** | Categorized support ticket types |
| **Priority levels** | Severity classification for triaging |
| **SLA definitions** | Response and resolution time targets |
| **SLA compliance report** | First response time tracking |

### Issue-to-Sales Mapping

Support issues can be mapped to specific steps in the car sales process — enabling targeted resolution workflows. For example, a delivery complaint routes to the logistics team, while a quality issue routes to the workshop.

### Maintenance Visits

For issues requiring physical inspection:
- **Maintenance schedule** — Planned visit calendar
- **Maintenance visit** — On-site visit records with findings

---

## Cross-Platform CRM Connections

| System | Data Flow |
|--------|-----------|
| **Zoho CRM** | Bidirectional sync — car data shared between ERPNext and Zoho |
| **Syarah.com** | Customer sign-ups and inquiries feed into CRM contacts |
| **Ta7akum** | Customer contacts and order history accessible in admin panel |
| **Five9** | Call logs from the contact center linked to CRM records |
| **WhatsApp** | WhatsApp messages logged — settings configurable per communication channel |
