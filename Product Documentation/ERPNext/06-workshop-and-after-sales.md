# ERPNext — Workshop & After-Sales

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: April 2026 (code-verified against `syarahconnector` codebase via Syarah MCP)

---

## Overview

The Workshop module handles three distinct types of work:
1. **Pre-sale refurbishment** — Getting purchased cars ready for sale (cleaning, repairs, detailing)
2. **Post-sale warranty claims** — Processing warranty claims when customers report issues after purchase
3. **Post-sale vehicle returns** — Full vehicle returns, partial refunds, workshop repairs, and compensation

ERPNext manages the entire lifecycle — from work order creation through parts consumption to quality checks, warranty cost calculation, and automated payment processing to external service centers.

**Key fact**: The Workshop module is deeply interconnected with Finance. A single warranty claim can trigger an automatic chain: Warranty Claim → Purchase Invoice → Outward Payment Request → Payment Entry — all without manual intervention.

---

## Workshop Operations

### Pre-Sale: Car Refurbishment

```mermaid
graph TD
    A["Car arrives from<br/>purchasing pipeline"] --> B["Full refurbishment<br/>assessment"]
    B --> C["Work order<br/>created"]
    C --> D["Fixing permit<br/>authorized"]
    D --> E["Spare parts<br/>issued"]
    E --> F["Work in<br/>progress"]
    F --> G["Quality<br/>check"]
    G --> H["Refurbishment<br/>complete"]
    H --> I["Car enters<br/>publishing pipeline"]
```

Every car goes through refurbishment before publication. This involves:

| Activity | Team | Description |
|----------|------|-------------|
| **Assessment** | Workshop coordinator | Evaluate what work is needed — visual, mechanical, and cosmetic inspection |
| **Work order creation** | Workshop coordinator | Define the scope of repairs and detailing in a Car Work Order |
| **Authorization** | Workshop manager | Approve the repair scope via a Fixing Permit |
| **Parts allocation** | Spare parts team | Issue required parts from inventory (triggers the 4-way expense routing — see Doc 05) |
| **Execution** | Workshop technicians (internal or E-Workshop) | Perform the actual refurbishment work |
| **Quality check** | QA inspector | Verify work quality before releasing |
| **Completion** | System | Car moves to photography → publishing pipeline |

### Post-Sale: Maintenance Requests

When a customer reports an issue after purchase:

```mermaid
graph TD
    A["Customer reports<br/>issue"] --> B["Maintenance<br/>request created"]
    B --> C["Workshop team<br/>reviews"]
    C --> D["Work order<br/>created"]
    D --> E["Parts issued<br/>+ repair executed"]
    E --> F["Quality<br/>verified"]
    F --> G["Car returned<br/>to customer"]
```

---

## The Fixing Permit System

Before any repair work begins, a **Fixing Permit** must be authorized. This is the core cost-control mechanism for the workshop.

### Fixing Permit Structure

```mermaid
graph TD
    A["Fixing Permit<br/>(authorization document)"] --> B["Job 1:<br/>Replace bumper"]
    A --> C["Job 2:<br/>Repaint door"]
    A --> D["Job 3:<br/>Fix AC compressor"]
    B --> E["Reason: Front collision<br/>damage"]
    C --> F["Reason: Paint chips<br/>and scratches"]
    D --> G["Reason: Customer<br/>complaint"]
```

| Component | What It Contains | Business Purpose |
|-----------|-----------------|-----------------|
| **Fixing Permit** | Authorization document with overall scope, linked to the car and work order | Prevents unauthorized work and controls costs |
| **Fixing Permit Job** | Individual tasks within the permit (e.g., "replace bumper", "repaint door") | Tracks each repair task separately with cost and status |
| **Fixing Permit Reasons** | Why each repair is needed (damage report, inspection finding, customer complaint) | Audit trail for why each cost was incurred |

### Fixing Permit Details

