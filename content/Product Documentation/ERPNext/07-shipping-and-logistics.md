# ERPNext — Shipping & Logistics

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

ERPNext manages all car transportation — from picking up purchased cars at supplier locations, transferring them between Syarah warehouses, and delivering sold cars to customers. It also handles the critical **Tanazul** (تنازل) ownership transfer documents required by Saudi law.

---

## Three Types of Shipping

```mermaid
graph TB
    subgraph "Inbound"
        A["Supplier / Seller<br/>→ Syarah warehouse"]
    end

    subgraph "Internal"
        B["Syarah Warehouse A<br/>→ Syarah Warehouse B"]
    end

    subgraph "Outbound"
        C["Syarah warehouse<br/>→ Customer"]
    end

    A --> D["Shipping Order<br/>Dashboard"]
    B --> D
    C --> D
```

| Type | What It Covers | Who's Involved |
|------|---------------|----------------|
| **Inbound** | Cars being shipped FROM suppliers/sellers TO Syarah warehouses | Logistics team + supplier |
| **Internal** | Cars moved between Syarah locations (e.g., from main warehouse to showroom) | Logistics team |
| **Outbound** | Cars being shipped FROM Syarah warehouse TO customers after sale | Logistics team + customer |

---

## Shipping Order Lifecycle

Each shipping order follows this process:

```mermaid
graph LR
    A["Shipping request<br/>created"] --> B["Order assigned<br/>to logistics agent"]
    B --> C["Carrier/trailer<br/>arranged"]
    C --> D["Car picked up"]
    D --> E["In transit"]
    E --> F["Car delivered"]
    F --> G["Delivery<br/>confirmed"]
```

### Shipping Order Details

| Field | Description |
|-------|-------------|
| **Order ID** | SHP-ORD-XXXX format |
| **Supplier/Customer** | Source or destination party |
| **Destination** | Target location |
| **Requested date** | When shipping was requested |
| **Car count** | Number of cars in the shipment |
| **Assignee** | Logistics agent responsible |
| **Status** | Requested → In Progress → Completed |

### Dashboard Interface

The logistics team uses a custom shipping dashboard with:
- **Filter by assignee** — see only your assigned shipments
- **Filter by order number** — search for specific orders
- **Three tabs** — Inbound, Internal, Outbound
- **Sub-tabs** — Requested and In Progress

---

## Ownership Transfer (Tanazul Documents)

### What Is Tanazul?

**Tanazul** (تنازل) is the official Saudi Arabian vehicle ownership transfer process. When a car changes hands, both parties must sign legal transfer documents and update the vehicle registration.

### How It Works in ERPNext

| Step | What Happens |
|------|-------------|
| 1. Car sold | Sales Order completed, delivery prepared |
| 2. Tanazul document created | Ownership transfer paperwork generated |
| 3. Signatures collected | Both parties sign (Syarah + customer) |
| 4. Registration updated | Vehicle ownership officially transferred |
| 5. Record completed | Full audit trail of the transfer maintained |

### AI-Assisted Document Processing

ERPNext includes AI capabilities for document handling:
- **AI Document Upload** — Automated classification and processing of uploaded documents
- **AI Extraction** — Extract key fields from scanned documents (with retry logic for failures)
- **Document Signature Templates** — Standardized signatures for different document types

---

## Inventory Task Coordination

For outbound shipping (delivering cars to customers), the logistics team coordinates preparation:

| Task Type | Description |
|-----------|-------------|
| **Individual car shipping** | Single car delivery to a customer |
| **Company/fleet shipping** | Bulk transport of fleet-purchased cars |
| **Pre-shipping checks** | Final inspection before dispatch |

---

## Reporting

| Report | Business Value |
|--------|---------------|
| **Purchased Cars Pending Shipping** | Cars bought but not yet transported — identifies shipping backlog |
| **Shipping Tracking** | Real-time status of all active shipments |
| **Tanazul Letters** | Ownership transfer document status |

---

## Cross-Platform Connections

| System | Data Flow |
|--------|-----------|
| **Syarah.com** | Customer can track delivery status via order tracking page |
| **Ta7akum** | Delivery dates and shipping status visible in order management |
| **Stock module** | Shipping creates automatic stock transfer entries between warehouses |
| **Sales module** | Delivery Notes linked to Sales Orders — completes the delivery leg |
| **Accounting** | Shipping costs tracked via Landed Cost Voucher (added to car cost) |

---

## Key Business Rules

1. **Tanazul is mandatory** — No car delivery is complete without ownership transfer documentation
2. **IBAN validation** — Saudi bank IBANs validated via SingleView API before ownership transfers
3. **Stock tracking** — Every shipping movement updates the car's location in inventory
4. **Cost allocation** — Shipping costs are attributed to the specific car(s) for profitability analysis
