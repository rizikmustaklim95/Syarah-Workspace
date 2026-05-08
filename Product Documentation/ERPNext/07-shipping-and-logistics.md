# ERPNext — Shipping & Logistics

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `syarahconnector` codebase via Syarah MCP)

---

## Overview

ERPNext manages all car transportation — from picking up purchased cars at supplier locations, transferring them between Syarah warehouses, and delivering sold cars to customers. It also handles the critical **Tanazul** (تنازل) ownership transfer documents required by Saudi law, spare key logistics, and AI-powered document processing.

**Key fact**: Shipping Orders are deeply integrated with both Ta7akum and the Car Publishing Tracking pipeline. When a Shipping Order is put into "Requested" state, the car's publishing status automatically moves to "Ready For Shipping". When shipped, it moves to "Pending Receival". This ensures the pipeline always reflects the car's actual logistics status.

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

| Type | What It Covers | Who's Involved | Key Validation |
|------|---------------|----------------|----------------|
| **Inbound** | Cars being shipped FROM suppliers/sellers TO Syarah warehouses | Logistics team + supplier | No special validation |
| **Internal** | Cars moved between Syarah locations (e.g., from main warehouse to showroom) | Logistics team | Cars must be checked in (not "In Transit"); destination must be different from current location type |
| **Outbound** | Cars being shipped FROM Syarah warehouse TO customers after sale | Logistics team + customer | Requires delivery document, shipment policy, shipping date, and receival date for completion |

### Shipping Order Types & Subtypes

Each Shipping Order carries a **Shipping Order Type** that classifies it:

| Component | Description |
|-----------|-------------|
| **Shipping Order Type** | Master classification (e.g., "Inbound from Supplier", "Internal Transfer", "Customer Delivery") |
| **Type** | High-level category: Inbound, Internal, or Outbound |
| **Item Location Entry Type** | Automatically determines what type of location entry is created when the car arrives |
| **Shipping Request Subtype** | Further categorization within each type (e.g., "Return Pickup", "Fleet Delivery") |

---

## Shipping Order Lifecycle

```mermaid
graph LR
    A["Draft<br/>(created)"] --> B["Requested<br/>(submitted)"]
    B --> C["In Progress<br/>(shipping started)"]
    C --> D{"All cars<br/>shipped + received?"}
    D -->|"Yes"| E["Completed<br/>(auto-transition)"]
    D -->|"No"| C
```

### Shipping Order Details

| Field | Description |
|-------|-------------|
| **Order ID** | Unique Shipping Order identifier |
| **Supplier/Customer** | Source or destination party |
| **From location** | Source Item Location |
| **To location** | Destination Item Location |
| **Requested by** | Auto-filled with the user who created the order + timestamp |
| **Car count** | Number of cars in the shipment |
| **Transport mode** | How the cars are being transported (Truck/Driver or 3PL) |
| **3PL supplier** | If transport mode is "3PL", which third-party logistics provider |
| **Sales Order reference** | For outbound orders, the linked Sales Order |
| **Reference doctype** | Can be linked to Return Orders, Requests List, or other source documents |
| **Shipping/Receival %** | Automatically calculated percentages showing shipping and receival progress |

### Shipping Order Cars (Child Table)

Each car in a Shipping Order tracks:

| Field | Description |
|-------|-------------|
| **Car ID** | Item code of the car |
| **Initial location** | Where the car currently is (auto-fetched from Item Location Ledger) |
| **Initial location type** | Location type classification |
| **Plate & VIN** | Vehicle identification |
| **Shipping date** | When the car was actually shipped |
| **Receival date** | When the car was actually received |
| **Delivery document** | Proof of delivery (required for outbound completion) |
| **Shipment policy** | Shipping insurance policy (required for outbound completion) |
| **Transport mode** | Per-car transport method (inherits from parent or set individually) |

### Automatic Completion

A Shipping Order **automatically transitions to "Completed"** when:
1. **Shipping percentage = 100%** — All cars have a shipping date
2. **Receival percentage = 100%** — All cars have a receival date
3. **Outbound additional checks** — For outbound orders, each car must also have a delivery document and shipment policy

The percentages are calculated as: `(cars with date / total cars) × 100`

---

## What Happens When a Car Is Shipped

### Delivery Note on_submit Pipeline

When a Delivery Note is submitted in ERPNext (marking that a car has been delivered to a customer), the system triggers a cascade of automated operations:

```mermaid
graph TD
    A["Delivery Note<br/>submitted"] --> B["Car Publishing Tracking<br/>→ 'Sold'"]
    A --> C["Remove car from<br/>Shipping Orders"]
    A --> D["Clean up<br/>Document Upload records"]
    A --> E{"Is car status<br/>'Pending Receival'?"}
    E -->|"Yes"| F["Create return<br/>Item Location Entry"]
    E -->|"No"| G["No action"]
    C --> H{"Shipping Order<br/>now empty?"}
    H -->|"Yes"| I["Auto-delete<br/>Shipping Order"]
    H -->|"No"| J["Keep order<br/>(other cars remain)"]
```

1. **Publishing tracking update** — The car's publishing status moves to "Sold", removing it from active inventory views

2. **Shipping Order cleanup** — The car is removed from any Shipping Orders it belongs to. If a Shipping Order has no remaining cars after this removal, the entire Shipping Order is automatically deleted

3. **Document Upload cleanup** — Any pending Document Upload records for this car are cleaned up

4. **Pending Receival handling** — If the car's Car Publishing Tracking status was "Pending Receival" (meaning it was in transit when sold), the system creates a return Item Location Entry with:
   - The same plate number details propagated to the new entry
   - Proper posting date and time set
   - Entry automatically submitted

### Car Publishing Tracking Integration

Shipping events directly update the Car Publishing Tracking status:

| Shipping Event | Publishing Tracking Status |
|---------------|---------------------------|
| Shipping Order → "Requested" | Car moves to "Ready For Shipping" (from "Purchased") |
| Shipping Order → "Shipped" | Car moves to "Pending Receival" (from "Ready For Shipping") |
| Delivery Note submitted | Car moves to "Sold" |

### Requests List Integration

When a Shipping Order with `reference_doctype = "Requests List"` transitions to "Shipped", the system automatically updates the linked Requests List document, setting `current_step_status` to "Completed". This closes the logistics step in the broader request workflow.

---

## Item Location Entry — Physical Location Tracking

Every car movement creates an **Item Location Entry** that records the car's physical location transition:

| Field | Description |
|-------|-------------|
| **Item Location Entry Type** | Determined by the Shipping Order Type configuration |
| **Supplier** | Associated supplier (for inbound/internal movements) |
| **Items** | List of cars with item code, name, VIN, and plate details |
| **Plate parsing** | The system automatically parses plate strings (e.g., "أ ب ت - 1234") into individual text characters and number components for structured storage |
| **Shipping Order reference** | Links back to the originating Shipping Order |

---

## Transport Management

### Car Carrier Trailer

For bulk car transportation, Syarah manages a fleet of car carrier trailers:

| Component | Description |
|-----------|-------------|
| **Trailer registration** | Each trailer tracked as a document with capacity and availability |
| **Capacity tracking** | How many cars each trailer can carry |
| **Assignment** | Trailers assigned to specific Shipping Orders |

### Transport Mode Options

| Mode | Description |
|------|-------------|
| **Truck/Driver** | Syarah's own logistics team using company vehicles |
| **3PL** | Third-party logistics provider — specified per Shipping Order or per car |

When 3PL is selected, the 3PL supplier name is tracked at both the order level and per-car level for accurate cost attribution.

---

## Ownership Transfer (Tanazul Documents)

### What Is Tanazul?

**Tanazul** (تنازل) is the official Saudi Arabian vehicle ownership transfer process. When a car changes hands, both parties must sign legal transfer documents and update the vehicle registration with the relevant authorities.

### Ownership Transfer Order

The Ownership Transfer Order doctype manages the complete transfer lifecycle:

| Field | Description |
|-------|-------------|
| **Original owner** | The seller (individual or supplier) |
| **Original owner type** | Whether the seller is a Customer or Supplier |
| **Vehicle registration owner ID** | The ID number of the registered vehicle owner |
| **Supplier Vehicle Registration Owner ID** | For supplier sales, this ID is synced back to the Supplier master record |
| **Purchase date** | When the car was originally purchased |
| **Task owner** | The employee managing this transfer |
| **Expiry date** | Deadline for completing the transfer |
| **Documents table** | All transfer-related documents attached |

### Ownership Transfer Request

A broader request document that can contain multiple cars:

| Field | Description |
|-------|-------------|
| **Cars** | Child table listing all cars in the transfer request |
| **Status** | Workflow-managed status tracking |
| **Reference to original purchase** | Links back to the source procurement |

### IBAN Validation

Before any ownership transfer involving payment, the system validates the Saudi bank IBAN:
- **IBAN verification** via SingleView API
- **Mock IBAN Validation** doctype available for testing in non-production environments
- Validated IBANs are stored on the customer/supplier record for future use