| Field | Description |
|-------|-------------|
| **Car reference** | Which car the permit is for (linked to Item master) |
| **Work order** | The Car Work Order this permit authorizes |
| **Authorization** | Manager approval with timestamp |
| **Total estimated cost** | Sum of all job cost estimates |
| **Previous work orders** | Link to any previous work done on this car |
| **Status** | Open → In Progress → Completed |

### Fixing Permit Job Details

Each job within a permit tracks:
- **Job description** — What work needs to be done
- **Estimated cost** — Budget for this specific repair
- **Actual cost** — What the repair actually cost (filled after completion)
- **Status** — Pending → In Progress → Completed
- **Technician** — Who performed the work
- **Completion notes** — Post-work remarks

---

## E-Workshop Integration

Syarah uses an external workshop management system called **E-Workshop** for managing technician scheduling and logistics at physical workshop locations. ERPNext integrates bidirectionally with E-Workshop.

### How the Integration Works

```mermaid
graph LR
    subgraph "ERPNext"
        A["Fixing Permit<br/>approved"]
        B["Work Order<br/>created"]
        C["Cost tracking<br/>& approval"]
        D["Quality<br/>sign-off"]
    end

    subgraph "E-Workshop"
        E["Technician<br/>assigned"]
        F["Work<br/>scheduled"]
        G["Work<br/>executed"]
        H["Status<br/>updates"]
    end

    A --> B
    B -->|"open_work_order()"| E
    E --> F --> G --> H
    H -->|"close_work_order()"| C --> D
```

### Role Division

| System | Responsibilities |
|--------|-----------------|
| **ERPNext** | Authorization (Fixing Permits), cost approval, financial tracking, SLA monitoring, quality sign-off, spare parts management |
| **E-Workshop** | Technician scheduling, work execution tracking, daily task management, logistics coordination |

### E-Workshop Configuration

| Setting | Description |
|---------|-------------|
| **E-Workshop Settings** | Central configuration doctype controlling the API connection |
| **E-Workshop ID** | Each Car Work Order can carry an `eworkshop_id` linking it to the E-Workshop system |
| **Bidirectional events** | `open_work_order()` pushes work to E-Workshop; `close_work_order()` returns completion status |

---

## Spare Parts Management

### Spare Parts Request Lifecycle

```mermaid
graph TD
    A["Work order needs<br/>specific parts"] --> B["Spare Parts<br/>Request created"]
    B --> C["Spare Parts<br/>Purchase Request"]
    C --> D{"Parts in<br/>stock?"}
    D -->|"Yes"| E["Parts issued via<br/>Stock Entry"]
    D -->|"No"| F["Purchase Order<br/>created for parts"]
    F --> G["Parts received<br/>from supplier"]
    G --> E
    E --> H["Expense routing<br/>(4-way decision)"]
    H --> I["Cost tracked<br/>per car"]
```

### How Spare Parts Expenses Are Routed

When parts are issued via a Stock Entry (Material Issue), the system uses the 4-way ownership decision tree (detailed in Doc 05 — Finance):

| Car Status | Where Cost Goes |
|------------|----------------|
| **Warranty claim** | Warranty Claims Account |
| **Dealer car (not owned)** | Dealer Spare Parts Account |
| **Owned but purchased from external supplier** | Owned Other Expenses Account |
| **Owned + Company purchase + still in stock** | Landed Costs Account (adjusts car valuation) |

**Important**: When parts are issued to a Company-owned car still in stock, the system automatically creates a **Stock Reconciliation** document to adjust the car's inventory valuation upward by the spare part cost. This ensures the car's selling price reflects true refurbishment investment.

### Spare Parts Dashboard

| Metric | Business Value |
|--------|---------------|
| **In-progress requests** | Active parts requests being processed |
| **In-progress purchases** | Parts being procured from suppliers |
| **Work orders consuming parts** | Cars currently needing parts |
| **Parts received** | Recently arrived parts ready for use |
| **Stock levels** | Current inventory of spare parts by type |

---

## Warranty Claims

### Warranty Claim Complete Lifecycle

