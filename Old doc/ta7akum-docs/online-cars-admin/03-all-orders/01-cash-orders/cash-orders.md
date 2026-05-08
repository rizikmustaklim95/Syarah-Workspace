# Cash Orders

> **What it is**: The central hub for managing **direct-purchase (non-financing) car orders** — from the moment a customer shows interest until the car is delivered to their doorstep.

---

## Table of Contents

1. [What is a Cash Order?](#1-what-is-a-cash-order)
2. [Order Lifecycle — The 20-Status Workflow](#2-order-lifecycle--the-20-status-workflow)
3. [The Happy Path (Ideal Order Journey)](#3-the-happy-path-ideal-order-journey)
4. [Status Details — What Happens at Each Step](#4-status-details--what-happens-at-each-step)
5. [What the Customer Sees vs. What the Admin Sees](#5-what-the-customer-sees-vs-what-the-admin-sees)
6. [Special Workflows](#6-special-workflows)
7. [Search & Filters](#7-search--filters)
8. [Agent Assignment & Workload Balancing](#8-agent-assignment--workload-balancing)
9. [Payment Methods Supported](#9-payment-methods-supported)
10. [Key Business Metrics on This Page](#10-key-business-metrics-on-this-page)

---

## 1. What is a Cash Order?

A **Cash Order** is any car purchase where the customer pays the full price directly — no bank financing involved. "Cash" doesn't mean physical cash; it means the customer pays the total amount themselves (via bank transfer, SADDAD, credit card, or Buy Now Pay Later services like Tamara/Tabby).

Cash orders are the most common order type and the most frequently accessed page in the entire admin panel.

---

## 2. Order Lifecycle — The 20-Status Workflow

Every cash order moves through a sequence of statuses. Think of these as **stages in a production line** — each status represents a specific task that needs to happen before the car reaches the customer.

### All Statuses (in order)

| # | Status (Arabic) | Status (English) | What It Means |
|---|----------------|-------------------|---------------|
| 1 | فرصة بيع | **Sales Opportunity** | A lead — customer has shown interest but hasn't paid anything yet |
| 2 | فرصة ضائعة | **Lost Opportunity** | Lead didn't convert — customer lost interest or went elsewhere |
| 3 | عربون | **Deposit** | Customer paid the down payment (عربون) to reserve the car |
| 4 | طلب سيارة | **Car Request** | Team is locating/sourcing the specific car the customer wants |
| 5 | حجز سيارة | **Car Reservation** | Car has been reserved at the dealer — confirming availability |
| 6 | تحصيل المبلغ | **Amount Collection** | Collecting the remaining balance from the customer |
| 7 | تحويل للمورد | **Transfer to Supplier** | Sending payment to the dealer/supplier |
| 8 | تأمين السيارة | **Car Insurance** | Issuing/obtaining the mandatory insurance policy |
| 9 | تسجيل السيارة | **Car Registration** | Transferring ownership & registering at traffic department (via Moaqib) |
| 10 | تصليح سيارة | **Car Repair** | Car needs repairs before delivery (used cars) |
| 11 | الاكسسوارات | **Accessories** | Installing requested accessories (tinting, wrapping, etc.) |
| 12 | تنظيف وتلميع | **Cleaning & Polishing** | Final detailing before delivery |
| 13 | جاهزة للتسليم | **Ready for Delivery** | Car is ready — scheduling delivery with customer |
| 14 | شحن السيارة | **Car Shipping** | Car is being transported to the customer's city |
| 15 | استلام السيارة | **Car Pickup** | Customer is picking up / receiving the car |
| 16 | مكتمل | **Completed** | ✅ Order fulfilled — car delivered, case closed |
| 17 | ارجاع عربون | **Deposit Return** | Customer requested their deposit back (order cancelled after payment) |
| 18 | غير مكتمل | **Incomplete** | Order started but missing required information |
| 19 | تحت التحضير | **In Preparation** | General preparation stage |
| 20 | ملغى | **Cancelled** | ❌ Order fully cancelled |

---

## 3. The Happy Path (Ideal Order Journey)

This is what a **perfect order** looks like — no complications, no returns:

```
Customer browses Syarah.com → Selects a car → Places order
                    │
                    ▼
        ┌─ Sales Opportunity (فرصة بيع) ─┐
        │   Agent contacts customer,      │
        │   confirms interest             │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Deposit (عربون) ───────────────┐
        │   Customer pays SAR deposit     │
        │   via SADDAD/card/transfer      │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Car Reservation (حجز سيارة) ──┐
        │   Confirm car is available      │
        │   at the dealer                 │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Amount Collection (تحصيل) ─────┐
        │   Collect remaining balance     │
        │   (full price minus deposit)    │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Transfer to Supplier (تحويل) ──┐
        │   Pay the dealer                │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Car Insurance (تأمين) ─────────┐
        │   Issue insurance policy        │
        │   (mandatory in Saudi Arabia)   │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Car Registration (تسجيل) ──────┐
        │   Transfer ownership via        │
        │   Moaqib (traffic agent)        │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Ready for Delivery (جاهزة) ────┐
        │   Schedule delivery date        │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Car Shipping (شحن) ────────────┐
        │   Transport car to customer's   │
        │   city (if different)           │
        └─────────────┬───────────────────┘
                      ▼
        ┌─ Car Pickup (استلام) ───────────┐
        │   Customer receives the car     │
        │   Signs delivery confirmation   │
        └─────────────┬───────────────────┘
                      ▼
              ✅ Completed (مكتمل)
```

---

## 4. Status Details — What Happens at Each Step

### Sales Opportunity → Deposit

| Item | Detail |
|------|--------|
| **Who acts** | Sales agent |
| **What happens** | Agent calls the customer, confirms interest, answers questions, negotiates if needed |
| **Customer action** | Pays the deposit (عربون) — a fixed amount per car type (new or used) |
| **System action** | SADDAD bill generated, or payment link sent |
| **Exit criteria** | Deposit payment confirmed → status moves to "Deposit" |
| **Failure path** | If customer loses interest → "Lost Opportunity" |

### Deposit → Car Reservation

| Item | Detail |
|------|--------|
| **Who acts** | Operations agent |
| **What happens** | Agent contacts the dealer to confirm car availability and book it |
| **System action** | SLA timer starts — reservation must be confirmed within deadline |
| **If car unavailable** | → "Car Request" (team looks for alternatives) or "Deposit Return" |
| **Exit criteria** | Dealer confirms reservation → status moves to "Car Reservation" |

### Car Request (Special Case)

| Item | Detail |
|------|--------|
| **When it happens** | If the original car is NOT available but customer still wants to buy |
| **What happens** | Sourcing team searches other dealers for the same/similar car |
| **Has sub-status** | "Car Request - Waiting" (طلب سيارة - في انتظار) |
| **Exit criteria** | Alternative car found and customer approves → back to "Car Reservation" |

### Amount Collection → Transfer to Supplier

| Item | Detail |
|------|--------|
| **Who acts** | Accounting / Operations agent |
| **What happens** | Customer pays the remaining balance (total price minus deposit) |
| **Payment methods** | Bank transfer, SADDAD, credit card, Tamara, Tabby, Amwal (BNPL) |
| **System action** | If bank transfer → requires manual approval (admin verifies receipt) |
| **Exit criteria** | Full payment received and verified → "Transfer to Supplier" |

### Transfer to Supplier

| Item | Detail |
|------|--------|
| **Who acts** | Accounting team |
| **What happens** | Syarah pays the dealer/supplier for the car |
| **System action** | Payment order sent via banking system |
| **Exit criteria** | Dealer confirms receipt → moves to "Insurance" or "Registration" |

### Car Insurance

| Item | Detail |
|------|--------|
| **Who acts** | Insurance team / automated |
| **What happens** | Mandatory comprehensive insurance policy issued (required by Saudi law for all vehicle transfers) |
| **Customer choice** | Customer may choose insurance provider and package |
| **Exit criteria** | Insurance policy issued → "Register Car" |

### Car Registration (via Moaqib)

| Item | Detail |
|------|--------|
| **Who acts** | Moaqib (معقب) — a government services agent |
| **What happens** | Ownership transfer at the traffic department |
| **Sub-workflow** | This stage has its own 7-step Moaqib workflow (see below) |
| **Exit criteria** | Ownership registered in buyer's name → "Ready for Delivery" |

#### Moaqib Sub-Workflow

```
Waiting Assignment → Assigned to Moaqib → [Moaqib does the work]
    → Completed ✅
    → Rejected by Moaqib → Reassigned → [Moaqib does the work]
    → Pending Approval (if needs manager sign-off)
```

### Car Repair / Accessories / Cleaning (Optional)

These are **optional steps** that may be inserted into the workflow depending on the car:

| Step | When It's Used |
|------|---------------|
| **Car Repair** | Used cars needing mechanical or cosmetic fixes before delivery |
| **Accessories** | Customer purchased add-ons: window tinting, paint protection, body kit, etc. |
| **Cleaning & Polishing** | Final detailing (wash, polish, interior clean) before delivery |

### Shipping → Pickup → Completed

| Item | Detail |
|------|--------|
| **Car Shipping** | If customer is in a different city, car is transported via carrier |
| **Car Pickup** | Customer receives the car, signs the delivery document |
| **Completed** | Order is done. 10-day return window may begin (depends on warranty config) |

---

## 5. What the Customer Sees vs. What the Admin Sees

The customer sees a **simplified** version of the order status on the website/app:

| Admin Status (Internal) | Customer-Facing Status | Customer Sub-text |
|------------------------|----------------------|-------------------|
| Deposit | دفع العربون (Pay Deposit) | — |
| Car Reservation | حجز السيارة (Car Reserved) | "جاري التأكد من توفر السيارة" (Confirming car availability) |
| Amount Collection | تحصيل باقي المبلغ (Collect Remaining) | "سيتم التواصل معك لتحصيل باقي قيمة السيارة" |
| Car Insurance | إصدار بوليصة التأمين (Insurance) | "جاري إجراء المعاملة" (Processing...) |
| Car Registration | نقل الملكية (Ownership Transfer) | "جاري إجراء المعاملة" |
| Car Shipping | شحن السيارة (Shipping) | "سيارتك الجديدة في طريقها إليك" (Your car is on its way!) |
| Completed | تسليم السيارة (Car Delivered) | — |

> **Note**: Internal statuses like "Transfer to Supplier", "Car Repair", "Accessories", "Cleaning" are **never shown** to the customer. The customer only sees the progress milestones that matter to them.

---

## 6. Special Workflows

### 6.1 Deposit Return Flow

When a customer wants their money back after paying the deposit:

```
Any status → Deposit Return (ارجاع عربون)
  → Accounting processes refund
  → Refund sent to customer's original payment method
  → Order closed
```

### 6.2 Buy Now Pay Later (BNPL)

Orders can use **Tamara**, **Tabby**, or **Amwal** for installment payments. These have their own sub-status tracking:
- BNPL status is tracked separately from the main order status
- Payments are split into 3-4 installments
- If a BNPL payment fails, the order may be flagged

### 6.3 Dhamen (ضامن) — Guarantor System

Some orders require a guarantor (ضامن). The guarantor's approval status is tracked:
- **Approved** (موافق عليه) — guarantor accepted
- **Pending** (قيد الانتظار) — waiting for guarantor response  
- **Rejected** (مرفوض) — guarantor declined

### 6.4 Business/B2B Orders

Company purchases are marked with a **"B" prefix** before the order ID (e.g., "B1234"). They have:
- Company name instead of individual name
- Company phone number
- Different tax treatment
- Separate auto-assignment pool

---

## 7. Search & Filters

Agents use 15+ filters to find orders:

| Filter | Purpose |
|--------|---------|
| **Customer Name / Phone** | Find a specific customer's order |
| **Order ID / Post ID** | Jump to a known order or car listing |
| **Agent** | See one agent's workload |
| **Order Status** | Filter by any of the 20 statuses (via quick-filter buttons) |
| **Car Type / Make** | Filter by vehicle brand |
| **Dealer** | Filter by dealership |
| **Car Condition** | New vs. Used |
| **BNPL Status** | Filter by Buy Now Pay Later state |
| **Payment Provider** | Tamara / Tabby / Amwal specifically |
| **Dhamen Status** | Guarantor approval state |
| **Customer Type** | Individual vs. Company |
| **Unapproved Transfers** | Flag orders with pending bank transfer verification |

### Status Quick-Filter Buttons

Below the search form, a row of **colored buttons** shows each status with its **live count**. Clicking a button instantly filters to only orders in that status.

- **Red background**: Sales Opportunities — highest-priority pipeline items
- **Blue background**: Standard processing statuses
- Each button shows the exact count (e.g., "عربون 583" = 583 orders at deposit stage)

---

## 8. Agent Assignment & Workload Balancing

### Auto-Assignment

New orders are **automatically assigned** to agents based on:
- Round-robin distribution among active agents
- Agent capacity limits (max simultaneous orders)
- Car type matching (separate pools for new cars, used cars, business orders)
- Agent shift/availability status

### Bulk Reassignment (Manager-Only)

Managers can select multiple orders and reassign them to a different agent — useful for:
- Agent going on vacation
- Rebalancing workload
- Escalating difficult orders to senior agents

---

## 9. Payment Methods Supported

| Method | Type | How It Works |
|--------|------|-------------|
| **SADDAD** | Bill payment | System generates a SADDAD bill → customer pays via their bank |
| **Bank Transfer** | Manual | Customer transfers directly → admin manually verifies receipt |
| **Credit Card** | Online | Direct card payment through payment gateway |
| **Tamara** | BNPL | Split into 3 installments over 60 days |
| **Tabby** | BNPL | Split into 4 installments |
| **Amwal** | BNPL | Installment plan |

---

## 10. Key Business Metrics on This Page

The status buttons effectively form a **sales pipeline dashboard**:

| Metric | What It Tells You |
|--------|------------------|
| **Sales Opportunity count** | How many new leads the team needs to convert |
| **Deposit count** | How many orders are in early processing |
| **Amount Collection count** | Revenue about to be collected |
| **Ready for Delivery count** | Cars waiting to be scheduled for delivery |
| **Completed count** | Total fulfilled orders (all-time) |
| **Lost Opportunity count** | Churn — leads that didn't convert |
| **Deposit Return count** | Orders that cancelled after payment |

---

> **Parent**: [← All Orders](../all-orders.md)  
> **Back to**: [README →](../../README.md)