---

## AI-Powered Document Processing

ERPNext includes AI capabilities for streamlining the document-heavy shipping and ownership transfer processes.

### AI Document Upload

| Feature | Description |
|---------|-------------|
| **Automated classification** | Documents are automatically classified by type when uploaded |
| **OCR extraction** | Key fields extracted from scanned documents |
| **AI Extraction Retry** | If extraction fails, the system automatically retries with configurable retry logic |

### Document Signature Templates

Standardized signature templates for different document types:
- Each template defines required signature roles and fields
- Templates are linked to specific document types
- Pre-populated with role-based signer information

---

## Spare Key Management

Syarah tracks spare car keys through a dedicated logistics process:

### Spare Key Task

| Component | Description |
|-----------|-------------|
| **Spare Key Task** | Work item for locating, tracking, or delivering spare keys |
| **Spare Key Request** | Formal request when a spare key needs to be sourced or delivered |
| **Key delivery tracking** | Status tracking from request through delivery confirmation |

### Finance Key Shipment

For high-value finance deals, key handover is tracked as a separate logistics item:
- Key Shipment document tracks the physical handover
- Links to the Sales Order and customer record
- Maintains chain of custody documentation

---

## Shipping Dashboard Interface

The logistics team uses a custom shipping dashboard with:

| Feature | Description |
|---------|-------------|
| **Filter by assignee** | See only shipments assigned to you |
| **Filter by order number** | Search for specific orders |
| **Three main tabs** | Inbound, Internal, Outbound |
| **Sub-tabs per type** | Requested and In Progress views |
| **Progress indicators** | Shipping % and Receival % for each order |
| **Ta7akum shipping document** | One-click issuance of shipping documents via Ta7akum API |

### Ta7akum Shipping Document Issuance

For outbound shipping, the system integrates with Ta7akum to issue shipping documents:

1. **Dialog data collection** — Employee name, location details, customer phone (must be 10 digits, start with "05"), delivery dates, shipping type
2. **API call** — System calls Ta7akum API (`/erpnext_v1/ar/shipping-document/issue`) with payload
3. **Response handling**:
   - **Success** → Shipping document PDF downloaded and attached to the Shipping Order
   - **Payment Required** → Customer has outstanding balance; payment status set to "Pending"
   - **City Not Available** → Selected city doesn't support this shipping method
   - **Shipping Not Available** → Selected shipping method not available for this city/route
4. **All API calls logged** in the API Calls Log for audit

---

## Shipping Reports

| Report | Business Value |
|--------|---------------|
| **Purchased Cars Pending Shipping** | Cars bought but not yet transported — identifies shipping backlog |
| **Shipping Tracking** | Real-time status of all active shipments with progress percentages |
| **Tanazul Letters** | Ownership transfer document status and pipeline |
| **Items In Transit** | Cars currently between locations (Item Location type = "In Transit") |

---

## Cross-Platform Connections

| System | Data Flow |
|--------|-----------|
| **Ta7akum** | Shipping documents issued via API; return shipping managed through configurable workflow actions; delivery dates and status visible in order management |
| **Syarah.com** | Customer can track delivery status via order tracking page on the website |
| **Stock module** | Every shipping movement creates automatic Item Location Ledger entries, updating the car's physical location |
| **Sales module** | Delivery Notes linked to Sales Orders — completes the delivery leg of the sales process |
| **Accounting** | Shipping costs tracked via Landed Cost Voucher (added to car cost for profitability analysis) |
| **Publishing pipeline** | Car Publishing Tracking automatically updated at each shipping stage (Purchased → Ready For Shipping → Pending Receival → Sold) |
| **Return Orders** | Return shipping creates draft Shipping Orders that auto-transition to "Requested" when the car is delivered to a shipping point |

---

## Key Business Rules

1. **Tanazul is mandatory** — No car delivery is complete without ownership transfer documentation
2. **IBAN validation required** — Saudi bank IBANs validated via SingleView API before ownership transfers or refunds
3. **Stock tracking** — Every shipping movement updates the car's location in the Item Location Ledger
4. **Cost allocation** — Shipping costs are attributed to the specific car(s) for profitability analysis through Landed Cost Vouchers
5. **Internal transit validation** — For internal transfers, cars must be checked in (not "In Transit") and the destination must be a different location type than the source
6. **Outbound completion requirements** — Outbound Shipping Orders require delivery documents and shipment policies per car before completion
7. **Phone validation** — Customer phone numbers on shipping documents must be exactly 10 digits and start with "05" (Saudi mobile format)