The warranty claim process is significantly more detailed than a simple approval flow. It involves 8 distinct workflow states with automated cost calculations and payment processing.

```mermaid
graph TD
    A["Customer reports issue<br/>(New Claim)"] --> B["In Review<br/>(evaluate coverage)"]
    B --> C{"Covered by<br/>warranty?"}
    C -->|"No"| D["Rejected"]
    C -->|"Yes"| E["Document Upload<br/>(supporting evidence)"]
    E --> F["Pricing<br/>(cost estimation)"]
    F --> G["Approved"]
    G --> H["Closed —<br/>Pending Invoice"]
    H --> I["Closed —<br/>Pending Payment"]
    I --> J["Paid"]
    
    B --> K["Cancelled"]
    
    style A fill:#f0f0f0
    style B fill:#fff3cd
    style E fill:#d1ecf1
    style F fill:#cce5ff
    style G fill:#d4edda
    style H fill:#ffeeba
    style I fill:#bee5eb
    style J fill:#c3e6cb
    style D fill:#f8d7da
    style K fill:#e2e3e5
```

### All 8 Workflow States

| State | Who Acts | What Happens |
|-------|----------|-------------|
| **New Claim** | System / Customer | Claim is created — customer details, vehicle info, and issue description recorded |
| **In Review** | Warranty team | Team evaluates whether the issue is covered under the warranty terms |
| **Document Upload** | Warranty team | Supporting evidence (photos, repair quotes, service center reports) uploaded |
| **Pricing** | Warranty team | Repair cost estimated; customer contribution and Syarah cost calculated automatically |
| **Approved** | Warranty manager | Final approval of the claim and cost breakdown |
| **Closed — Pending Invoice** | System | Purchase Invoice is automatically created for the service center payment |
| **Closed — Pending Payment** | System | Outward Payment Request (OPR) is automatically created from the Purchase Invoice |
| **Paid** | Finance team | Payment executed through the OPR → claim is fully resolved |

### Warranty Claim Data

| Information | Description |
|------------|-------------|
| **Customer** | Who filed the claim |
| **Issue date** | When the problem was reported |
| **Days since delivery** | How long since the car was delivered (automatic warranty window check) |
| **Vehicle details** | Make, model, VIN, linked to the Item master |
| **Issue description** | Detailed problem report from the customer |
| **Warranty status** | Active or Expired (calculated from warranty period settings) |
| **Warranty expiry date** | When the warranty period ends for this car |
| **Service center** | Which workshop will perform the repair |

### Warranty Cost Auto-Calculation

When a warranty claim reaches the **Pricing** stage, the system automatically calculates the cost split between the customer and Syarah:

1. **Warranty cap lookup** — The system retrieves the warranty cap amount from the `Syarah Config` singleton (this is the maximum amount Syarah will cover per claim)

2. **Cost calculation**:
   - If total repair cost ≤ warranty cap → Syarah pays everything; customer pays nothing
   - If total repair cost > warranty cap → Customer pays the difference (total − cap); Syarah pays the cap

3. **Syarah cost with VAT** — The system reverse-calculates the base cost from a 15% VAT-inclusive amount: `Syarah cost = Total / 1.15` (to separate the net cost from VAT)

4. **Customer contribution** — Automatically populated: `Customer pays = Total repair cost − Syarah cost`

### Service Center Assignment

When a service center is assigned to a warranty claim:
- The system automatically looks up the service center's **bank account** and **IBAN** from the Supplier master
- These bank details are pre-populated into the warranty claim for payment processing
- The service center's company association determines which Syarah entity processes the payment

### Warranty-to-Payment Chain

The most powerful automation in the warranty system is the **end-to-end payment chain** that executes automatically:

```mermaid
graph LR
    A["Warranty Claim<br/>approved"] --> B["Purchase Invoice<br/>auto-created"]
    B --> C["OPR<br/>auto-created"]
    C --> D["Payment Entry<br/>processed"]
    D --> E["Warranty marked<br/>as Paid"]
```

