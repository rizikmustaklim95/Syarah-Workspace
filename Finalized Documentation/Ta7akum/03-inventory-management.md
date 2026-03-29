# Ta7akum — Inventory Management

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Inventory management in Ta7akum covers the entire lifecycle of a car listing — from the moment a car enters the system until it's sold, returned, or removed. This is the core of Ta7akum's daily operations, managed primarily through the **Online Cars Admin** section.

---

## The Car Listing Lifecycle

Every car listing on Syarah.com passes through a defined set of statuses:

```mermaid
stateDiagram-v2
    [*] --> NewPost: Car created
    NewPost --> Pending: Submitted for review
    Pending --> Active: Approved & published
    Pending --> Inactive: Needs changes
    Pending --> Deleted: Rejected
    Active --> Sold: Customer purchased
    Active --> Inactive: Temporarily hidden
    Active --> Deleted: Removed from platform
    Inactive --> Active: Re-activated
    Sold --> [*]
    Deleted --> [*]

    note right of Active: Visible on Syarah.com
    note right of Inactive: Hidden from customers
```

### Car Listing Statuses Explained

| Status | What It Means | Who Can Change It |
|--------|--------------|-------------------|
| **New Post** | Car listing just created, not yet processed | System (automatic) |
| **Pending** | Under review — content team checking photos, specs, pricing | Content team |
| **Active** | Live on Syarah.com — visible to customers | Operations team, content team |
| **Inactive** | Exists but hidden from customers (e.g., pricing change, maintenance) | Operations team |
| **Sold** | Customer purchased this car — transaction completed | System (automatic when order completes) |
| **Deleted** | Removed from the platform entirely | Operations team (requires reason) |
| **Drafted** | Saved as a draft — not yet submitted for review | Operations team |
| **External Car** | Sourced from outside the Syarah ecosystem | System |
| **Deactivated by Subscription** | Dealer's subscription expired, listing auto-hidden | System (automatic) |

### Special Status: Reserved (Used Cars Only)

Used cars have an additional layer:

| Reserved Status | Meaning |
|----------------|---------|
| **Available** | Open for purchase by any customer |
| **Reserved** | Held for a specific buyer — deposit paid or order in progress |

---

## How Cars Enter the System

Cars arrive in Ta7akum from three sources:

```mermaid
graph LR
    subgraph "Source 1: Manual Entry"
        A1["Operations team<br/>creates listing manually<br/>via 'Add Car' form"]
    end

    subgraph "Source 2: ERPNext Sync"
        A2["Car processed in ERPNext<br/>(inspected, photographed,<br/>pricing set)"]
        A2b["Synced to Ta7akum<br/>via SingleView API"]
    end

    subgraph "Source 3: Automated Feed"
        A3["Dealer inventory feed<br/>auto-imports cars<br/>via Cars Feeding Rules"]
    end

    A1 --> B["Car Listing<br/>in Ta7akum"]
    A2 --> A2b --> B
    A3 --> B
```

### Manual Car Listing Creation

When creating a car listing manually, the operations team fills in:

| Category | Information Required |
|----------|---------------------|
| **Identity** | Make, model, year, trim/extension |
| **Condition** | New or used |
| **Pricing** | Base price, original (drop) price, discount |
| **Specifications** | Engine, transmission, fuel type, drivetrain, body type, seats, doors |
| **Appearance** | Exterior color, interior color |
| **Location** | City, dealer, branch |
| **Origin** | Saudi or imported; customs status |
| **Mileage** | Odometer reading (used cars only) |
| **Media** | Photos (exterior, interior, engine), video, 360° spin, VIN photo |

### Cars Feeding Rules (Automated Import)

For high-volume dealer partnerships, cars can be automatically imported into Ta7akum:

- **Rules define** which cars qualify (make, model, condition, price range)
- **Data is synced** from dealer inventory systems
- **Keeps listings fresh** — availability and pricing auto-updated
- **Reduces manual work** — no need to create each listing by hand

---

## Content Review & Publication Process

Before a car appears on Syarah.com, the content team reviews it:

```mermaid
graph TD
    A["Car listing created or<br/>updated with new content"] --> B["Content team reviews:<br/>• Photo quality<br/>• Spec accuracy<br/>• Description completeness<br/>• Pricing validity"]
    B --> C{"Passes review?"}
    C -->|Yes| D["Status → Active<br/>Published on Syarah.com"]
    C -->|No| E["Rejected with reason<br/>Sent back for corrections"]
    E --> F["Operations fixes issues"]
    F --> A
```

### Image Review Standards

| Requirement | Details |
|------------|---------|
| **Photo categories** | Exterior, interior, engine — each must have adequate coverage |
| **AI background removal** | Available for both exterior and interior photos to create professional-looking images |
| **Image tags** | Photos are tagged for proper categorization |
| **Image ordering** | Drag-and-drop to set which photo appears first |

### Rejection Reasons

When a listing is rejected, the reviewer must select a standardized reason:

| Reason | When Used |
|--------|-----------|
| Car not available at showroom | Physical car can't be located |
| Price not updated | Pricing is outdated or incorrect |
| Car is sold | Already sold through another channel |
| Other | Custom reason with explanation |

---

## Inventory Operations

### Car Search & Filtering

Operations teams can find any car using 20+ filters:

| Filter Category | Examples |
|----------------|----------|
| **Vehicle identity** | Make, model, year, condition (new/used) |
| **Financial** | Price range, mileage |
| **Location** | City, dealer |
| **Appearance** | Color, body type |
| **Status** | Active, inactive, sold, pending, etc. |
| **Content** | Has specs template, structured data status, photo count |
| **Listing type** | Post type, reserved status |

### Bulk Operations

| Operation | What It Does |
|-----------|-------------|
| **Bulk inventory update** | Update pricing, availability, or status for multiple new cars at once |
| **Data export** | Export filtered car listings to Excel for reporting and analysis |
| **New cars inventory refresh** | Batch update stock levels by dealer, make, model, and city |

### Deleted & Rejected Cars Archive

All removed cars are tracked in a searchable archive with:
- Who deleted the listing and when
- The specific reason for deletion
- The ability to audit patterns (e.g., high rejection rates from specific dealers)
- Option to recover incorrectly deleted listings

---

## Car Detail Management

Each car listing contains detailed information organized into sections:

| Section | What's Included |
|---------|----------------|
| **Header** | Car identity, current status, make/model/year |
| **Pricing** | Base price, original price, who last updated pricing and when |
| **Orders** | All cash and finance orders associated with this car |
| **Inspection** | Link to inspection report (if inspected) |
| **Sourcing** | Where the car was sourced from (dealer, individual, auction) |
| **Images** | All photos organized by category |
| **Specifications** | Full technical specs |

### Quick Actions Available from Car Detail

| Action | Business Purpose |
|--------|-----------------|
| **Edit** | Update any car information |
| **Delete** | Remove listing (requires reason) |
| **Request Inspection** | Trigger an inspection for this car |
| **View Inspection Report** | See the inspection results |
| **View on Website** | See exactly what customers see on Syarah.com |

---

## Activity Logging & Audit Trail

Every significant action on a car listing is logged:

| What's Tracked | Details |
|---------------|---------|
| **Who** | Which admin user performed the action |
| **What** | The specific change made (price update, status change, image upload, etc.) |
| **When** | Timestamp of the action |
| **Before/After** | Previous and new values for data changes |

This provides full accountability and the ability to trace any change back to a specific person and time.

---

## Cross-Platform Connections

### Ta7akum → Syarah.com
- Active car listings are displayed on the website
- Car details, photos, pricing all flow from Ta7akum to the customer experience
- Publication/deactivation in Ta7akum immediately affects website visibility

### Ta7akum ↔ ERPNext
- Car inventory data syncs via the **SingleView API**
- Each car in ERPNext has a sync flag (`Sync With Thkm`) that controls whether it appears in Ta7akum
- ERPNext provides sourcing details (dealer info, purchase price, workshop status)
- When a car sells, the ERPNext Sales Order links back to the Ta7akum Order ID

### Ta7akum ← Syarah Ops
- Inspection reports and professional photos flow from Syarah Ops through ERPNext into Ta7akum
- Content team reviews photos that were captured by photographers in the field
