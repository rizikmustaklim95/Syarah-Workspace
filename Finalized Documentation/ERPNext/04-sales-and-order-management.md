# ERPNext — Sales & Order Management

> **Audience**: Stakeholders, Product Managers, Business Teams
> **Last Verified**: March 2026

---

## Overview

Every car sale — whether from Syarah.com, Mazad auction, or a dealer subscription — creates a Sales Order in ERPNext. This is the central financial and operational record that links the customer, the car, the payment, and the delivery together.

---

## How Sales Orders Are Created

```mermaid
graph TD
    A{"Where did the<br/>order come from?"}
    A -->|"Syarah.com<br/>(Cash or Finance)"| B["Online sale → Sales Order<br/>linked via Ta7akum Order ID"]
    A -->|"Mazad Auction<br/>(Won bid)"| C["Auction win → Sales Order<br/>linked via Mazad ID"]
    A -->|"Dealer Subscription"| D["Dealer subscription → Sales Order<br/>flagged as dealer sale"]
    B & C & D --> E["Sales Order in ERPNext"]
    E --> F["Delivery Note<br/>(car dispatched)"]
    F --> G["Sales Invoice<br/>(billing)"]
    G --> H["Payment Entry<br/>(payment received)"]
    H --> I["Order Completed"]
```

---

## Sales Order Details

Each Sales Order contains comprehensive order information:

### Order Identity

| Field | Description |
|-------|-------------|
| **Customer name** | Who's buying the car |
| **Tax ID** | Customer's tax registration |
| **Order type** | Sales or Maintenance |
| **Transaction date** | When the order was created |
| **Delivery date** | Expected delivery date |
| **Grand total (SAR)** | Full order value |
| **Status** | Draft → To Deliver & Bill → Completed / Overdue |

### Cross-Platform Links (Critical)

| Link | Purpose |
|------|---------|
| **Ta7akum Order ID** | Links to the same order in Ta7akum admin panel (e.g., `911351`) |
| **Ta7akum Order Type** | Finance or Cash classification |
| **Ta7akum completed** | Whether fully processed in Ta7akum |
| **Mazad ID** | Links to the auction lot (if from Mazad) |
| **Dealer subscription** | Whether this is a dealer subscription sale |

These links ensure every order can be tracked across all platforms — a critical requirement for operational reconciliation.

### Progress Tracking

| Metric | What It Tracks |
|--------|---------------|
| **% Delivered** | How much of the order has been physically delivered |
| **% Amount Billed** | How much has been invoiced |

---

## Order Processing Flow

### Step 1: Delivery Note

When a car is ready for delivery:
- A Delivery Note is created against the Sales Order
- This triggers the logistics team to arrange shipping
- The car's stock status updates (moves from "in warehouse" to "in transit")

### Step 2: Sales Invoice

Billing the customer:
- Generated from the Sales Order
- Includes car price, fees, add-ons (warranty, road service)
- Subject to ZATCA e-invoicing compliance (Saudi Arabia requirement)

### Step 3: Payment Entry

Recording the payment:
- Links to the Sales Invoice
- Reconciles customer payment with the billed amount
- Supports multiple payment methods

---

## Selling Tools & Configuration

### Pricing & Promotions

| Tool | Business Purpose |
|------|-----------------|
| **Pricing rules** | Dynamic pricing based on conditions (quantity, customer type, date) |
| **Promotional schemes** | Structured promotions with eligibility criteria |
| **Coupon codes** | Discount codes for marketing campaigns |
| **Product bundles** | Package deals (car + warranty + road service) |

### Sales Analytics

| Report | What It Shows |
|--------|-------------|
| **Sales Funnel** | Conversion from quote to order to delivery |
| **Customer Acquisition & Loyalty** | New vs. returning customers |
| **Inactive Customers** | Customers who haven't ordered recently |
| **Sales Person Summary** | Sales team performance by individual |

---

## Dealer Subscriptions

Dealers can subscribe to the Syarah platform:
- Subscription creates a recurring Sales Order
- Dealer's cars are listed on Syarah.com for a subscription period
- Subscription status tracked on each order

---

## Cross-Platform Order Reconciliation

The bidirectional link between ERPNext and Ta7akum ensures:

| What's Synced | Direction | Business Impact |
|--------------|-----------|-----------------|
| Order creation | Ta7akum/Syarah.com → ERPNext | New orders appear in ERPNext for fulfillment |
| Order status | Both ways | Changes in either system reflected in the other |
| Completion status | Both ways | When ERPNext marks delivered, Ta7akum shows complete |
| Financial data | ERPNext → Ta7akum | Invoice and payment status visible to operations team |

---

## Key Business Rules

1. **One car per Sales Order** — Each car sale is a separate Sales Order for clean tracking
2. **Ta7akum Order ID is required** — Every online sale must have a linked Ta7akum Order ID
3. **Mazad ID tracking** — Auction orders must carry the Mazad lot ID for reconciliation
4. **ZATCA compliance** — All sales invoices must generate e-invoicing XML per Saudi regulations
5. **Status progression** — Orders follow a strict lifecycle: Draft → To Deliver & Bill → Completed