1. **Warranty Claim → Purchase Invoice** — When the claim status moves to "Closed — Pending Invoice", a Purchase Invoice is automatically created with the service center as supplier, the warranty claim as reference, and the approved cost as the amount

2. **Purchase Invoice → OPR** — The Purchase Invoice automatically generates an Outward Payment Request in Draft state, ready for the Finance team to review and schedule

3. **OPR → Payment** — Finance team reviews, schedules, and processes the payment through the OPR workflow

4. **Payment → Warranty update** — When the payment is completed, the warranty claim status automatically updates to "Paid"

---

## Vehicle Returns

### Return Process Overview

Vehicle returns are managed through the **Return Order** doctype, which contains one of the most complex workflow implementations in the system.

```mermaid
graph TD
    A["Customer requests<br/>return"] --> B["New Request"]
    B --> C{"How will car<br/>get back?"}
    C -->|"Customer delivers"| D["Waiting<br/>Customer Drop Off"]
    C -->|"Pickup needed"| E["Pending<br/>Shipping"]
    D & E --> F["In Inspection"]
    F --> G{"Inspection<br/>result"}
    G -->|"Return approved"| H["Processing<br/>Ownership Transfer"]
    G -->|"Issue fixable"| I["Referred to<br/>Workshop"]
    H --> J["Uploading<br/>Bank Details"]
    J --> K["Processing<br/>Refund"]
    K --> L["Completed"]
    I --> M["Repairing"]
    M --> N["Return Without<br/>Repair"]
    N --> O["Pending<br/>Compensation"]
    O --> L
```

### Return Request Data

| Information | Description |
|-------------|-------------|
| **Customer** | Customer name and contact details |
| **Customer mobile** | Contact number |
| **Customer language** | Arabic or English (determines communication templates) |
| **National ID** | 10-digit Saudi ID (validates: starts with 1, 2, or 7) |
| **Original sales invoices** | All invoices linked to this return (multiple cars possible) |
| **Return reason** | Why the customer is returning (from configurable Return Reason list) |
| **Customer notes** | Additional comments from the customer |
| **Customer photos** | Photos of any issues uploaded by the customer |
| **Odometer reading** | Current and previous odometer — the system validates they are consistent |
| **Tamara order flag** | If the purchase was through Tamara financing, refund routing changes |

### Return Order — Car Items vs. VAS Items

When a return is processed, the system automatically separates the invoice items into two categories:

1. **Car Items** — The actual vehicles being returned (from the "Cars" item group). Each car item includes:
   - Item code, name, VIN, plate number
   - Whether the car is "owned" by Syarah
   - Who the car was purchased from
   - Whether it was purchased with a taxable invoice
   - Total amount (with net-profit tax calculation if applicable)

2. **VAS Items** — Value-Added Services purchased with the car (warranty, road service, etc.). Each VAS item includes:
   - Item code and name
   - Whether the item group is marked as "refundable" (from Item Group configuration)
   - Net and total amounts

### Refund Calculation

The refundable amount is calculated automatically:
- **Refundable total = Invoice grand total − Sum of non-refundable item amounts**
- Each Item Group in ERPNext has a `custom_refundable` flag — items from non-refundable groups are excluded
- If the order was financed through **Tamara**, the refundable total is set to **zero** (refund goes through Tamara directly)
- **Journal entries** — The system also checks for consignment dealer journal entries to include in the grand total

### Return Outcomes

| Outcome | What Happens |
|---------|-------------|
| **Full return** | Car returned → ownership transfer reversed → bank details validated → refund OPR created → car re-enters inventory |
| **Workshop repair** | Issue is fixable → car sent to workshop → repaired and returned to customer → potential cash compensation |
| **Cash compensation** | Customer keeps car + receives monetary compensation for the issue |

### Return Process — Automated Operations

At each stage transition, the Return Order triggers several automated operations:

1. **Ta7akum notification** — The system calls Ta7akum's API (`/post_v1/en/post/update-return-flags`) to update the post's return status. The "Return Process Settings" doctype maps each workflow action to a specific Ta7akum return_status value and whether to activate/deactivate the post.

2. **Item Location Entry creation** — When a return car is delivered to a shipping point, the system creates an Item Location Entry to track the car's physical location.

3. **Inspection auto-creation** — The system uses the "Return Process Settings" → `create_inspection_on` setting to determine which workflow state triggers automatic inspection creation via Ta7akum.

4. **Shipping request generation** — If the customer cannot drop off the car, an Arabic-language shipping request PDF ("طلب شحن") is auto-generated and attached to the return order, with expiry calculated using business days (excluding holidays).

5. **OPR auto-creation** — When the return reaches "Processing Refund", an OPR is automatically created to process the customer refund.

6. **Ownership transfer** — When the return reaches "Processing Ownership Transfer", the system initiates the ownership reversal process.

### Return Process Settings

The entire return workflow is configurable via the **Return Process Settings** doctype:

| Setting | Purpose |
|---------|---------|
| **Create inspection on** | Which workflow state triggers automatic inspection creation |
| **Inspection task type** | What type of inspection to create on Ta7akum |
| **Shipping request valid for (days)** | How many business days a shipping request is valid |
| **Ta7akum updates mapping** | Maps each workflow action to Ta7akum return_status, post activation, and odometer update flags |

---

## Workshop Configuration

### Workshop Module Settings

Central configuration controlling financial routing:

| Setting | Purpose |
|---------|---------|
| **Warranty claims account** | GL account charged for warranty-related spare parts |
| **Dealer spare parts account** | GL account for dealer car repairs |
| **Owned other expenses account** | GL account for owned car repairs (external supplier) |
| **Landed costs account** | GL account for parts that adjust car valuation |

### Workshop KPIs Settings

| Setting | Purpose |
|---------|---------|
| **Incentive base** | Base value for calculating workshop incentives |
| **Performance metrics** | Configurable KPI targets for workshop productivity |

---

## Ertah Integration

For cars at external consignment workshops:

| Component | Description |
|-----------|-------------|
| **Ertah Workshop ID** | Cars at third-party facilities are tracked via an Ertah Workshop ID on the car record |
| **Service center mapping** | Each service center can be mapped to an Ertah workshop location |
| **Cost tracking** | Workshop costs for Ertah-managed cars follow the same expense routing logic |

---

## Workshop Integration Points

| System | Connection |
|--------|-----------|
| **E-Workshop** | Bidirectional API — `open_work_order()` / `close_work_order()` for technician scheduling and work execution |
| **Publishing pipeline** | Completed refurbishment → photography → posting (via Car Publishing Tracking) |
| **Finance module** | Spare parts issue triggers 4-way expense routing; warranty claims trigger auto Purchase Invoice + OPR chain |
| **Sales team** | Post-sale maintenance requests linked to original Sales Orders |
| **ZATCA** | Return Orders check ZATCA clearance status before processing credit notes |
| **Stock module** | Returned cars re-enter inventory; parts consumption updates stock levels; auto Stock Reconciliation adjusts car valuation |
| **Ta7akum** | Return status updates, inspection triggers, and post activation/deactivation through configurable workflow actions |
| **Syarah.com** | Customers can initiate warranty claims and returns via their account on the website |
| **Ertah** | External consignment workshops — cars at third-party facilities tracked via Ertah Workshop ID |

---

## Workshop Reports

| Report | Business Value |
|--------|---------------|
| **Cars Done Full Refurbishment** | Cars that completed the full prep process — tracks workshop throughput |
| **Cars Maintenance Costs** | Total workshop spend per car — feeds into per-car profitability |
| **Ready to be Published** | Cars finished in workshop, ready for photography and listing |
| **Purchase Pending Cars** | Cars in procurement pipeline heading to workshop — capacity planning |
| **Warranty Claims by Status** | Pipeline view of all warranty claims by workflow state |
